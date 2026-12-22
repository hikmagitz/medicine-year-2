// Keeps progress the same on every device when the site is opened online while signed in.
// Opened from the folder on a computer, this does nothing and progress stays in that browser.
export const SYNC = (() => {
  const FIELDS = ['reset', 'read', 'best', 'cards', 'missed', 't'];
  const blank = () => ({ reset: 0, read: {}, best: {}, cards: {}, missed: {}, t: {} });
  const sorted = v => v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, sorted(v[k])])) : v;
  const text = s => JSON.stringify(sorted(Object.fromEntries(FIELDS.map(f => [f, s[f] ?? blank()[f]]))));

  // Combines two devices. The newest change to each item wins; the best quiz score is always kept.
  function merge(a, b) {
    a = { ...blank(), ...a }; b = { ...blank(), ...b };
    if (a.reset !== b.reset) return a.reset > b.reset ? a : b;
    const m = { ...blank(), reset: a.reset };
    const keys = (x, y) => new Set([...Object.keys(x), ...Object.keys(y)]);
    const pick = (x, y, tx, ty) => x === undefined ? y : y === undefined ? x : tx !== ty ? (tx > ty ? x : y) : JSON.stringify(x) > JSON.stringify(y) ? x : y;
    for (const f of ['read', 'missed']) for (const k of keys(a[f], b[f])) m[f][k] = pick(a[f][k], b[f][k], a.t[`${f}:${k}`] || 0, b.t[`${f}:${k}`] || 0);
    for (const k of keys(a.cards, b.cards)) m.cards[k] = pick(a.cards[k], b.cards[k], a.cards[k]?.t || 0, b.cards[k]?.t || 0);
    for (const k of keys(a.best, b.best)) m.best[k] = Math.max(a.best[k] || 0, b.best[k] || 0);
    for (const k of keys(a.t, b.t)) m.t[k] = Math.max(a.t[k] || 0, b.t[k] || 0);
    return m;
  }

  // get() returns this device's progress, put(p) replaces it, status(s) reports 'on' or 'error'.
  async function connect({ get, put, status }) {
    if (!window.claude?.use) return () => {};
    let ref = null, remote = null, busy = false, timer = 0;
    const push = async () => {
      if (!ref || remote === null || busy) return;
      const now = text(get());
      if (now === remote) return;
      busy = true;
      try { await ref.set(JSON.parse(now)); remote = now; status('on'); } catch { status('error'); busy = false; timer = setTimeout(push, 15000); return; }
      busy = false; push();
    };
    (async () => {
      try {
        const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
        const id = db && user && await user.id();
        if (!id) return;
        ref = db.doc(`data/users/${id}/progress`);
        ref.onSnapshot(s => {
          if (s.metadata?.fromCache) return; // may be older than what another device saved
          const theirs = s.exists ? JSON.parse(JSON.stringify(s.data())) : blank();
          remote = s.exists ? text(theirs) : '';
          const both = merge(get(), theirs);
          if (text(both) !== text(get())) put(both);
          status('on'); push();
        }, () => status('error'));
      } catch { status('error'); }
    })();
    return () => { clearTimeout(timer); timer = setTimeout(push, 800); };
  }
  return { connect, merge, text, blank };
})();
