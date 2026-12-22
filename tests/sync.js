// Checks how progress is combined and how often it is saved: npm test
import assert from 'node:assert/strict';
import { SYNC } from '../src/sync.js';

let failed = 0;
const test = async (name, f) => { try { await f(); } catch (e) { failed++; console.error('FAIL', name, '-', e.message); } };

// A clock that only moves when told to.
function clock() {
  let now = 0, next = 1;
  const jobs = new Map();
  return {
    setTimeout: (f, ms) => { const id = next++; jobs.set(id, { at: now + ms, f }); return id; },
    clearTimeout: id => jobs.delete(id),
    async to(t) {
      for (;;) {
        const due = [...jobs].filter(([, j]) => j.at <= t).sort((a, b) => a[1].at - b[1].at)[0];
        if (!due) break;
        jobs.delete(due[0]); now = due[1].at; due[1].f();
        await new Promise(r => setImmediate(r));
      }
      now = t;
    }
  };
}
const settle = () => new Promise(r => setImmediate(r));

await test('merge keeps both devices', () => {
  const m = SYNC.merge({ read: { x: 1 }, t: { 'read:x': 5 } }, { read: { y: 1 }, t: { 'read:y': 6 } });
  assert.deepEqual(Object.keys(m.read).sort(), ['x', 'y']);
});

await test('reset wins', () => {
  const m = SYNC.merge({ reset: 10, read: {} }, { reset: 0, read: { x: 1 } });
  assert.deepEqual(m.read, {});
});

await test('one write per wait', async () => {
  const c = clock(); let n = 0;
  const s = SYNC.saver({ write: async () => { n++; }, status: () => {}, timers: c });
  for (let i = 0; i < 5; i++) s.changed();
  await c.to(15000); assert.equal(n, 1);
  await c.to(15001); s.changed();
  await c.to(29999); assert.equal(n, 1);
  await c.to(30001); assert.equal(n, 2);
});

await test('flush sends pending change', async () => {
  const c = clock(); let n = 0;
  const s = SYNC.saver({ write: async () => { n++; }, status: () => {}, timers: c });
  s.changed(); s.flush(); await settle();
  assert.equal(n, 1);
  await c.to(15000); assert.equal(n, 1);
});

await test('flush with nothing pending', async () => {
  const c = clock(); let n = 0;
  const s = SYNC.saver({ write: async () => { n++; }, status: () => {}, timers: c });
  s.flush(); await settle();
  assert.equal(n, 0);
});

await test('failed write retries', async () => {
  const c = clock(); let n = 0; const seen = [];
  const s = SYNC.saver({ write: async () => { if (n++ === 0) throw new Error('offline'); }, status: v => seen.push(v), timers: c });
  s.changed(); await c.to(15000);
  assert.equal(seen.at(-1), 'error');
  await c.to(30000);
  assert.equal(n, 2); assert.equal(seen.at(-1), 'on');
});

await test('stop drops pending change', async () => {
  const c = clock(); let n = 0;
  const s = SYNC.saver({ write: async () => { n++; }, status: () => {}, timers: c });
  s.changed(); s.stop(); s.flush(); await c.to(60000);
  assert.equal(n, 0);
});

await test('first sign-in merges and saves both', async () => {
  let local = { ...SYNC.blank(), read: { x: 1 }, t: { 'read:x': 5 } }, who, snap;
  const saved = [];
  const account = { onUser: f => { who = f; }, watch: (uid, f) => { snap = f; return () => {}; }, save: async (uid, d) => { saved.push([uid, d]); } };
  await SYNC.connect({ get: () => local, put: p => { local = p; }, status: () => {}, account });
  who({ uid: 'u1' });
  snap({ ...SYNC.blank(), read: { y: 1 }, t: { 'read:y': 6 } }, false); await settle();
  assert.deepEqual(Object.keys(local.read).sort(), ['x', 'y']);
  assert.equal(saved.length, 1); assert.equal(saved[0][0], 'u1');
  assert.deepEqual(Object.keys(saved[0][1].read).sort(), ['x', 'y']);
  snap(saved[0][1], true); // cached copies are ignored
  who(null); assert.equal(saved.length, 1);
});

console.log(`sync: ${failed} failures`);
if (failed) process.exitCode = 1;
