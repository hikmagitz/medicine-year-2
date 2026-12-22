// Keeps progress the same on every device when a student is signed in (see account.js).
// Without an account, progress stays in this browser.
export const SYNC = (() => {
  const FIELDS = ['reset', 'read', 'best', 'cards', 'missed', 't'];
  const blank = () => ({ reset: 0, read: {}, best: {}, cards: {}, missed: {}, t: {} });
  const sorted = v => v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, sorted(v[k])])) : v;
  const text = s => JSON.stringify(sorted(Object.fromEntries(FIELDS.map(f => [f, s[f] ?? blank()[f]]))));

  // Combines two devices. The newest change to each item wins; the best quiz score is always kept.
  // After "Reset all progress" (reset = its time), only what a device did after that time is kept from it.
  function merge(a, b) {
    a = { ...blank(), ...a }; b = { ...blank(), ...b };
    const R = Math.max(a.reset, b.reset);
    const since = x => {
      if (x.reset === R) return x;
      const y = { ...blank(), reset: R }, newer = k => (x.t[k] || 0) > R;
      for (const f of ['read', 'missed', 'best']) for (const k of Object.keys(x[f])) if (newer(`${f}:${k}`)) { y[f][k] = x[f][k]; y.t[`${f}:${k}`] = x.t[`${f}:${k}`]; }
      for (const k of Object.keys(x.cards)) if ((x.cards[k]?.t || 0) > R) y.cards[k] = x.cards[k];
      return y;
    };
    a = since(a); b = since(b);
    const m = { ...blank(), reset: R };
    const keys = (x, y) => new Set([...Object.keys(x), ...Object.keys(y)]);
    const pick = (x, y, tx, ty) => x === undefined ? y : y === undefined ? x : tx !== ty ? (tx > ty ? x : y) : JSON.stringify(x) > JSON.stringify(y) ? x : y;
    for (const f of ['read', 'missed']) for (const k of keys(a[f], b[f])) m[f][k] = pick(a[f][k], b[f][k], a.t[`${f}:${k}`] || 0, b.t[`${f}:${k}`] || 0);
    for (const k of keys(a.cards, b.cards)) m.cards[k] = pick(a.cards[k], b.cards[k], a.cards[k]?.t || 0, b.cards[k]?.t || 0);
    for (const k of keys(a.best, b.best)) m.best[k] = Math.max(a.best[k] || 0, b.best[k] || 0);
    for (const k of keys(a.t, b.t)) m.t[k] = Math.max(a.t[k] || 0, b.t[k] || 0);
    return m;
  }

  // Saves at most once every `wait` ms, so 200 students stay inside the free daily quota.
  // changed() asks for a save; flush() saves now (when the page is hidden or closed); stop() forgets.
  // A save that takes longer than `limit` ms (offline) counts as failed; it is tried again later.
  function saver({ write, status, wait = 60000, limit = 20000, timers = globalThis }) {
    let pending = false, timer = 0, busy = false, stopped = false;
    const arm = () => { if (!timer && !stopped) timer = timers.setTimeout(run, wait); };
    async function run() {
      timer = 0;
      if (!pending || busy || stopped) return;
      pending = false; busy = true;
      let late = 0;
      try {
        await Promise.race([write(), new Promise((_, no) => { late = timers.setTimeout(() => no(new Error('timeout')), limit); })]);
        status('on');
      } catch { pending = true; status('error'); }
      timers.clearTimeout(late);
      busy = false;
      if (pending) arm();
    }
    const clear = () => { if (timer) timers.clearTimeout(timer); timer = 0; };
    return {
      changed() { if (stopped) return; pending = true; arm(); },
      flush() { clear(); return run(); },
      stop() { stopped = true; pending = false; clear(); }
    };
  }

  // Keeps this device and the signed-in account in step.
  // get() returns this device's progress, put(p) replaces it, status(s) reports 'on', 'error' or '' (signed out).
  // account: see account.js (onUser, watch, save).
  async function connect({ get, put, status, account, wait }) {
    let current = null, unwatch = null;
    account.onUser(user => {
      if (unwatch) unwatch();
      if (current) current.stop();
      unwatch = current = null;
      if (!user) { status(''); return; }
      let remote = null; // the account's progress as last read or written, as text
      const s = current = saver({
        status, wait,
        write: async () => {
          if (remote === null) throw new Error('not read yet'); // the first reading decides what to send
          const now = text(get());
          if (now === remote) return;
          await account.save(user.uid, JSON.parse(now));
          remote = now;
        }
      });
      let first = true;
      // Firestore stops listening after an error: listen again a little later.
      const listen = () => account.watch(user.uid, (data, fromCache) => {
        if (fromCache || current !== s) return; // a cached copy may be older than what another device saved
        const theirs = data ? JSON.parse(JSON.stringify(data)) : blank();
        remote = data ? text(theirs) : '';
        const both = merge(get(), theirs);
        if (text(both) !== text(get())) put(both);
        status('on');
        if (text(both) !== remote) { s.changed(); if (first) s.flush(); }
        first = false;
      }, () => { status('error'); setTimeout(() => { if (current === s) unwatch = listen(); }, wait ?? 60000); });
      unwatch = listen();
    });
    return { changed: () => current && current.changed(), flush: () => current && current.flush() };
  }
  return { connect, saver, merge, text, blank };
})();
