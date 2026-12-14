(() => {
  const L = window.LESSONS, $ = s => document.querySelector(s), main = $('#main'), DAY = 864e5;
  const byId = id => L.find(l => l.id === id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const SUB = window.SUBJECTS, names = Object.keys(SUB);
  for (const n of names) for (const l of L) if (SUB[n].groups[l.system]) l.subject = n;
  const of = s => L.filter(l => l.subject === s);

  /* ---------- Saved progress (stays in this browser) ---------- */
  const KEY = 'medicine-y2', OLD = ['physio-y2', 'histo-y2', 'anat-y2'];
  let S = { ...SYNC.blank(), theme: null }, changed = () => {}, synced = '';
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) S = { ...S, ...JSON.parse(saved) };
    else for (const k of OLD) { // first visit: bring in progress from the separate subject sites
      const o = JSON.parse(localStorage.getItem(k) || '{}');
      for (const f of ['read', 'best', 'cards', 'missed', 't']) Object.assign(S[f], o[f]);
    }
  } catch { }
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } };
  const save = () => { store(); changed(); };
  const set = (f, k, v) => { S[f][k] = v; S.t[`${f}:${k}`] = Date.now(); };

  // Flashcards move up a box when known; each box waits longer.
  const WAIT = [0, 1, 3, 7, 14, 30];
  const within = id => L.filter(l => !id || l.id === id || l.subject === id);
  const allCards = id => within(id).flatMap(l => l.cards.map((c, i) => ({ key: `${l.id}:${i}`, l, q: c[0], a: c[1] })));
  const due = id => allCards(id).filter(c => !S.cards[c.key] || S.cards[c.key].due <= Date.now());
  const allQ = id => within(id).flatMap(l => l.quiz.map((q, i) => ({ key: `${l.id}:${i}`, l, ...q })));
  const mastered = l => !!S.read[l.id] && (S.best[l.id] || 0) >= 80;

  /* ---------- Theme ---------- */
  function theme(t) { document.documentElement.dataset.theme = t; $('#theme').textContent = t === 'dark' ? 'Light' : 'Dark'; }
  theme(S.theme || document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  $('#theme').onclick = () => { S.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; theme(S.theme); save(); };

  function syncNote() {
    if ($('#sync')) $('#sync').textContent = synced === 'on' ? 'Your progress is saved to your account and follows you to your other devices.' : synced === 'error' ? 'Your progress is saved on this device. Syncing is not working right now.' : 'Your progress is saved on this device.';
  }

  /* ---------- Navigation ---------- */
  let here = '', subject = null;
  function nav(cur) {
    here = cur;
    const a = (h, t) => `<a href="#${h || 'home'}" ${cur === h ? 'aria-current="page"' : ''}>${t}</a>`;
    $('#nav').innerHTML = a('', 'All subjects') + a('cards', `Flashcards (${due().length} due)`) + a('quiz', 'Mixed quiz') + a('checks', 'Ask your lecturer') +
      names.map(n => `<details ${n === subject ? 'open' : ''}><summary>${SUB[n].name}</summary>${a(n, `${SUB[n].name} overview`)}${Object.entries(SUB[n].groups).map(([s, t]) => `<div data-system="${s}"><h2>${t}</h2>${L.filter(l => l.system === s).map(l => a(`lesson-${l.id}`, l.title)).join('')}</div>`).join('')}</details>`).join('');
  }
  const closeMenu = () => { $('#nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false'); };
  $('#menu').onclick = () => $('#menu').setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
  $('#nav').onclick = e => { if (e.target.closest('a')) closeMenu(); };

  /* ---------- Overview ---------- */
  const count = s => `${of(s).filter(mastered).length} of ${of(s).length}`;
  function strip(s) {
    const W = 120, ls = of(s);
    return `<div class="strip" role="img" aria-label="${count(s)} lessons mastered"><svg viewBox="0 0 ${W * ls.length} 112" style="max-width:${W * ls.length}px">` + ls.map((l, i) =>
      `<g data-system="${l.system}"><path transform="translate(${i * W})" class="${mastered(l) ? 'on' : ''}" d="${SUB[s].shape}"/><text x="${i * W + 60}" y="102" text-anchor="middle">${i + 1}</text></g>`).join('') + '</svg></div>';
  }
  function subjectPage(s) {
    const ls = of(s), n = due(s).length;
    main.innerHTML = `<h1>${SUB[s].name}</h1><p class="lead">${SUB[s].about}</p>
      <div class="row"><a class="btn primary" href="#cards-${s}">Review flashcards (${n} due)</a><a class="btn" href="#quiz-${s}">${SUB[s].name} quiz</a></div>
      ${strip(s)}<p class="note">Each lesson lights up when you have marked it read and scored at least 80% on its quiz. ${count(s)} so far.</p>` +
      Object.entries(SUB[s].groups).map(([g, t]) => `<section class="group" data-system="${g}"><h2>${t}</h2><ul class="lectures">${ls.map((l, i) => l.system !== g ? '' :
        `<li><div><a class="t" href="#lesson-${l.id}">${i + 1}. ${l.title}</a><p>${l.goal}</p></div><div class="status">${S.read[l.id] ? 'Read' : 'Not read'}<br>${l.id in S.best ? `Best quiz ${S.best[l.id]}%` : 'Quiz not taken'}</div></li>`).join('')}</ul></section>`).join('');
  }
  function home() {
    main.innerHTML = `<h1>Your second-year lectures, ready to revise</h1>
      <p class="lead">Pick a subject, or review everything that is due today.</p>
      <div class="row"><a class="btn primary" href="#cards">Review flashcards (${due().length} due)</a><a class="btn" href="#quiz">Start a mixed quiz</a></div>` +
      names.map(s => `<section class="group" data-system="${of(s)[0].system}"><h2><a href="#${s}">${SUB[s].name}</a></h2><p class="note">${count(s)} lessons mastered. ${due(s).length} flashcards due.</p>${strip(s)}<p>${Object.values(SUB[s].groups).join(' · ')}</p></section>`).join('') +
      `<div class="row" style="margin-top:40px"><button id="reset">Reset all progress</button></div><p class="note" id="sync"></p>`;
    syncNote();
    $('#reset').onclick = () => { 
      const b = $('#reset');
      if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Tap again to erase everything'; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = 'Reset all progress'; } }, 5000); return; }
      S = { ...SYNC.blank(), reset: Date.now(), theme: S.theme }; save(); route();
    };
  }

  /* ---------- Lesson ---------- */
  const figure = f => {
    const n = (window.FIGS || {})[f.f] || {};
    return `<figure><button data-src="${n.src}" data-cap="${esc(f.c)} (slide ${n.slide})" aria-label="Enlarge: ${esc(f.c)}"><img loading="lazy" src="${n.src}" width="${n.w}" height="${n.h}" alt="${esc(f.c)}"></button><figcaption>${f.c}. Slide ${n.slide}.</figcaption></figure>`;
  };
  const checkBox = l => ([w, s, r]) => `<div class="check"><b>${w}</b><p>${SUB[l.subject].said}: ${s}</p><p>Textbooks: ${r}</p></div>`;
  function lesson(l, at) {
    main.innerHTML = `<article class="lesson"><h1>${l.title}</h1><p class="lead">${l.goal}</p>
      <div class="row"><a class="btn primary" href="#quiz-${l.id}">Take the quiz</a><a class="btn" href="#cards-${l.id}">Flashcards</a></div>
      <p class="note">${SUB[l.subject].source}: ${esc(l.deck)}</p>
      ${l.sections.map((s, i) => `<section id="s${i}"><h2>${s.h}</h2><div class="prose">${s.html.replace(/<table>/g, '<div class="tw"><table>').replace(/<\/table>/g, '</table></div>')}</div>${s.widget ? `<div class="widget" data-widget="${s.widget}"></div>` : ''}${s.figs ? `<div class="figs">${s.figs.map(figure).join('')}</div>` : ''}</section>`).join('')}
      <section><h2>Numbers to know</h2><dl class="numbers">${l.numbers.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>
      ${l.checks.length ? `<section class="prose"><h2>Ask your lecturer</h2><p>These points differ from standard textbooks. Find out which version the exam expects.</p>${l.checks.map(checkBox(l)).join('')}</section>` : ''}
      <div class="row" style="margin-top:40px"><button id="read"></button><a class="btn primary" href="#quiz-${l.id}">Take the quiz</a></div></article>`;
    main.querySelectorAll('[data-widget]').forEach(w => window.WIDGETS[w.dataset.widget](w));
    main.querySelectorAll('figure button').forEach(b => b.onclick = () => { const z = $('#zoom'); z.querySelector('img').src = b.dataset.src; z.querySelector('img').alt = b.dataset.cap; z.querySelector('p').textContent = b.dataset.cap; z.showModal(); });
    const r = $('#read'), label = () => r.textContent = S.read[l.id] ? 'Mark as not read' : 'Mark as read';
    r.onclick = () => { set('read', l.id, !S.read[l.id]); save(); label(); };
    label();
    if (at) document.getElementById(at)?.scrollIntoView();
  }

  /* ---------- Quiz ---------- */
  function quiz(id) {
    const l = id && byId(id), s = SUB[id], missed = allQ(id).filter(q => S.missed[q.key]), title = s ? `${s.name} quiz` : 'Mixed quiz';
    if (l) return runQuiz(shuffle(allQ(id)), l.title, id);
    main.innerHTML = `<div class="practice"><h1>${title}</h1><p class="lead">Questions from every ${s ? `${s.name.toLowerCase()} lesson` : 'subject'}, in random order. Mixing topics makes recall harder now and stronger later.</p>
      <div class="row"><button class="primary" data-n="10">10 questions</button><button data-n="20">20 questions</button><button data-n="999">All ${allQ(id).length}</button>${missed.length ? `<button data-m>Retry ${missed.length} missed</button>` : ''}</div></div>`;
    main.querySelectorAll('[data-n]').forEach(b => b.onclick = () => runQuiz(shuffle(allQ(id)).slice(0, +b.dataset.n), title));
    const m = main.querySelector('[data-m]'); if (m) m.onclick = () => runQuiz(shuffle(missed), 'Missed questions');
  }
  function runQuiz(qs, title, id) {
    let i = 0, score = 0; const wrong = [];
    const step = () => {
      if (i >= qs.length) return end();
      const q = qs[i], opts = shuffle(q.o.map((t, k) => ({ t, ok: k === 0 }))); // the first option in the content file is the correct one
      main.innerHTML = `<div class="practice" data-system="${q.l.system}"><p class="note">${title}: question ${i + 1} of ${qs.length}</p><div class="meter"><i style="width:${i / qs.length * 100}%"></i></div>
        <h2 tabindex="-1">${q.q}</h2><div class="opts">${opts.map(o => `<button>${o.t}</button>`).join('')}</div><div aria-live="polite" id="fb"></div></div>`;
      const bs = [...main.querySelectorAll('.opts button')];
      bs.forEach((b, k) => b.onclick = () => {
        bs.forEach((x, j) => { x.disabled = true; if (opts[j].ok) x.classList.add('right'); });
        if (opts[k].ok) { score++; if (S.missed[q.key]) set('missed', q.key, 0); } else { b.classList.add('wrong'); wrong.push(q); set('missed', q.key, 1); }
        save();
        $('#fb').innerHTML = `<p><b>${opts[k].ok ? 'Correct.' : 'Not quite.'}</b> ${q.e}</p><button class="primary" id="next">${i + 1 < qs.length ? 'Next question' : 'See result'}</button>`;
        $('#next').onclick = () => { i++; step(); }; $('#next').focus();
      });
      if (i) main.querySelector('h2').focus();
      scrollTo(0, 0);
    };
    const end = () => {
      const pc = Math.round(score / qs.length * 100);
      if (id) { S.best[id] = Math.max(S.best[id] || 0, pc); save(); }
      main.innerHTML = `<div class="practice"><h1>${score} of ${qs.length} correct</h1><p class="lead">${pc >= 80 ? 'Solid. Come back in a few days to check it stays.' : 'Reread the sections below, then try again.'}</p>
        ${wrong.length ? `<h2>To review</h2><ul class="hits">${wrong.map(q => `<li>${q.q}<br><b>${q.o[0]}</b><br><a href="#lesson-${q.l.id}">${q.l.title}</a></li>`).join('')}</ul>` : ''}
        <div class="row"><button class="primary" id="again">Try again</button>${wrong.length ? '<button id="redo">Only the missed ones</button>' : ''}<a class="btn" href="#home">Overview</a></div></div>`;
      $('#again').onclick = () => runQuiz(shuffle(qs), title, id);
      if ($('#redo')) $('#redo').onclick = () => runQuiz(shuffle(wrong), 'Missed questions');
      main.focus(); scrollTo(0, 0);
    };
    step();
  }

  /* ---------- Flashcards ---------- */
  let keys = null;
  function cards(id, all) {
    const l = id && byId(id); let deck = shuffle(all ? allCards(id) : due(id)).slice(0, all || l ? undefined : 20), done = 0;
    const total = deck.length, title = l ? l.title : SUB[id] ? `${SUB[id].name} flashcards` : 'Today\'s flashcards';
    const step = () => {
      nav(id ? null : 'cards');
      if (!deck.length) {
        keys = null;
        const left = due(id).length;
        main.innerHTML = `<div class="practice"><h1>${total ? 'Session finished' : 'Nothing due'}</h1><p class="lead">${total ? `You reviewed ${total} cards. ` : ''}${left ? `${left} more are due.` : 'The next cards will appear when they are due.'}</p>
          <div class="row">${left ? '<button class="primary" id="more">Keep going</button>' : ''}<button id="all">Review all cards anyway</button><a class="btn" href="#home">Overview</a></div></div>`;
        if ($('#more')) $('#more').onclick = () => cards(id); $('#all').onclick = () => cards(id, true); return;
      }
      const c = deck[0];
      main.innerHTML = `<div class="practice" data-system="${c.l.system}"><p class="note">${title}: ${done} of ${total} learned in this session</p><div class="meter"><i style="width:${done / total * 100}%"></i></div>
        <div class="card" aria-live="polite"><p class="q">${c.q}</p><p class="a" hidden>${c.a}</p></div>
        <div class="row" id="ask"><button class="primary">Show answer</button><span class="note">or press Space</span></div>
        <div class="row" id="rate" hidden><button>1. I did not know</button><button class="primary">2. I knew it</button></div>
        <p class="note">Say the answer out loud before you look. From: ${c.l.title}</p></div>`;
      const show = () => { main.querySelector('.a').hidden = false; $('#ask').hidden = true; $('#rate').hidden = false; $('#rate .primary').focus(); };
      const rate = ok => {
        const box = ok ? Math.min((S.cards[c.key]?.box || 0) + 1, WAIT.length - 1) : 0;
        S.cards[c.key] = { box, due: Date.now() + WAIT[box] * DAY, t: Date.now() }; save();
        deck.shift(); if (ok) done++; else deck.splice(Math.min(3, deck.length), 0, c);
        step();
      };
      $('#ask button').onclick = show; const [no, yes] = main.querySelectorAll('#rate button'); no.onclick = () => rate(false); yes.onclick = () => rate(true);
      keys = e => {
        if (e.target.matches('input')) return;
        const open = !$('#rate').hidden;
        if (e.code === 'Space' && !open) { e.preventDefault(); show(); } else if (open && e.key === '1') rate(false); else if (open && e.key === '2') rate(true);
      };
    };
    step();
  }
  document.addEventListener('keydown', e => keys && keys(e));

  /* ---------- Lecturer list and search ---------- */
  function checks() {
    main.innerHTML = `<div class="prose"><h1>Ask your lecturer</h1><p class="lead">Points where the course material differs from standard textbooks. Bring this list to class and confirm which version the exam expects.</p>${L.filter(l => l.checks.length).map(l => `<section class="group" data-system="${l.system}"><h2>${l.title}</h2>${l.checks.map(checkBox(l)).join('')}</section>`).join('')}</div>`;
  }
  const strip_ = h => h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ');
  const index = L.flatMap(l => [...l.sections.map((s, i) => ({ l, i, h: s.h, t: strip_(s.html) })), ...l.cards.map(c => ({ l, h: c[0], t: c[1] }))]);
  function search(v) {
    const words = v.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = index.filter(x => words.every(w => (x.h + ' ' + x.t).toLowerCase().includes(w))).sort((x, y) => (y.l.subject === subject) - (x.l.subject === subject)).slice(0, 60);
    main.innerHTML = `<div class="prose"><h1>Results for “${esc(v)}”</h1><p class="lead">${hits.length ? `${hits.length} found` : 'Nothing found. Try a shorter word, such as “calcium” or “kidney”.'}</p><ul class="hits">${hits.map(x => {
      const p = Math.max(0, x.t.toLowerCase().indexOf(words[0]) - 60);
      return `<li data-system="${x.l.system}"><a href="#lesson-${x.l.id}${x.i != null ? `-s${x.i}` : ''}">${x.h}</a><br><span class="note">${SUB[x.l.subject].name}: ${x.l.title}</span><br>${p ? '…' : ''}${esc(x.t.slice(p, p + 190))}${x.t.length > p + 190 ? '…' : ''}</li>`;
    }).join('')}</ul></div>`;
  }
  $('#search').oninput = e => { const v = e.target.value.trim(); keys = null; if (v.length > 1) { main.removeAttribute('data-system'); search(v); } else if (!v) route(); };

  /* ---------- Router ---------- */
  function route() {
    keys = null;
    const [p, id, at] = location.hash.replace(/^#(home$)?/, '').split('-'), l = byId(id);
    main.removeAttribute('data-system'); if (l) main.dataset.system = l.system;
    subject = l ? l.subject : SUB[id] ? id : SUB[p] ? p : null;
    nav(p === 'lesson' ? `lesson-${id}` : id ? null : p || ''); scrollTo(0, 0);
    document.title = `${l ? l.title : SUB[id] || SUB[p] ? SUB[id || p].name : 'Medicine, year 2'}`;
    if (p === 'lesson' && l) lesson(l, at); else if (p === 'quiz') quiz((l || SUB[id]) && id); else if (p === 'cards') cards((l || SUB[id]) && id); else if (p === 'checks') checks(); else if (SUB[p]) subjectPage(p); else home();
  }
  addEventListener('hashchange', () => { $('#search').value = ''; route(); });
  $('.skip').onclick = e => { e.preventDefault(); main.focus(); };
  route();
  SYNC.connect({
    get: () => S,
    put: p => { S = { ...p, theme: S.theme }; store(); if (here === '' && !$('#search').value) { const y = scrollY; home(); scrollTo(0, y); } nav(here); },
    status: v => { synced = v; syncNote(); }
  }).then(f => { changed = f; f(); });
})();
