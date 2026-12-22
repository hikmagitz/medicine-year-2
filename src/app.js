import { DRAWINGS, FIGS, LESSONS, SUBJECTS, WIDGETS } from './content/index.js';
import { NOTES } from './notes.js';
import { SYNC } from './sync.js';

(() => {
  const L = LESSONS, $ = s => document.querySelector(s), main = $('#main'), DAY = 864e5;
  const byId = id => L.find(l => l.id === id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const SUB = SUBJECTS;
  // Years and semesters, newest first; each lists its subjects in menu and home page order.
  const TERMS = { y2s1: 'Year 2 · Semester 1', y1s2: 'Year 1 · Semester 2', y1s1: 'Year 1 · Semester 1' };
  const ORDER = {
    y2s1: ['anatomy', 'bacteriology', 'behaviour', 'deontology', 'health', 'histology', 'microbio', 'phc', 'physiology', 'sleepcourse'],
    y1s2: ['anat2', 'biochem2', 'biophys', 'firstaid', 'history', 'medcomm', 'physio1'],
    y1s1: ['anat1', 'biochem1', 'cellbio', 'genetics', 'stats']
  };
  for (const t in ORDER) ORDER[t] = ORDER[t].filter(s => SUB[s]); // a subject appears once its lessons are added
  const names = Object.values(ORDER).flat();
  const termOf = s => SUB[s] ? SUB[s].term : TERMS[s] ? s : null;
  const tag = s => TERMS[termOf(s)].replace('Year ', 'Y').replace(' · Semester ', ' S');
  for (const n of names) SUB[n].full = `${SUB[n].name} (${tag(n)})`; // the name with its year, where subjects of several years are mixed
  for (const n of names) SUB[n].list = Object.keys(SUB[n].groups).flatMap(g => L.filter(l => l.system === g).map(l => Object.assign(l, { subject: n })));
  const of = s => SUB[s].list;

  // Drawings: connect each one to the lesson that shows it.
  const DR = DRAWINGS;
  for (const [id, d] of Object.entries(DR)) if (d.at) { const [l, i] = d.at.split('-'), s = byId(l).sections[i]; s.draw = [...(s.draw || []), id]; }
  for (const l of L) l.sections.forEach((s, i) => (s.draw || []).forEach(id => { if (!DR[id].l) Object.assign(DR[id], { l, i }); })); // the first lesson that shows it explains it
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

  let term = 'y2s1'; try { term = TERMS[localStorage.getItem(KEY + '-term')] ? localStorage.getItem(KEY + '-term') : term; } catch { }
  const setTerm = t => { if (!TERMS[t] || t === term) return; term = t; try { localStorage.setItem(KEY + '-term', t); } catch { } };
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
  const inTopic = (c, t) => c.s === t || c.s.startsWith(`${t}: `); // "Histology" also covers "Histology: Chapter 1"
  const ownCards = id => own.get().filter(c => !id || id === 'own' || inTopic(c, id.slice(4))).map(c => ({ key: `own:${c.id}`, l: { title: esc(c.s), system: '' }, q: esc(c.q), a: esc(c.a) }));

  // Flashcards move up a box when known; each box waits longer.
  const WAIT = [0, 1, 3, 7, 14, 30];
  const within = id => L.filter(l => !id || l.id === id || l.subject === id || SUB[l.subject].term === id);
  const allCards = id => isOwn(id) ? ownCards(id) : [...within(id).flatMap(l => l.cards.map((c, i) => ({ key: `${l.id}:${i}`, l, q: c[0], a: c[1] }))), ...(!id || id === 'y2s1' ? ownCards() : [])];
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
  let here = '', subject = null, notes = []; // notes: the reader's own PDFs, see notes.js
  const notesOf = s => notes.filter(x => x.subject === s); // the PDFs added to one subject
  function nav(cur) {
    here = cur;
    const a = (h, t) => `<a href="#${h || 'home'}" ${cur === h ? 'aria-current="page"' : ''}>${t}</a>`;
    const top = (h, t, n) => `<a href="#${h || 'home'}" ${cur === h ? 'aria-current="page"' : ''}>${t}${n ? ` <b class="count">${n}</b>` : ''}</a>`, n = due().length;
    $('#nav').innerHTML = top('', 'Home') + Object.entries(TERMS).map(([k, name]) => `<details class="term" ${k === term ? 'open' : ''}><summary>${name}</summary>${ORDER[k].map(n => `<details ${n === subject ? 'open' : ''}><summary>${SUB[n].name}</summary>${a(n, `${SUB[n].name} overview`)}${notesOf(n).map(x => a(`notes-${x.id}`, esc(x.name))).join('')}${Object.entries(SUB[n].groups).map(([s, t]) => { const ls = of(n).filter(l => l.system === s), links = ls.map(l => `<a href="#lesson-${l.id}" ${cur === `lesson-${l.id}` ? 'aria-current="page"' : ''}><i class="dot ${state(l)}"></i>${l.title}</a>`).join(''); return ls.length > 12 ? `<div data-system="${s}"><details class="sub" ${ls.some(l => cur === `lesson-${l.id}`) ? 'open' : ''}><summary>${t} (${ls.length})</summary>${links}</details></div>` : `<div data-system="${s}"><h2>${t}</h2>${links}</div>`; }).join('')}</details>`).join('')}</details>`).join('') + `<div class="tools">` +
      top('cards', 'Flashcards', n) + top('words', 'Key words') + top('own', 'My own cards') + top('notes', 'My notes') + notes.filter(x => !SUB[x.subject]).map(x => a(`notes-${x.id}`, esc(x.name))).join('') + top('quiz', 'Mixed quiz') + top('atlas', 'Pictures') + top('checks', 'Ask your lecturer') + '</div>';
    document.querySelectorAll('#tabs a').forEach(x => x.toggleAttribute('aria-current', x.hash === (cur === '' ? '#home' : `#${cur}`)));
    const on = $('#nav').querySelector('[aria-current]'); if (on) $('#nav').scrollTop += on.getBoundingClientRect().top - $('#nav').getBoundingClientRect().top - innerHeight / 3;
    $('#tabs .count').textContent = n > 99 ? '99+' : n || '';
  }
  const closeMenu = () => { $('#nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false'); };
  $('#menu').onclick = $('#tabs button').onclick = () => { const open = $('#nav').classList.toggle('open'); $('#menu').setAttribute('aria-expanded', open); if (open) scrollTo(0, 0); };
  $('#nav').onclick = e => { if (e.target.closest('a')) closeMenu(); };

  /* ---------- Overview ---------- */
  const count = s => `${of(s).filter(mastered).length} of ${of(s).length}`;
  const bar = s => { const ls = of(s), pct = k => ls.filter(l => state(l) === k).length / ls.length * 100; return `<div class="bar" role="img" aria-label="${count(s)} lessons mastered"><i style="width:${pct('done')}%"></i><i style="width:${pct('part')}%"></i></div>`; };
  const chip = l => `<span class="chip ${state(l)}">${mastered(l) ? 'Mastered' : S.read[l.id] ? 'Read' : 'Not read'}</span>${l.id in S.best ? `<span class="chip">Quiz ${S.best[l.id]}%</span>` : ''}${l.new && state(l) === 'new' ? '<span class="chip fresh">New</span>' : ''}`;
  const thumb = l => { const d = l.sections.flatMap(s => s.draw || [])[0], f = l.sections.flatMap(s => s.figs || [])[0], g = f && FIGS[f.f]; return `<span class="thumb" aria-hidden="true">${d ? DR[d].svg : g ? `<img loading="lazy" src="${g.src}" alt="">` : ''}</span>`; };
  function subjectPage(s) {
    if (SUB[s].notes) { notesPage('', s); return; }
    const ls = of(s), n = due(s).length, l0 = last.get(), open = (l0 && l0.subject === s ? l0 : ls[0]).system;
    main.innerHTML = `<p class="crumb">${TERMS[SUB[s].term]}</p><h1>${SUB[s].name}</h1><p class="lead">${SUB[s].about}</p>
      <div class="row"><a class="btn primary" href="#cards-${s}">Review flashcards (${n} due)</a><a class="btn" href="#quiz-${s}">${SUB[s].name} quiz</a><a class="btn" href="#sheet-${s}">Revision sheet</a><a class="btn" href="#words-${s}">Key words</a></div>
      ${bar(s)}<p class="note">${count(s)} lessons mastered. A lesson is mastered when you have marked it read and scored at least 80% on its quiz.</p>` +
      (ls.some(l => l.topic) ? '<label><span class="sr">Find a topic</span><input class="find" type="search" placeholder="Find a topic, e.g. femoral" autocomplete="off"></label>' : '') +
      Object.entries(SUB[s].groups).map(([g, t]) => { const own = ls.filter(l => l.system === g); return own[0]?.topic ? `<details class="topicgroup" data-system="${g}" ${g === open ? 'open' : ''}><summary><i></i><h2>${t}</h2><span class="note">${own.filter(mastered).length} of ${own.length} mastered</span></summary><ol class="topics">${own.map(l => `<li><a href="#lesson-${l.id}"><i class="dot ${state(l)}"></i>${l.title}</a></li>`).join('')}</ol></details>` : `<section class="group" data-system="${g}"><h2>${t}</h2><ul class="tiles">${ls.map((l, i) => l.system !== g ? '' :
        `<li><a href="#lesson-${l.id}">${thumb(l)}<b>${i + 1}. ${l.title}</b><span>${l.goal}</span></a><p>${chip(l)}</p></li>`).join('')}</ul></section>`; }).join('');
    const find = main.querySelector('.find'), lists = [...main.querySelectorAll('.topicgroup')];
    if (find) find.oninput = () => {
      const v = find.value.trim().toLowerCase();
      lists.forEach(d => { let n = 0; d.querySelectorAll('li').forEach(li => { li.hidden = v && !li.textContent.toLowerCase().includes(v); if (!li.hidden) n++; }); d.hidden = !n; d.open = v ? true : d.dataset.system === open; });
    };
  }
  function home() {
    const l = last.get() || of(ORDER[term].find(s => SUB[s]))[0], d = due(term).length, miss = allQ(term).filter(q => S.missed[q.key]).length, next = of(l.subject)[of(l.subject).indexOf(l) + 1];
    const go = mastered(l) && next ? next : l;
    main.innerHTML = `<h1>${last.get() ? 'Welcome back' : 'Your lectures, ready to revise'}</h1>
      <div class="pick terms" role="group" aria-label="Year and semester">${Object.entries(TERMS).map(([k, n]) => `<button data-term="${k}" ${k === term ? 'aria-pressed="true"' : 'aria-pressed="false"'}>${n}</button>`).join('')}</div>
      <div class="today"><a class="go" data-system="${go.system}" href="#lesson-${go.id}"><span>${last.get() ? go === l ? 'Continue reading' : 'Next lesson' : 'Start here'}</span><b>${go.title}</b><em>${SUB[go.subject].full}</em></a>
        <a href="#cards-${term}"><span>Flashcards</span><b>${d} due</b><em>${d ? 'About 20 cards per session' : 'Nothing to review now'}</em></a>
        <a href="#quiz-${term}"><span>Quiz</span><b>${miss ? `${miss} missed` : 'Mixed quiz'}</b><em>${miss ? 'Retry the ones you missed' : `Questions from ${TERMS[term]}`}</em></a></div>` +
      `<h2>Subjects</h2><div class="subjects">${ORDER[term].map(s => SUB[s].notes ? `<section class="subject"><h2><a href="#${s}">${SUB[s].name}</a></h2><p class="note">Your own notes, kept on this device.</p><div class="links">${notesOf(s).map(x => `<a href="#notes-${x.id}">${esc(x.name)}</a>`).join('')}<a href="#${s}">${notesOf(s).length ? 'Add or remove notes' : 'Add my notes'}</a></div></section>` : `<section class="subject"><h2><a href="#${s}">${SUB[s].name}</a></h2>${bar(s)}<p class="note">${count(s)} lessons mastered</p><div class="links"><a href="#cards-${s}">Cards</a><a href="#quiz-${s}">Quiz</a><a href="#sheet-${s}">Revision sheet</a></div></section>`).join('')}</div>` +
      `<section class="group"><h2>Pictures</h2><p class="note">Labelled drawings. Open one and hide its labels to test yourself.</p><div class="strip">${drawIds.filter(d => SUB[DR[d].l.subject].term === term).filter((_, i, a) => i % Math.ceil(a.length / 8) === 0).map(tile).join('')}</div><p><a href="#atlas">See all ${drawIds.length} drawings</a></p></section>
      <section class="group"><h2>My own cards</h2><p class="note">Write or paste questions from any course. They are reviewed together with the other flashcards.</p><a class="btn" href="#own">Open my cards</a></section>
      <section class="group"><h2>My notes</h2><p class="note">Read your own PDF notes here. They stay on this device.</p><div class="row">${notes.map(x => `<a class="btn" href="#notes-${x.id}">${esc(x.name)}</a>`).join('')}<a class="btn" href="#notes">${notes.length ? 'Add or remove notes' : 'Add my notes'}</a></div></section>
      <div class="row" style="margin-top:40px"><button id="reset" class="quiet">Reset all progress</button></div><p class="note" id="sync"></p>`;
    syncNote();
    main.querySelectorAll('[data-term]').forEach(b => b.onclick = () => { setTerm(b.dataset.term); nav(here); home(); });
    $('#reset').onclick = () => { 
      const b = $('#reset');
      if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Tap again to erase everything'; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = 'Reset all progress'; } }, 5000); return; }
      S = { ...SYNC.blank(), reset: Date.now(), theme: S.theme }; save(); route();
    };
  }

  /* ---------- Lesson ---------- */
  const figure = f => {
    const n = FIGS[f.f] || {};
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
    const ls = of(l.subject), k = ls.indexOf(l), prev = ls[k - 1], next = ls[k + 1], heads = [...l.sections.map((s, i) => [`s${i}`, s.h]), ...(l.numbers.length ? [['num', l.numHead || 'Numbers to know']] : []), ...(l.checks.length ? [['ask', 'Ask your lecturer']] : [])];
    main.innerHTML = `<div class="reader"><article class="lesson"><p class="crumb"><i></i>${TERMS[SUB[l.subject].term]} / <a href="#${l.subject}">${SUB[l.subject].name}</a> / ${SUB[l.subject].groups[l.system]}</p><h1>${l.title}</h1>${/^Exam topic/.test(l.goal) ? '' : `<p class="lead">${l.goal}</p>`}
      <div class="row"><a class="btn primary" href="#quiz-${l.id}">Take the quiz</a><a class="btn" href="#cards-${l.id}">Flashcards</a></div>
      ${l.topic ? '' : `<p class="note">${SUB[l.subject].source}: ${esc(l.deck)}</p>`}
      ${l.sections.map((s, i) => `<section id="s${i}"><h2>${s.h}</h2><div class="prose">${s.html.replace(/<table>/g, '<div class="tw"><table>').replace(/<\/table>/g, '</table></div>')}</div> ${(s.draw || []).map(drawing).join('')}${s.widget ? `<div class="widget" data-widget="${s.widget}"></div>` : ''}${s.figs ? `<div class="figs">${s.figs.map(figure).join('')}</div>` : ''}</section>`).join('')}
      ${l.rel && byId(l.rel) ? `<p class="related">Labelled drawings and more detail: <a href="#lesson-${l.rel}">${byId(l.rel).title}</a></p>` : ''}${l.numbers.length ? `<section id="num"><h2>${l.numHead || 'Numbers to know'}</h2><dl class="numbers">${l.numbers.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>` : ''}
      ${l.checks.length ? `<section class="prose" id="ask"><h2>Ask your lecturer</h2><p>These points differ from standard textbooks. Find out which version the exam expects.</p>${l.checks.map(checkBox(l)).join('')}</section>` : ''}
      <div class="row" style="margin-top:40px"><button id="read"></button><a class="btn primary" href="#quiz-${l.id}">Take the quiz</a></div>
      <div class="pager">${prev ? `<a data-system="${prev.system}" href="#lesson-${prev.id}"><span>Previous</span>${prev.title}</a>` : '<i></i>'}${next ? `<a class="nx" data-system="${next.system}" href="#lesson-${next.id}"><span>Next</span>${next.title}</a>` : ''}</div></article>
      <aside class="toc" aria-label="In this lesson"><h2>In this lesson</h2>${heads.map(([id, h]) => `<a href="#lesson-${l.id}-${id}" data-to="${id}">${h}</a>`).join('')}</aside></div>`;
    wireDrawings(main); wireShots(); follow();
    main.querySelectorAll('[data-widget]').forEach(w => WIDGETS[w.dataset.widget](w));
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
      main.innerHTML = `<p class="crumb"><a href="#atlas">Pictures</a> / ${SUB[d.l.subject].full}</p><h1>${d.t}</h1>${drawing(id)}<p>Explained in <a href="#lesson-${d.l.id}-s${d.i}">${d.l.title}</a>.</p>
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
    const l = id && byId(id), s = SUB[id], missed = allQ(id).filter(q => S.missed[q.key]), title = s ? `${s.full} quiz` : TERMS[id] ? `Mixed quiz: ${TERMS[id]}` : 'Mixed quiz';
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
    const total = deck.length, title = l ? l.title : SUB[id] ? `${SUB[id].full} flashcards` : TERMS[id] ? `Flashcards: ${TERMS[id]}` : isOwn(id) ? esc(id.slice(4)) || 'My own cards' : 'Today\'s flashcards';
    const step = () => {
      nav(id ? null : 'cards');
      if (!deck.length) {
        keys = null;
        const left = due(id).length;
        main.innerHTML = `<div class="practice"><h1>${total ? 'Session finished' : 'Nothing due'}</h1><p class="lead">${total ? `You reviewed ${total} cards. ` : ''}${left ? `${left} more are due.` : 'The next cards will appear when they are due.'}</p>
          <div class="row">${left ? '<button class="primary" id="more">Keep going</button>' : ''}<button id="all">Review all cards anyway</button><a class="btn" href="#${isOwn(id) ? 'own' : 'home'}">${isOwn(id) ? 'My own cards' : 'Overview'}</a></div></div>`;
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
  let topic = '', filter = '';
  function ownPage(say = '', undo) {
    const all = own.get(), topics = [...new Set(all.map(c => c.s))].sort((a, b) => a.localeCompare(b)), n = due('own').length;
    if (!topics.includes(filter)) filter = '';
    const many = k => `${k} card${k === 1 ? '' : 's'}`, shown = all.filter(c => !filter || c.s === filter).reverse();
    main.innerHTML = `<div class="own"><h1>My own cards</h1><p class="lead">Add questions from any course. They come back for review just before you forget them.</p>
      ${all.length ? `<div class="row"><a class="btn primary" href="#cards-own">Review my cards (${n} due)</a></div>` : ''}
      <p id="say" role="status">${say}</p>${undo ? '<button id="undo">Undo</button>' : ''}
      <section class="panel"><h2>Add cards</h2>
        <label>Subject or topic<input id="topic" list="topics" maxlength="60" autocomplete="off" value="${esc(topic)}"></label><datalist id="topics">${topics.map(t => `<option value="${esc(t)}">`).join('')}</datalist>
        <form id="one"><label>Question<textarea id="q" rows="2"></textarea></label><label>Answer<textarea id="a" rows="3"></textarea></label><button class="primary">Add card</button></form>
        <details id="paste"><summary>Paste many cards at once</summary>
          <p>Put one card on each line: the question, then <b>::</b>, then the answer. You can also copy a two-column table from Word or Excel.</p>
          <label>Cards<textarea id="bulk" rows="8" placeholder="Normal resting heart rate :: 60 to 100 per minute"></textarea></label><p class="note" id="preview" role="status"></p><button class="primary" id="addbulk" disabled>Add cards</button></details></section>
      ${all.length ? `<section><h2>Your cards</h2>${topics.length > 1 ? `<label class="pick">Show<select id="filter"><option value="">All topics (${all.length})</option>${topics.map(t => `<option value="${esc(t)}" ${t === filter ? 'selected' : ''}>${esc(t)} (${all.filter(c => c.s === t).length})</option>`).join('')}</select></label>` : ''}
        ${filter ? `<p><a href="${ownLink(filter)}">Review only ${esc(filter)} (${due(`own/${filter}`).length} due)</a></p>` : ''}
        <ul class="mine">${shown.map(c => `<li data-id="${esc(c.id)}"><div><b>${esc(c.q)}</b><p>${esc(c.a)}</p><span class="note">${esc(c.s)}</span></div><div class="row"><button data-edit>Edit</button><button data-del>Delete</button></div></li>`).join('')}</ul></section>` : '<p class="note">You have no cards yet.</p>'}
      <section class="panel"><h2>Backup and other devices</h2><p>Your cards are saved only in this browser. They are not published on the website, and clearing your browser data deletes them. Save a backup file, then open it on your phone or another computer.</p>
        <div class="row"><button id="export" ${own.get().length ? '' : 'disabled'}>Save backup file</button><label class="btn">Open backup file<input id="import" type="file" accept=".json,application/json"></label></div></section></div>`;
    const commit = (v, text, back) => { const ok = own.put(v); ownPage(ok ? text : 'This browser could not save the change. Its storage may be full or blocked.', ok && back); nav('own'); return ok; };
    const named = () => topic.trim() || 'My cards';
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
  /* ---------- Search, key words and revision sheets ---------- */
  const strip_ = h => h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); // "Pöldinger" is found by "poldinger"
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const stem = w => w.length > 4 ? w.replace(/(ies|es|s)$/, '') : w; // "arteries" also finds "artery"

  // Key words: every term in bold in a lesson, with the sentence around it.
  const WORDS = (() => {
    const m = new Map();
    for (const l of L) l.sections.forEach((s, i) => {
      const sentences = strip_(s.html).split(/(?<=[.!?;])\s+/);
      for (const [, raw] of s.html.matchAll(/<b>(.*?)<\/b>/g)) {
        const term = strip_(raw).replace(/[.,:;]+$/, ''), k = fold(term);
        if (term.length < 3 || term.length > 50 || !/[a-z]/i.test(term)) continue;
        if (!m.has(k)) m.set(k, { term, at: [] });
        const e = m.get(k);
        if (e.at.length < 6 && !e.at.some(x => x.l === l && x.i === i)) e.at.push({ l, i, ctx: sentences.find(x => fold(x).includes(k)) || '' });
      }
    });
    return [...m.values()].sort((a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base' }));
  })();
  const prep = x => ({ ...x, H: fold(x.h), T: fold(x.t), S: fold(x.l.title) });
  const index = [...L.flatMap(l => [{ k: 'Lesson', l, h: l.title, t: l.goal }, ...l.sections.map((s, i) => ({ k: 'Section', l, i, h: strip_(s.h), t: strip_(s.html) })), ...l.cards.map(c => ({ k: 'Flashcard', l, h: strip_(c[0]), t: strip_(c[1]) }))]),
    ...WORDS.map(x => ({ k: 'Key word', term: 1, l: x.at[0].l, i: x.at[0].i, h: x.term, t: x.at[0].ctx }))].map(prep);
  const href = x => x.own ? '#own' : `#lesson-${x.l.id}${x.i != null ? `-s${x.i}` : ''}`;

  let searchIn = '', glowWords = null;
  function search(v) {
    const words = [...new Set(fold(v).split(/[^\p{L}\p{N}]+/u).filter(w => w.length > 1).map(stem))];
    if (!words.length) return;
    const mine = own.get().map(c => prep({ k: 'My card', own: 1, l: { system: '', title: c.s }, h: c.q, t: c.a }));
    // Every word must appear somewhere; matches in titles and key words count most.
    const score = x => { let n = 0; for (const w of words) { const a = x.H.includes(w), b = x.T.includes(w), c = x.S.includes(w); if (!a && !b && !c) return 0; n += (a ? x.term ? 9 : x.k === 'Lesson' ? 8 : 5 : 0) + (b ? 1 : 0) + (c ? 2 : 0); } return n + (x.l.subject === subject ? 1 : 0); };
    const all = [...index, ...mine].map(x => [score(x), x]).filter(([n]) => n).sort((a, b) => b[0] - a[0]).map(([, x]) => x);
    const where = x => x.own ? 'own' : x.l.subject, per = {};
    for (const x of all) per[where(x)] = (per[where(x)] || 0) + 1;
    if (searchIn && !per[searchIn]) searchIn = '';
    const hits = all.filter(x => !searchIn || where(x) === searchIn).slice(0, 80);
    const rx = new RegExp(`(&[#a-z0-9]+;)|(${words.map(reEsc).sort((a, b) => b.length - a.length).join('|')})`, 'gi');
    const hl = s => esc(s).replace(rx, (m, ent, w) => ent || `<mark>${w}</mark>`);
    const chips = [['', 'All', all.length], ...names.filter(s => per[s]).map(s => [s, SUB[s].full, per[s]]), ...(per.own ? [['own', 'My own cards', per.own]] : [])];
    main.innerHTML = `<div class="prose search"><h1>Results for “${esc(v)}”</h1>
      ${all.length ? `<div class="pick filters" role="group" aria-label="Show results from">${chips.map(([k, t, n]) => `<button data-in="${k}" aria-pressed="${k === searchIn}">${t} <b>${n}</b></button>`).join('')}</div><p class="note">Press Enter to open the first result. Words are found in lessons, flashcards and key words.</p>`
        : `<p class="lead">Nothing found. Try a shorter word, such as “stress” or “kidney”, or browse the <a href="#words">key words</a>.</p>`}
      <ul class="hits">${hits.map(x => {
        const w = words.find(w => x.T.includes(w)), p = w ? Math.max(0, x.T.indexOf(w) - 70) : 0;
        return `<li data-system="${x.l.system}"><span class="kind">${x.k}</span> <a href="${href(x)}">${hl(x.h)}</a><br><span class="note">${x.own ? 'My own cards' : `${SUB[x.l.subject].full}: ${x.l.title}`}</span>${x.t ? `<br>${p ? '…' : ''}${hl(x.t.slice(p, p + 200))}${x.t.length > p + 200 ? '…' : ''}` : ''}</li>`;
      }).join('')}</ul></div>`;
    main.querySelector('.filters')?.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { searchIn = b.dataset.in; search(v); } });
    main.querySelector('.hits').addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; glowWords = words; if (a.hash === location.hash) { e.preventDefault(); $('#search').value = ''; route(); } });
  }
  // After a search, mark the searched words in the lesson that was opened.
  function glow() {
    const w = glowWords; glowWords = null;
    const box = main.querySelector('.lesson'); if (!w || !box) return;
    const rx = new RegExp(`(${w.map(reEsc).join('|')})`, 'gi'), nodes = [];
    const walk = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('svg, mark, .widget, .row, .pager') || !n.data.match(rx) ? 2 : 1 });
    while (walk.nextNode() && nodes.length < 300) nodes.push(walk.currentNode);
    for (const n of nodes) { const f = document.createDocumentFragment(); n.data.split(rx).forEach((p, i) => p && f.append(i % 2 ? Object.assign(document.createElement('mark'), { textContent: p }) : p)); n.replaceWith(f); }
  }
  $('#search').oninput = e => { const v = e.target.value.trim(); keys = null; onscroll = null; if (v.length > 1) { main.removeAttribute('data-system'); search(v); } else if (!v) route(); };
  $('#search').onkeydown = e => {
    if (e.key === 'Enter') { const a = main.querySelector('.hits a'); if (a) { e.preventDefault(); e.target.blur(); a.click(); } }
    else if (e.key === 'Escape') { e.target.value = ''; route(); }
  };

  function words(s) {
    const list = WORDS.filter(x => !s || x.at.some(a => a.l.subject === s));
    main.innerHTML = `<div class="prose words"><h1>Key words${s ? `: ${SUB[s].full}` : ''}</h1><p class="lead">Every term in bold in the lessons, from A to Z. Open one to read it in context and jump to its lesson.</p>
      <div class="pick filters" role="group" aria-label="Subject"><a class="btn" href="#words" ${s ? '' : 'aria-current="page"'}>All</a>${ORDER[term].filter(n => of(n).length).map(n => `<a class="btn" href="#words-${n}" ${n === s ? 'aria-current="page"' : ''}>${SUB[n].name}</a>`).join('')}</div>
      <label class="wf"><span class="sr">Filter key words</span><input type="search" placeholder="Filter ${list.length} key words" autocomplete="off"></label>
      <p class="az" aria-label="Jump to a letter"></p><div id="wl"></div></div>`;
    const draw = q => {
      const f = fold(q.trim()), by = {};
      for (const x of list) if (!f || fold(x.term).includes(f)) { const c = fold(x.term)[0].toUpperCase(); (by[/[A-Z]/.test(c) ? c : '#'] ||= []).push(x); }
      const where = x => [...new Set(x.at.map(a => SUB[a.l.subject].full))].join(', ');
      $('#wl').innerHTML = Object.keys(by).length ? Object.entries(by).map(([c, xs]) => `<section id="w-${c}"><h2>${c}</h2>${xs.map(x => `<details><summary>${esc(x.term)} <span class="note">${where(x)}</span></summary>${x.at.map(a => `<p>${esc(a.ctx)} <a href="#lesson-${a.l.id}-s${a.i}" data-w="${esc(fold(x.term))}">${a.l.title}</a></p>`).join('')}</details>`).join('')}</section>`).join('') : '<p>No key word matches.</p>';
      $('.az').innerHTML = Object.keys(by).map(c => `<button data-c="${c}">${c}</button>`).join('');
    };
    const input = main.querySelector('.wf input');
    input.oninput = () => draw(input.value);
    main.querySelector('.az').onclick = e => { const c = e.target.dataset.c; if (c) document.getElementById(`w-${c}`).scrollIntoView(); };
    $('#wl').onclick = e => { const a = e.target.closest('a[data-w]'); if (a) glowWords = [a.dataset.w]; };
    draw('');
  }

  function sheet(s) {
    const keyPoints = l => l.sections.flatMap(x => [...x.html.matchAll(/<(p|div) class="key">([\s\S]*?)<\/\1>/g)].map(m => m[2]));
    main.innerHTML = `<div class="prose sheet"><p class="crumb">${TERMS[SUB[s].term]} / <a href="#${s}">${SUB[s].name}</a></p><h1>Revision sheet: ${SUB[s].full}</h1>
      <p class="lead">The key points, numbers and questions of every lesson on one page. Hide the answers to test yourself, then tap an answer to see it.</p>
      <div class="row"><button id="hide" aria-pressed="false">Hide answers</button><button id="print">Print</button><a class="btn" href="#cards-${s}">Flashcards</a></div>` +
      of(s).map(l => `<section class="group" data-system="${l.system}"><h2><a href="#lesson-${l.id}">${l.title}</a></h2>
        ${keyPoints(l).map(k => `<div class="key">${k}</div>`).join('')}
        ${l.numbers.length ? `<dl class="numbers">${l.numbers.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}
        <dl class="qa">${l.cards.map(([q, a]) => `<dt>${q}</dt><dd tabindex="0">${a}</dd>`).join('')}</dl></section>`).join('') + '</div>';
    $('#print').onclick = () => print();
    $('#hide').onclick = e => { const on = main.classList.toggle('noanswers'); e.target.setAttribute('aria-pressed', on); e.target.textContent = on ? 'Show answers' : 'Hide answers'; main.querySelectorAll('.qa dd').forEach(d => d.classList.remove('show')); };
    main.querySelectorAll('.qa dd').forEach(d => d.onclick = d.onkeydown = e => { if (e.type === 'click' || e.key === 'Enter' || e.key === ' ') { e.preventDefault?.(); d.classList.toggle('show'); } });
  }

  /* ---------- My notes: the reader's own PDFs ---------- */
  const loadNotes = () => NOTES.list().then(v => { notes = v; }, () => { notes = []; });
  // s: a subject made of the reader's own notes ("notes": true in subjects.js). Without it, the page lists every PDF.
  function notesPage(say = '', s = '') {
    const mine = s ? notesOf(s) : notes, others = s ? notes.filter(x => !SUB[x.subject]) : [];
    main.innerHTML = `<div class="own">${s ? `<p class="crumb">${TERMS[SUB[s].term]}</p>` : ''}<h1>${s ? SUB[s].name : 'My notes'}</h1><p class="lead">${s ? SUB[s].about : 'Read your own PDF notes here, next to your lessons.'}</p><p id="say" role="status">${say}</p>
      ${mine.length ? `<ul class="mine">${mine.map(x => `<li data-id="${x.id}"><div><b><a href="#notes-${x.id}">${esc(x.name)}</a></b><p>${[x.pages && `${x.pages} pages`, x.marks.length && `${x.marks.length} lectures`].filter(Boolean).join(', ')}</p></div><div class="row"><button data-del>Remove</button></div></li>`).join('')}</ul>` : ''}
      ${others.length ? `<h2>Already in My notes</h2><ul class="mine">${others.map(x => `<li data-id="${x.id}"><div><b>${esc(x.name)}</b></div><div class="row"><button data-move>Move to ${SUB[s].name}</button></div></li>`).join('')}</ul>` : ''}
      ${s ? `<div class="row"><a class="btn" href="#own" id="mcard">Write a card</a>${ownCards(`own/${SUB[s].name}`).length ? `<a class="btn" href="${ownLink(SUB[s].name)}">Review my cards</a>` : ''}</div>` : ''}
      <form class="panel" id="addnote"><h2>Add notes</h2><label>${s ? 'Name' : 'Course name'}<input id="nname" maxlength="60" autocomplete="off" placeholder="${s ? 'All lectures' : 'My course'}"></label><label>PDF file<input id="nfile" type="file" accept=".pdf,application/pdf"></label><button class="primary">Add</button>
        <p class="note">The file is saved only in this browser. It is not uploaded and other visitors cannot see it. Clearing your browser data removes it from here, so keep the original. Add it once on each device.</p></form></div>`;
    $('#addnote').onsubmit = async e => {
      e.preventDefault(); const f = $('#nfile').files[0], b = e.target.querySelector('button');
      if (!f) { $('#say').textContent = 'Choose a PDF file first.'; $('#nfile').focus(); return; }
      b.disabled = true; $('#say').textContent = 'Adding your notes…';
      try { const x = await NOTES.add(f, $('#nname').value.trim() || f.name.replace(/\.pdf$/i, ''), s); await loadNotes(); location.hash = `notes-${x.id}`; }
      catch (err) { b.disabled = false; $('#say').textContent = err.message === 'not a PDF' ? 'This file is not a PDF. Save it as a PDF first.' : 'This browser could not save the file. Its storage may be full or blocked (private window).'; }
    };
    main.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
      const x = notes.find(n => n.id === b.closest('li').dataset.id);
      if (!confirm(`Remove "${x.name}" from this browser? Your original file is not changed.`)) return;
      await NOTES.remove(x.id); await loadNotes(); nav(s || 'notes'); notesPage(`${esc(x.name)} was removed.`, s);
    });
    main.querySelectorAll('[data-move]').forEach(b => b.onclick = async () => {
      const x = notes.find(n => n.id === b.closest('li').dataset.id);
      await NOTES.save({ ...x, subject: s }); await loadNotes(); nav(s); notesPage(`${esc(x.name)} is now in ${SUB[s].name}.`, s);
    });
    if (s) $('#mcard').onclick = () => { topic = SUB[s].name; };
  }
  let noteUrl = '';
  async function noteReader(id) {
    const x = notes.find(n => n.id === id), hash = location.hash; if (!x) { notesPage('These notes are not on this device. Add the PDF below.'); return; }
    main.innerHTML = '<p class="note">Opening your notes…</p>';
    const blob = await NOTES.file(id).catch(() => null); if (location.hash !== hash) return;
    if (!blob) { notesPage('The file could not be opened. Remove it and add it again.'); return; }
    URL.revokeObjectURL(noteUrl); noteUrl = URL.createObjectURL(blob);
    const touch = matchMedia('(pointer:coarse)').matches || navigator.pdfViewerEnabled === false; // phones show only the first page, or nothing, inside a web page
    const marks = x.marks, cur = () => { let i = -1; marks.forEach((m, k) => { if (m.p <= x.page) i = k; }); return i; };
    main.innerHTML = `<div class="own reader">${SUB[x.subject] ? `<p class="crumb">${TERMS[SUB[x.subject].term]} / <a href="#${x.subject}">${SUB[x.subject].name}</a></p>` : ''}<h1>${esc(x.name)}</h1>
      <div class="row">${marks.length ? `<label class="pick">Lecture<select id="nlec">${marks[0].p > 1 ? '<option value="-1">Start</option>' : ''}${marks.map((m, i) => `<option value="${i}">${i + 1}. ${esc(m.t)}</option>`).join('')}</select></label>` : ''}<label class="npage">Page${x.pages ? ` of ${x.pages}` : ''}<input id="npage" type="number" inputmode="numeric" min="1" ${x.pages ? `max="${x.pages}"` : ''}></label></div>
      <div class="row">${marks.length ? '<button id="nprev">Previous lecture</button><button id="nnext">Next lecture</button>' : ''}<a class="btn ${touch ? 'primary' : ''}" id="nopen" target="_blank" rel="noopener">${touch ? 'Open the PDF' : 'Open in a new tab'}</a><button id="ncard">Write a card</button></div>
      ${touch ? '<p class="note">On a phone or tablet the PDF opens in its own viewer. If it starts at page 1, go to the page number shown above.</p>' : '<div id="nframe"></div>'}</div>`;
    const go = (p, keep) => {
      x.page = Math.max(1, Math.min(x.pages || 1e6, Math.round(+p) || 1)); const i = cur();
      $('#npage').value = x.page; $('#nopen').href = `${noteUrl}#page=${x.page}`;
      if (marks.length) { $('#nlec').value = i; $('#nprev').disabled = i < 1; $('#nnext').disabled = i >= marks.length - 1; }
      if (!touch) { const f = document.createElement('iframe'); f.title = x.name; f.src = `${noteUrl}#page=${x.page}&navpanes=0&view=FitH`; $('#nframe').replaceChildren(f); }
      if (!keep) NOTES.save(x).catch(() => { });
    };
    $('#npage').onchange = e => go(e.target.value);
    if (marks.length) { $('#nlec').onchange = e => go(marks[e.target.value]?.p || 1); $('#nprev').onclick = () => go(marks[cur() - 1].p); $('#nnext').onclick = () => go(marks[cur() + 1].p); }
    $('#ncard').onclick = () => { const m = marks[cur()]; topic = `${SUB[x.subject] ? SUB[x.subject].name : x.name}${m ? `: ${m.t}` : ''}`.slice(0, 60); location.hash = 'own'; };
    go(x.page, true);
  }

  /* ---------- Router ---------- */
  function route() {
    keys = null; onscroll = null; $('#readbar').style.width = 0; main.classList.remove('noanswers');
    const [p, raw, at] = location.hash.replace(/^#(home$)?/, '').split('-'); let id = raw; try { id = raw && decodeURIComponent(raw); } catch { }
    const l = byId(id);
    main.removeAttribute('data-system'); if (l) main.dataset.system = l.system;
    subject = l ? l.subject : SUB[id] ? id : SUB[p] ? p : p === 'notes' && notes.find(n => n.id === id)?.subject || null;
    setTerm(termOf(subject || (TERMS[id] ? id : '')));
    nav(p === 'notes' && id ? `notes-${id}` : p === 'lesson' ? `lesson-${id}` : p === 'atlas' || p === 'words' ? p : id ? null : p || ''); scrollTo(0, 0);
    document.title = `${p === 'words' ? 'Key words' : p === 'sheet' ? `Revision sheet: ${SUB[id] ? SUB[id].full : ''}` : p === 'atlas' ? 'Pictures' : p === 'own' || isOwn(id) ? 'My own cards' : p === 'notes' ? 'My notes' : l ? l.title : SUB[id] || SUB[p] ? SUB[id || p].full : TERMS[id] ? TERMS[id] : 'Medicine: years 1 and 2'}`;
    if (SUB[id]?.notes) subjectPage(id); else if (p === 'lesson' && l) { lesson(l, at); glow(); } else if (p === 'quiz') quiz((l || SUB[id] || TERMS[id]) && id); else if (p === 'cards') cards((l || SUB[id] || TERMS[id] || isOwn(id)) && id); else if (p === 'checks') checks(); else if (p === 'own') ownPage(); else if (p === 'notes') id ? noteReader(id) : notesPage(); else if (p === 'atlas') atlas(id); else if (p === 'words') words(SUB[id] ? id : ''); else if (p === 'sheet' && SUB[id]) sheet(id); else if (SUB[p]) subjectPage(p); else home();
  }
  addEventListener('hashchange', () => { $('#search').value = ''; route(); });
  $('.skip').onclick = e => { e.preventDefault(); main.focus(); };
  route();
  loadNotes().then(() => { if (!notes.length) return; if (/^#notes/.test(location.hash) || SUB[here]?.notes || here === '' && !$('#search').value) route(); else nav(here); });
  SYNC.connect({
    get: () => S,
    put: p => { S = { ...p, theme: S.theme }; store(); if (here === '' && !$('#search').value) { const y = scrollY; home(); scrollTo(0, y); } nav(here); },
    status: v => { synced = v; syncNote(); }
  }).then(f => { changed = f; f(); });
})();
