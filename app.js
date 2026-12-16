(() => {
  const L = window.LESSONS, $ = s => document.querySelector(s), main = $('#main'), DAY = 864e5;
  const byId = id => L.find(l => l.id === id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const SUB = window.SUBJECTS, names = ['physiology', 'anatomy', 'histology'], BACT = 'Bacteriology'; // Bacteriology has no lessons: it holds the reader's own cards
  for (const n of names) SUB[n].list = Object.keys(SUB[n].groups).flatMap(g => L.filter(l => l.system === g).map(l => Object.assign(l, { subject: n })));
  const of = s => SUB[s].list;

  // Drawings: connect each one to the lesson that shows it.
  const DR = window.DRAWINGS;
  for (const [id, d] of Object.entries(DR)) if (d.at) { const [l, i] = d.at.split('-'), s = byId(l).sections[i]; s.draw = [...(s.draw || []), id]; }
  for (const l of L) l.sections.forEach((s, i) => (s.draw || []).forEach(id => Object.assign(DR[id], { l, i })));
  const drawIds = [...new Set(names.flatMap(n => of(n).flatMap(l => l.sections.flatMap(s => s.draw || []))))];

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

  const last = { get: () => { try { return byId(localStorage.getItem(KEY + '-last')); } catch { } }, set: id => { try { localStorage.setItem(KEY + '-last', id); } catch { } } };

  // Cards the reader writes. The text has its own storage entry, so "Reset all progress" never deletes it.
  const OWN = KEY + '-own';
  const own = {
    get() { try { const v = JSON.parse(localStorage.getItem(OWN)); return Array.isArray(v) ? v : []; } catch { return []; } },
    put(v) { try { localStorage.setItem(OWN, JSON.stringify(v)); return true; } catch { return false; } }
  };
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const isOwn = id => id === 'own' || !!id && id.startsWith('own/');
  const ownLink = t => `#cards-${encodeURIComponent(`own/${t}`).replace(/-/g, '%2D')}`;
  const inTopic = (c, t) => c.s === t || c.s.startsWith(`${t}: `); // "Bacteriology" also covers "Bacteriology: Chapter 1"
  const ownCards = id => own.get().filter(c => !id || id === 'own' || inTopic(c, id.slice(4))).map(c => ({ key: `own:${c.id}`, l: { title: esc(c.s), system: '' }, q: esc(c.q), a: esc(c.a) }));

  // Flashcards move up a box when known; each box waits longer.
  const WAIT = [0, 1, 3, 7, 14, 30];
  const within = id => L.filter(l => !id || l.id === id || l.subject === id);
  const allCards = id => isOwn(id) ? ownCards(id) : [...within(id).flatMap(l => l.cards.map((c, i) => ({ key: `${l.id}:${i}`, l, q: c[0], a: c[1] }))), ...(id ? [] : ownCards())];
  const due = id => allCards(id).filter(c => !S.cards[c.key] || S.cards[c.key].due <= Date.now());
  const allQ = id => within(id).flatMap(l => l.quiz.map((q, i) => ({ key: `${l.id}:${i}`, l, ...q })));
  const mastered = l => !!S.read[l.id] && (S.best[l.id] || 0) >= 80;
  const state = l => mastered(l) ? 'done' : S.read[l.id] || l.id in S.best ? 'part' : 'new';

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
    const top = (h, t, n) => `<a href="#${h || 'home'}" ${cur === h ? 'aria-current="page"' : ''}>${t}${n ? ` <b class="count">${n}</b>` : ''}</a>`, n = due().length;
    $('#nav').innerHTML = top('', 'Home') + names.map(n => `<details ${n === subject ? 'open' : ''}><summary>${SUB[n].name}</summary>${a(n, `${SUB[n].name} overview`)}${Object.entries(SUB[n].groups).map(([s, t]) => `<div data-system="${s}"><h2>${t}</h2>${of(n).filter(l => l.system === s).map(l => `<a href="#lesson-${l.id}" ${cur === `lesson-${l.id}` ? 'aria-current="page"' : ''}><i class="dot ${state(l)}"></i>${l.title}</a>`).join('')}</div>`).join('')}</details>`).join('') + `<div class="cat">${a('bacteriology', BACT)}</div><div class="tools">` +
      top('cards', 'Flashcards', n) + top('own', 'My own cards') + top('quiz', 'Mixed quiz') + top('atlas', 'Pictures') + top('checks', 'Ask your lecturer') + '</div>';
    document.querySelectorAll('#tabs a').forEach(x => x.toggleAttribute('aria-current', x.hash === `#${cur || 'home'}`));
    $('#tabs .count').textContent = n > 99 ? '99+' : n || '';
  }
  const closeMenu = () => { $('#nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false'); };
  $('#menu').onclick = $('#tabs button').onclick = () => { const open = $('#nav').classList.toggle('open'); $('#menu').setAttribute('aria-expanded', open); if (open) scrollTo(0, 0); };
  $('#nav').onclick = e => { if (e.target.closest('a')) closeMenu(); };

  /* ---------- Overview ---------- */
  const count = s => `${of(s).filter(mastered).length} of ${of(s).length}`;
  const bar = s => `<div class="segs" role="img" aria-label="${count(s)} lessons mastered">${of(s).map(l => `<i class="${state(l)}" data-system="${l.system}"></i>`).join('')}</div>`;
  const chip = l => `<span class="chip ${state(l)}">${mastered(l) ? 'Mastered' : S.read[l.id] ? 'Read' : 'Not read'}</span>${l.id in S.best ? `<span class="chip">Quiz ${S.best[l.id]}%</span>` : ''}${l.new && state(l) === 'new' ? '<span class="chip fresh">New</span>' : ''}`;
  const thumb = l => { const d = l.sections.flatMap(s => s.draw || [])[0], f = l.sections.flatMap(s => s.figs || [])[0], g = f && window.FIGS[f.f]; return `<span class="thumb" aria-hidden="true">${d ? DR[d].svg : g ? `<img loading="lazy" src="${g.src}" alt="">` : ''}</span>`; };
  function subjectPage(s) {
    const ls = of(s), n = due(s).length;
    main.innerHTML = `<h1>${SUB[s].name}</h1><p class="lead">${SUB[s].about}</p>
      <div class="row"><a class="btn primary" href="#cards-${s}">Review flashcards (${n} due)</a><a class="btn" href="#quiz-${s}">${SUB[s].name} quiz</a><a class="btn" href="#atlas">Pictures</a></div>
      ${bar(s)}<p class="note">${count(s)} lessons mastered. A lesson is mastered when you have marked it read and scored at least 80% on its quiz.</p>` +
      Object.entries(SUB[s].groups).map(([g, t]) => `<section class="group" data-system="${g}"><h2>${t}</h2><ul class="tiles">${ls.map((l, i) => l.system !== g ? '' :
        `<li><a href="#lesson-${l.id}">${thumb(l)}<b>${i + 1}. ${l.title}</b><span>${l.goal}</span></a><p>${chip(l)}</p></li>`).join('')}</ul></section>`).join('');
  }
  function home() {
    const l = last.get() || L[0], d = due().length, miss = allQ().filter(q => S.missed[q.key]).length, fresh = L.filter(x => x.new && state(x) === 'new'), next = of(l.subject)[of(l.subject).indexOf(l) + 1];
    const go = mastered(l) && next ? next : l, bact = allCards(`own/${BACT}`).length;
    main.innerHTML = `<div class="hero"><h1>${last.get() ? 'Welcome back' : 'Your second-year lectures, ready to revise'}</h1><img class="logo" src="logo/utms.png" alt="" width="800" height="477"></div>
      <div class="today"><a class="go" data-system="${go.system}" href="#lesson-${go.id}"><span>${last.get() ? go === l ? 'Continue reading' : 'Next lesson' : 'Start here'}</span><b>${go.title}</b><em>${SUB[go.subject].name}</em></a>
        <a href="#cards"><span>Flashcards</span><b>${d} due</b><em>${d ? 'About 20 cards per session' : 'Nothing to review now'}</em></a>
        <a href="#quiz"><span>Quiz</span><b>${miss ? `${miss} missed` : 'Mixed quiz'}</b><em>${miss ? 'Retry the ones you missed' : 'Questions from every subject'}</em></a></div>` +
      `<div class="subjects">${names.map(s => `<section class="subject" data-system="${of(s)[0].system}"><h2><a href="#${s}">${SUB[s].name}</a></h2>${bar(s)}<p class="note">${count(s)} lessons mastered</p><p>${Object.values(SUB[s].groups).join(', ')}</p><div class="row"><a class="btn" href="#${s}">Open</a><a class="btn" href="#quiz-${s}">Quiz</a></div></section>`).join('')}
        <section class="subject"><h2><a href="#bacteriology">${BACT}</a></h2><p class="note">${bact ? `${bact} of your own cards, ${due(`own/${BACT}`).length} due` : 'No cards yet'}</p><p>No lessons here yet. Add your own questions and answers from the lecture slides.</p><div class="row"><a class="btn" href="#bacteriology">Open</a>${bact ? `<a class="btn" href="${ownLink(BACT)}">Review</a>` : ''}</div></section></div>` +
      (fresh.length ? `<section class="group"><h2>New lessons</h2><ul class="new">${fresh.map(x => `<li data-system="${x.system}"><a href="#lesson-${x.id}">${x.title}</a> <span class="note">${SUB[x.subject].name}</span></li>`).join('')}</ul></section>` : '') +
      `<section class="group"><h2>Pictures</h2><p class="note">Labelled drawings. Open one and hide its labels to test yourself.</p><div class="strip">${drawIds.filter((_, i) => i % 4 === 1).map(tile).join('')}</div><p><a href="#atlas">See all ${drawIds.length} drawings</a></p></section>
      <section class="group"><h2>My own cards</h2><p class="note">Write or paste questions from any course. They are reviewed together with the other flashcards.</p><a class="btn" href="#own">Open my cards</a></section>
      <div class="row" style="margin-top:40px"><button id="reset">Reset all progress</button></div><p class="note" id="sync"></p>`;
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
  const tile = id => `<a class="tile" data-system="${DR[id].l.system}" href="#atlas-${id}"><span class="thumb" aria-hidden="true">${DR[id].svg}</span><b>${DR[id].t}</b></a>`;
  const drawing = id => `<figure class="draw"><div class="dw">${DR[id].svg}</div><figcaption>${DR[id].t}. Simplified drawing.</figcaption><div class="row"><button data-hide aria-pressed="false">Hide labels</button><button data-big>Enlarge</button></div></figure>`;
  // "Hide labels" covers every label; tap a cover to check your answer.
  function cover(fig, on) {
    fig.querySelectorAll('.mask').forEach(m => m.remove());
    fig.querySelector('[data-hide]').setAttribute('aria-pressed', on); fig.querySelector('[data-hide]').textContent = on ? 'Show labels' : 'Hide labels';
    if (on) fig.querySelectorAll('.lb').forEach(g => {
      const b = [...g.querySelectorAll('text')].map(t => t.getBBox()), x = Math.min(...b.map(r => r.x)), y = Math.min(...b.map(r => r.y)), m = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      const w = Math.max(...b.map(r => r.x + r.width)) - x, h = Math.max(...b.map(r => r.y + r.height)) - y;
      m.innerHTML = `<rect x="${x - 4}" y="${y - 1}" width="${w + 8}" height="${h + 2}" rx="5"/><text x="${x + w / 2}" y="${y + h / 2 + 6}" text-anchor="middle">?</text>`;
      m.setAttribute('class', 'mask'); m.setAttribute('tabindex', 0); m.setAttribute('role', 'button'); m.setAttribute('aria-label', 'Hidden label, tap to show');
      m.onclick = () => { m.remove(); if (!fig.querySelector('.mask')) cover(fig, false); }; m.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); m.onclick(); } };
      g.append(m);
    });
  }
  function wireDrawings(box) {
    box.querySelectorAll('.draw').forEach(f => {
      f.querySelector('[data-hide]').onclick = e => cover(f, e.target.getAttribute('aria-pressed') !== 'true');
      f.querySelector('[data-big]').onclick = () => { $('#zoom .big').innerHTML = f.querySelector('.dw').innerHTML; zoom(null, f.querySelector('figcaption').textContent); };
    });
  }
  // Enlarged picture, with arrows to the next one on the page
  let shots = [], shot = 0;
  function zoom(src, cap) { const z = $('#zoom'), m = z.querySelector('img'); m.hidden = !src; if (src) { $('#zoom .big').innerHTML = ''; m.src = src; m.alt = cap; } z.querySelector('p').textContent = cap; z.querySelectorAll('[data-step]').forEach(b => b.hidden = !src || shots.length < 2); if (!z.open) z.showModal(); }
  const showShot = i => { shot = (i + shots.length) % shots.length; zoom(shots[shot].dataset.src, shots[shot].dataset.cap); };
  function wireShots() { shots = [...main.querySelectorAll('[data-src]')]; shots.forEach((b, i) => b.onclick = () => showShot(i)); }
  $('#zoom').querySelectorAll('[data-step]').forEach(b => b.onclick = () => showShot(shot + +b.dataset.step));
  $('#zoom').addEventListener('click', e => { if (e.target.id === 'zoom') $('#zoom').close(); });
  $('#zoom').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d && !$('#zoom img').hidden && shots.length > 1) showShot(shot + d); });

  const checkBox = l => ([w, s, r]) => `<div class="check"><b>${w}</b><p>${SUB[l.subject].said}: ${s}</p><p>Textbooks: ${r}</p></div>`;
  function lesson(l, at) {
    last.set(l.id);
    const ls = of(l.subject), k = ls.indexOf(l), prev = ls[k - 1], next = ls[k + 1], heads = [...l.sections.map((s, i) => [`s${i}`, s.h]), ['num', 'Numbers to know'], ...(l.checks.length ? [['ask', 'Ask your lecturer']] : [])];
    main.innerHTML = `<div class="reader"><article class="lesson"><p class="crumb"><a href="#${l.subject}">${SUB[l.subject].name}</a> / ${SUB[l.subject].groups[l.system]}</p><h1>${l.title}</h1><p class="lead">${l.goal}</p>
      <div class="row"><a class="btn primary" href="#quiz-${l.id}">Take the quiz</a><a class="btn" href="#cards-${l.id}">Flashcards</a></div>
      <p class="note">${SUB[l.subject].source}: ${esc(l.deck)}</p>
      ${l.sections.map((s, i) => `<section id="s${i}"><h2>${s.h}</h2><div class="prose">${s.html.replace(/<table>/g, '<div class="tw"><table>').replace(/<\/table>/g, '</table></div>')}</div> ${(s.draw || []).map(drawing).join('')}${s.widget ? `<div class="widget" data-widget="${s.widget}"></div>` : ''}${s.figs ? `<div class="figs">${s.figs.map(figure).join('')}</div>` : ''}</section>`).join('')}
      <section id="num"><h2>Numbers to know</h2><dl class="numbers">${l.numbers.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>
      ${l.checks.length ? `<section class="prose" id="ask"><h2>Ask your lecturer</h2><p>These points differ from standard textbooks. Find out which version the exam expects.</p>${l.checks.map(checkBox(l)).join('')}</section>` : ''}
      <div class="row" style="margin-top:40px"><button id="read"></button><a class="btn primary" href="#quiz-${l.id}">Take the quiz</a></div>
      <div class="pager">${prev ? `<a data-system="${prev.system}" href="#lesson-${prev.id}"><span>Previous</span>${prev.title}</a>` : '<i></i>'}${next ? `<a class="nx" data-system="${next.system}" href="#lesson-${next.id}"><span>Next</span>${next.title}</a>` : ''}</div></article>
      <aside class="toc" aria-label="In this lesson"><h2>In this lesson</h2>${heads.map(([id, h]) => `<a href="#lesson-${l.id}-${id}" data-to="${id}">${h}</a>`).join('')}</aside></div>`;
    wireDrawings(main); wireShots(); follow();
    main.querySelectorAll('[data-widget]').forEach(w => window.WIDGETS[w.dataset.widget](w));
    const r = $('#read'), label = () => r.textContent = S.read[l.id] ? 'Mark as not read' : 'Mark as read';
    r.onclick = () => { set('read', l.id, !S.read[l.id]); save(); label(); };
    label();
    if (at) document.getElementById(at)?.scrollIntoView();
  }

  // Marks the section being read in the side list, and fills the bar under the header.
  function follow() {
    const tops = [...main.querySelectorAll('.lesson section[id]')], links = [...main.querySelectorAll('.toc a')];
    links.forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById(a.dataset.to).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
    onscroll = () => {
      const now = tops.filter(s => s.getBoundingClientRect().top < 140).pop() || tops[0], h = document.documentElement.scrollHeight - innerHeight;
      links.forEach(a => a.toggleAttribute('aria-current', a.dataset.to === now.id));
      $('#readbar').style.width = `${h > 0 ? scrollY / h * 100 : 0}%`;
    };
    onscroll();
  }

  /* ---------- Pictures ---------- */
  function atlas(id) {
    if (DR[id]) {
      const i = drawIds.indexOf(id), d = DR[id], to = k => drawIds[(i + k + drawIds.length) % drawIds.length];
      main.dataset.system = d.l.system;
      main.innerHTML = `<p class="crumb"><a href="#atlas">Pictures</a> / ${SUB[d.l.subject].name}</p><h1>${d.t}</h1>${drawing(id)}<p>Explained in <a href="#lesson-${d.l.id}-s${d.i}">${d.l.title}</a>.</p>
        <div class="pager"><a href="#atlas-${to(-1)}"><span>Previous</span>${DR[to(-1)].t}</a><a class="nx" href="#atlas-${to(1)}"><span>Next</span>${DR[to(1)].t}</a></div>`;
      return wireDrawings(main);
    }
    const slides = id === 'slides', pics = L.flatMap(l => l.sections.flatMap(s => (s.figs || []).map(f => ({ f, l }))));
    main.innerHTML = `<h1>Pictures</h1><div class="row tabs"><a class="btn" href="#atlas" ${slides ? '' : 'aria-current="page"'}>Labelled drawings (${drawIds.length})</a><a class="btn" href="#atlas-slides" ${slides ? 'aria-current="page"' : ''}>Slide pictures (${pics.length})</a></div>
      <p class="note">${slides ? 'Every picture taken from the lectures. Tap one to enlarge it, then use the arrows.' : 'Open a drawing and hide its labels to test yourself.'}</p>` +
      names.map(n => { const b = slides ? of(n).filter(l => l.sections.some(s => s.figs)).map(l => `<h3>${l.title}</h3><div class="gallery">${l.sections.flatMap(s => s.figs || []).map(figure).join('')}</div>`).join('') : `<div class="gallery">${drawIds.filter(d => DR[d].l.subject === n).map(tile).join('')}</div>`; return b && b !== '<div class="gallery"></div>' ? `<section class="group"><h2>${SUB[n].name}</h2>${b}</section>` : ''; }).join('');
    wireShots();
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
  let keys = null;
  function runQuiz(qs, title, id) {
    let i = 0, score = 0; const wrong = [];
    const step = () => {
      if (i >= qs.length) return end();
      const q = qs[i], opts = shuffle(q.o.map((t, k) => ({ t, ok: k === 0 }))); // the first option in the content file is the correct one
      main.innerHTML = `<div class="practice" data-system="${q.l.system}"><p class="note">${title}: question ${i + 1} of ${qs.length}${i ? `, ${score} correct so far` : ''}</p><div class="meter"><i style="width:${i / qs.length * 100}%"></i></div>
        <h2 tabindex="-1">${q.q}</h2><div class="opts">${opts.map((o, k) => `<button><kbd>${k + 1}</kbd><span>${o.t}</span></button>`).join('')}</div><div aria-live="polite" id="fb"></div></div>`;
      const bs = [...main.querySelectorAll('.opts button')];
      keys = e => { if (!e.target.matches('input') && bs[e.key - 1] && !bs[0].disabled) bs[e.key - 1].click(); };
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
      keys = null;
      const pc = Math.round(score / qs.length * 100);
      if (id) { S.best[id] = Math.max(S.best[id] || 0, pc); save(); }
      main.innerHTML = `<div class="practice"><div class="ring" style="--p:${pc}"><b>${pc}%</b></div><h1>${score} of ${qs.length} correct</h1><p class="lead">${pc >= 80 ? 'Solid. Come back in a few days to check it stays.' : 'Reread the sections below, then try again.'}</p>
        ${wrong.length ? `<h2>To review</h2><ul class="hits">${wrong.map(q => `<li>${q.q}<br><b>${q.o[0]}</b><br><a href="#lesson-${q.l.id}">${q.l.title}</a></li>`).join('')}</ul>` : ''}
        <div class="row"><button class="primary" id="again">Try again</button>${wrong.length ? '<button id="redo">Only the missed ones</button>' : ''}<a class="btn" href="#home">Overview</a></div></div>`;
      $('#again').onclick = () => runQuiz(shuffle(qs), title, id);
      if ($('#redo')) $('#redo').onclick = () => runQuiz(shuffle(wrong), 'Missed questions');
      main.focus(); scrollTo(0, 0);
    };
    step();
  }

  /* ---------- Flashcards ---------- */
  function cards(id, all) {
    const l = id && byId(id); let deck = shuffle(all ? allCards(id) : due(id)).slice(0, all || l ? undefined : 20), done = 0;
    const total = deck.length, title = l ? l.title : SUB[id] ? `${SUB[id].name} flashcards` : isOwn(id) ? esc(id.slice(4)) || 'My own cards' : 'Today\'s flashcards';
    const step = () => {
      nav(id ? null : 'cards');
      if (!deck.length) {
        keys = null;
        const left = due(id).length, mine = isOwn(id) && inTopic({ s: id.slice(4) }, BACT);
        main.innerHTML = `<div class="practice"><h1>${total ? 'Session finished' : 'Nothing due'}</h1><p class="lead">${total ? `You reviewed ${total} cards. ` : ''}${left ? `${left} more are due.` : 'The next cards will appear when they are due.'}</p>
          <div class="row">${left ? '<button class="primary" id="more">Keep going</button>' : ''}<button id="all">Review all cards anyway</button><a class="btn" href="#${mine ? BACT.toLowerCase() : isOwn(id) ? 'own' : 'home'}">${mine ? BACT : isOwn(id) ? 'My own cards' : 'Overview'}</a></div></div>`;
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
        if (e.target.matches('input, textarea, select')) return;
        const open = !$('#rate').hidden;
        if (e.code === 'Space' && !open) { e.preventDefault(); show(); } else if (open && e.key === '1') rate(false); else if (open && e.key === '2') rate(true);
      };
    };
    step();
  }
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || $('#zoom').open) return;
    if (e.key === '/' && !e.target.matches('input, textarea, select')) { e.preventDefault(); $('#search').focus(); } else if (keys) keys(e);
  });

  /* ---------- My own cards ---------- */
  // One card per line. A tab (copied table), "::", "|" or ";" separates the question from the answer.
  function readLines(text) {
    const good = [], bad = [];
    for (const line of text.split(/\r?\n/)) {
      if (!line.trim()) continue;
      const sep = ['\t', '::', '|', ';'].find(s => line.includes(s)), i = sep ? line.indexOf(sep) : -1;
      const q = line.slice(0, i).trim(), a = i < 0 ? '' : line.slice(i + sep.length).trim();
      if (q && a) good.push({ q, a }); else bad.push(line);
    }
    return { good, bad };
  }
  let topic = '', filter = '', scope = ''; // scope: the category page being shown, or '' for all own cards
  function ownPage(say = '', undo) {
    const all = own.get().filter(c => !scope || inTopic(c, scope)), here = scope ? `own/${scope}` : 'own', topics = [...new Set(all.map(c => c.s))].sort((a, b) => a.localeCompare(b)), n = due(here).length;
    if (!topics.includes(filter)) filter = '';
    const many = k => `${k} card${k === 1 ? '' : 's'}`, shown = all.filter(c => !filter || c.s === filter).reverse();
    main.innerHTML = `<div class="own"><h1>${scope || 'My own cards'}</h1><p class="lead">${scope ? 'This category has no ready-made lessons. Build it from your lecture slides: add your own questions and review them here.' : 'Add questions from any course. They come back for review just before you forget them.'}</p>
      ${all.length ? `<div class="row"><a class="btn primary" href="${scope ? ownLink(scope) : '#cards-own'}">Review my cards (${n} due)</a></div>` : ''}
      <p id="say" role="status">${say}</p>${undo ? '<button id="undo">Undo</button>' : ''}
      <section class="panel"><h2>Add cards</h2>
        <label>${scope ? 'Chapter (optional)' : 'Subject or topic'}<input id="topic" list="topics" maxlength="60" autocomplete="off" value="${esc(topic)}"></label><datalist id="topics">${topics.map(t => scope ? t.slice(scope.length + 2) : t).filter(Boolean).map(t => `<option value="${esc(t)}">`).join('')}</datalist>
        <form id="one"><label>Question<textarea id="q" rows="2"></textarea></label><label>Answer<textarea id="a" rows="3"></textarea></label><button class="primary">Add card</button></form>
        <details id="paste"><summary>Paste many cards at once</summary>
          <p>Put one card on each line: the question, then <b>::</b>, then the answer. You can also copy a two-column table from Word or Excel.</p>
          <label>Cards<textarea id="bulk" rows="8" placeholder="Normal resting heart rate :: 60 to 100 per minute"></textarea></label><p class="note" id="preview" role="status"></p><button class="primary" id="addbulk" disabled>Add cards</button></details></section>
      ${all.length ? `<section><h2>Your cards</h2>${topics.length > 1 ? `<label class="pick">Show<select id="filter"><option value="">All topics (${all.length})</option>${topics.map(t => `<option value="${esc(t)}" ${t === filter ? 'selected' : ''}>${esc(t)} (${all.filter(c => c.s === t).length})</option>`).join('')}</select></label>` : ''}
        ${filter ? `<p><a href="${ownLink(filter)}">Review only ${esc(filter)} (${due(`own/${filter}`).length} due)</a></p>` : ''}
        <ul class="mine">${shown.map(c => `<li data-id="${esc(c.id)}"><div><b>${esc(c.q)}</b><p>${esc(c.a)}</p><span class="note">${esc(c.s)}</span></div><div class="row"><button data-edit>Edit</button><button data-del>Delete</button></div></li>`).join('')}</ul></section>` : '<p class="note">You have no cards yet.</p>'}
      <section class="panel"><h2>Backup and other devices</h2><p>Your cards are saved only in this browser. They are not published on the website, and clearing your browser data deletes them. Save a backup file, then open it on your phone or another computer.</p>
        <div class="row"><button id="export" ${own.get().length ? '' : 'disabled'}>Save backup file</button><label class="btn">Open backup file<input id="import" type="file" accept=".json,application/json"></label></div></section></div>`;
    const commit = (v, text, back) => { const ok = own.put(v); ownPage(ok ? text : 'This browser could not save the change. Its storage may be full or blocked.', ok && back); nav(scope ? scope.toLowerCase() : 'own'); return ok; };
    const named = () => scope ? scope + (topic.trim() ? `: ${topic.trim()}` : '') : topic.trim() || 'My cards';
    $('#topic').oninput = e => { topic = e.target.value; };
    $('#one').onsubmit = e => {
      e.preventDefault(); const q = $('#q').value.trim(), a = $('#a').value.trim();
      if (!q || !a) { $('#say').textContent = 'Write both a question and an answer.'; (q ? $('#a') : $('#q')).focus(); return; }
      if (commit([...own.get(), { id: newId(), s: named(), q, a }], `Card added to ${esc(named())}.`)) $('#q').focus(); else { $('#q').value = q; $('#a').value = a; }
    };
    $('#bulk').oninput = () => {
      const { good, bad } = readLines($('#bulk').value);
      $('#preview').textContent = good.length || bad.length ? `${many(good.length)} ready.${bad.length ? ` ${bad.length} line${bad.length === 1 ? ' has' : 's have'} no answer, for example: ${bad[0].slice(0, 60)}` : ''}` : '';
      $('#addbulk').disabled = !good.length; $('#addbulk').textContent = good.length ? `Add ${many(good.length)}` : 'Add cards';
    };
    $('#addbulk').onclick = () => {
      const text = $('#bulk').value, { good, bad } = readLines(text);
      const ok = commit([...own.get(), ...good.map(c => ({ id: newId(), s: named(), ...c }))], `${many(good.length)} added to ${esc(named())}.${bad.length ? ' The lines without an answer are still in the box.' : ''}`);
      if (!ok || bad.length) { $('#paste').open = true; $('#bulk').value = ok ? bad.join('\n') : text; $('#bulk').oninput(); }
    };
    if ($('#filter')) $('#filter').onchange = e => { filter = e.target.value; ownPage(); $('#filter').focus(); };
    if (undo) $('#undo').onclick = () => { const v = own.get(); v.splice(undo.i, 0, undo.c); commit(v, 'Card restored.'); };
    main.querySelectorAll('.mine li').forEach(li => {
      const id = li.dataset.id;
      li.querySelector('[data-del]').onclick = () => { const v = own.get(), i = v.findIndex(c => c.id === id); if (i < 0) return ownPage(); const [c] = v.splice(i, 1); if (commit(v, 'Card deleted.', { i, c })) $('#undo').focus(); };
      li.querySelector('[data-edit]').onclick = () => {
        const c = own.get().find(c => c.id === id); if (!c) return ownPage();
        li.innerHTML = `<form><label>Topic<input maxlength="60" value="${esc(c.s)}"></label><label>Question<textarea rows="2">${esc(c.q)}</textarea></label><label>Answer<textarea rows="3">${esc(c.a)}</textarea></label><div class="row"><button class="primary">Save</button><button type="button">Cancel</button></div></form>`;
        const [q, a] = li.querySelectorAll('textarea'), s = li.querySelector('input'); q.focus();
        li.querySelector('[type=button]').onclick = () => ownPage();
        li.querySelector('form').onsubmit = e => {
          e.preventDefault(); if (!q.value.trim() || !a.value.trim()) return (q.value.trim() ? a : q).focus();
          commit(own.get().map(x => x.id === id ? { ...x, s: s.value.trim() || 'My cards', q: q.value.trim(), a: a.value.trim() } : x), 'Card saved.');
        };
      };
    });
    $('#export').onclick = () => {
      const u = URL.createObjectURL(new Blob([JSON.stringify({ type: 'medicine-y2-cards', cards: own.get() }, null, 1)], { type: 'application/json' }));
      Object.assign(document.createElement('a'), { href: u, download: 'my-cards.json' }).click(); setTimeout(() => URL.revokeObjectURL(u), 5000);
    };
    $('#import').onchange = async e => {
      try {
        const d = JSON.parse(await e.target.files[0].text()), text = v => typeof v === 'string' && v.trim();
        if (d.type !== 'medicine-y2-cards' || !Array.isArray(d.cards)) throw 0;
        const v = own.get(), have = new Set(v.map(c => c.id)), add = d.cards.filter(c => c && text(c.id) && text(c.q) && text(c.a) && !have.has(c.id) && have.add(c.id)).map(c => ({ id: c.id, s: text(c.s) || 'My cards', q: c.q, a: c.a }));
        commit([...v, ...add], add.length ? `${many(add.length)} added from the backup.` : 'Every card in this backup is already here.');
      } catch { $('#say').textContent = 'This is not a backup file from this page.'; scrollTo(0, 0); }
    };
  }

  /* ---------- Lecturer list and search ---------- */
  function checks() {
    main.innerHTML = `<div class="prose"><h1>Ask your lecturer</h1><p class="lead">Points where the course material differs from standard textbooks. Bring this list to class and confirm which version the exam expects.</p>${L.filter(l => l.checks.length).map(l => `<section class="group" data-system="${l.system}"><h2>${l.title}</h2>${l.checks.map(checkBox(l)).join('')}</section>`).join('')}</div>`;
  }
  const strip_ = h => h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ');
  const index = L.flatMap(l => [...l.sections.map((s, i) => ({ l, i, h: s.h, t: strip_(s.html) })), ...l.cards.map(c => ({ l, h: c[0], t: c[1] }))]);
  function search(v) {
    const words = v.toLowerCase().split(/\s+/).filter(Boolean);
    const mine = own.get().map(c => ({ l: { system: '', title: esc(c.s) }, h: esc(c.q), t: c.a, own: 1 }));
    const hits = [...index, ...mine].filter(x => words.every(w => (x.h + ' ' + x.t).toLowerCase().includes(w))).sort((x, y) => (y.l.subject === subject) - (x.l.subject === subject)).slice(0, 60);
    main.innerHTML = `<div class="prose"><h1>Results for “${esc(v)}”</h1><p class="lead">${hits.length ? `${hits.length} found` : 'Nothing found. Try a shorter word, such as “calcium” or “kidney”.'}</p><ul class="hits">${hits.map(x => {
      const p = Math.max(0, x.t.toLowerCase().indexOf(words[0]) - 60);
      return `<li data-system="${x.l.system}"><a href="#${x.own ? 'own' : `lesson-${x.l.id}${x.i != null ? `-s${x.i}` : ''}`}">${x.h}</a><br><span class="note">${x.own ? 'My own cards' : SUB[x.l.subject].name}: ${x.l.title}</span><br>${p ? '…' : ''}${esc(x.t.slice(p, p + 190))}${x.t.length > p + 190 ? '…' : ''}</li>`;
    }).join('')}</ul></div>`;
  }
  $('#search').oninput = e => { const v = e.target.value.trim(); keys = null; onscroll = null; if (v.length > 1) { main.removeAttribute('data-system'); search(v); } else if (!v) route(); };

  /* ---------- Router ---------- */
  function route() {
    keys = null; onscroll = null; $('#readbar').style.width = 0;
    const [p, raw, at] = location.hash.replace(/^#(home$)?/, '').split('-'); let id = raw; try { id = raw && decodeURIComponent(raw); } catch { }
    const l = byId(id);
    main.removeAttribute('data-system'); if (l) main.dataset.system = l.system;
    subject = l ? l.subject : SUB[id] ? id : SUB[p] ? p : null;
    nav(p === 'lesson' ? `lesson-${id}` : p === 'atlas' ? p : id ? null : p || ''); scrollTo(0, 0);
    document.title = `${p === 'atlas' ? 'Pictures' : p === 'bacteriology' ? BACT : p === 'own' || isOwn(id) ? 'My own cards' : l ? l.title : SUB[id] || SUB[p] ? SUB[id || p].name : 'Medicine, year 2'}`;
    if (p === 'lesson' && l) lesson(l, at); else if (p === 'quiz') quiz((l || SUB[id]) && id); else if (p === 'cards') cards((l || SUB[id] || isOwn(id)) && id); else if (p === 'checks') checks(); else if (p === 'own' || p === 'bacteriology') { const s = p === 'own' ? '' : BACT; if (s !== scope) topic = filter = ''; scope = s; ownPage(); } else if (p === 'atlas') atlas(id); else if (SUB[p]) subjectPage(p); else home();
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
