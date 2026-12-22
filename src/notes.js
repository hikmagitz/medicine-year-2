// The reader's own PDF notes. A file is kept in this browser (IndexedDB) and never leaves the device: nothing here uses the network.
export const NOTES = (() => {
  const open = () => new Promise((ok, no) => {
    const r = indexedDB.open('own-notes', 1);
    r.onupgradeneeded = () => { r.result.createObjectStore('files'); r.result.createObjectStore('info', { keyPath: 'id' }); };
    r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
  });
  const run = async (mode, f) => {
    const db = await open();
    try {
      return await new Promise((ok, no) => { const t = db.transaction(['files', 'info'], mode), r = f(t.objectStore('info'), t.objectStore('files')); t.oncomplete = () => ok(r && r.result); t.onerror = t.onabort = () => no(t.error); });
    } finally { db.close(); }
  };

  // Reads the page count and the bookmarks of a PDF. Files with a compressed structure give an empty list: the reader still works, without lectures.
  const str = s => {
    let b;
    if (s[0] === '<') b = (s.slice(1, -1).replace(/\s/g, '').match(/../g) || []).map(h => String.fromCharCode(parseInt(h, 16))).join('');
    else b = s.slice(1, -1).replace(/\\([0-7]{1,3}|\r?\n|[\s\S])/g, (_, c) => /^[0-7]/.test(c) ? String.fromCharCode(parseInt(c, 8)) : { n: ' ', r: ' ', t: ' ' }[c] ?? (/\n/.test(c) ? '' : c));
    if (b.startsWith('\xfe\xff')) b = (b.slice(2).match(/[\s\S]{2}/g) || []).map(p => String.fromCharCode(p.charCodeAt(0) * 256 + p.charCodeAt(1))).join('');
    return b.replace(/\s+/g, ' ').trim();
  };
  function parse(buf) {
    const none = { pages: 0, marks: [] };
    try {
      const u = new Uint8Array(buf); let d = '';
      for (let i = 0; i < u.length; i += 32768) d += String.fromCharCode.apply(null, u.subarray(i, i + 32768));
      const at = new Map(); for (const m of d.matchAll(/(?:^|[\r\n])(\d+) \d+ obj\b/g)) at.set(+m[1], m.index + m[0].length);
      const obj = n => at.has(n) ? d.slice(at.get(n), d.indexOf('endobj', at.get(n))) : '', ref = (o, k) => +(o.match(new RegExp(`/${k}\\s+(\\d+) \\d+ R`)) || [])[1] || 0;
      const root = obj(+[...d.matchAll(/\/Root\s+(\d+) \d+ R/g)].pop()[1]), page = new Map(), seen = new Set();
      const walk = n => { if (seen.has(n)) return; seen.add(n); const o = obj(n), kids = o.match(/\/Kids\s*\[([^\]]*)\]/); if (kids) for (const m of kids[1].matchAll(/(\d+) \d+ R/g)) walk(+m[1]); else if (o) page.set(n, page.size + 1); };
      walk(ref(root, 'Pages'));
      const marks = [], past = new Set();
      for (let n = ref(obj(ref(root, 'Outlines')), 'First'); n && !past.has(n); n = ref(obj(n), 'Next')) {
        past.add(n); const o = obj(n), t = o.match(/\/Title\s*(\((?:\\[\s\S]|[^\\)])*\)|<[0-9a-fA-F\s]*>)/), a = ref(o, 'A'), dest = (a ? obj(a) : o).match(/\/(?:D|Dest)\s*\[\s*(\d+) \d+ R/);
        if (t && dest && page.has(+dest[1])) marks.push({ t: str(t[1]), p: page.get(+dest[1]) });
      }
      return { pages: page.size, marks };
    } catch { return none; }
  }

  return {
    parse,
    list: () => run('readonly', i => i.getAll()).then(v => (v || []).sort((a, b) => a.name.localeCompare(b.name))),
    file: id => run('readonly', (_, f) => f.get(id)),
    save: info => run('readwrite', i => { i.put(info); }),
    remove: id => run('readwrite', (i, f) => { i.delete(id); f.delete(id); }),
    async add(file, name, subject = '') {
      const buf = await file.arrayBuffer();
      if (String.fromCharCode(...new Uint8Array(buf, 0, Math.min(1024, buf.byteLength))).indexOf('%PDF') < 0) throw Error('not a PDF');
      const info = { id: Date.now().toString(36), name, subject, page: 1, ...parse(buf) };
      await run('readwrite', (i, f) => { i.put(info); f.put(new Blob([buf], { type: 'application/pdf' }), info.id); });
      try { navigator.storage?.persist?.(); } catch { }
      return info;
    }
  };
})();
