import { DRAWINGS, FIGS, LESSONS, SUBJECTS, WIDGETS } from './content/index.js';
import { NOTES } from './notes.js';
import { SYNC } from './sync.js';
import { startAccounts } from './signin.js';
import { CARDS_BEFORE } from './content/cards-before.js';
import { LANG, FR, T, setLang } from './lang.js';
import { KINDS, LESSON_KINDS, block } from './kinds.js';

(async () => {
  for (const l of LESSONS) l.hideGoal = /^Exam topic/.test(l.goal); // exam topic pages have no lead sentence
  // French: lessons, subjects and drawing titles are replaced by their French versions where these exist.
  if (FR) try { (await import('./content/fr/index.js')).apply(LESSONS, SUBJECTS, DRAWINGS); } catch (e) { console.error(e); }
  const L = LESSONS, $ = s => document.querySelector(s), main = $('#main'), DAY = 864e5;
  const byId = id => L.find(l => l.id === id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const SUB = SUBJECTS;
  // Years and semesters, newest first; each lists its subjects in menu and home page order.
  const TERMS = { y2s1: T('Year 2 · Semester 1', 'Année 2 · Semestre 1'), y1s2: T('Year 1 · Semester 2', 'Année 1 · Semestre 2'), y1s1: T('Year 1 · Semester 1', 'Année 1 · Semestre 1') };
  const ORDER = {
    y2s1: ['anatomy', 'bacteriology', 'behaviour', 'deontology', 'health', 'histology', 'microbio', 'phc', 'physiology', 'sleepcourse', 'virology'],
    y1s2: ['anat2', 'biochem2', 'biophys', 'firstaid', 'history', 'medcomm', 'physio1'],
    y1s1: ['anat1', 'biochem1', 'cellbio', 'genetics', 'stats']
  };
  for (const t in ORDER) ORDER[t] = ORDER[t].filter(s => SUB[s]); // a subject appears once its lessons are added
  const names = Object.values(ORDER).flat();
  const termOf = s => SUB[s] ? SUB[s].term : TERMS[s] ? s : null;
  const TAG = { y2s1: T('Y2 S1', 'A2 S1'), y1s2: T('Y1 S2', 'A1 S2'), y1s1: T('Y1 S1', 'A1 S1') }, tag = s => TAG[termOf(s)];
  for (const n of names) SUB[n].full = `${SUB[n].name} (${tag(n)})`; // the name with its year, where subjects of several years are mixed
  for (const n of names) SUB[n].list = Object.keys(SUB[n].groups).flatMap(g => L.filter(l => l.system === g).map(l => Object.assign(l, { subject: n })));
  const of = s => SUB[s].list;
  // The type of a lesson, and the lesson types a subject has. The first one is the subject's opening page.
  const kindOf = l => SUB[l.subject].kinds?.[l.system] || 'lesson';
  const kindsOf = s => LESSON_KINDS.filter(k => of(s).some(l => kindOf(l) === k));
  const badge = (k, text) => `<span class="badge" data-kind="${k}">${KINDS[k].icon}${text || KINDS[k].one}</span>`;
  const typedTitle = (k, text) => `<h1 class="typed" data-kind="${k}">${KINDS[k].icon}<span>${text || KINDS[k].name}</span></h1>`;
  // "Drawings: Development" is only "Development" once it stands under Drawing lessons.
  const groupName = (s, g) => { const n = SUB[s].groups[g]; if (SUB[s].kinds?.[g] !== 'drawn') return n; const x = n.replace(/^[^:]+?\s*:\s*/, ''); return x[0].toUpperCase() + x.slice(1); };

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
  const ownCards = id => own.get().filter(c => !id || id === 'own' || inTopic(c, id.slice(4))).map(c => ({ key: `own:${c.id}`, l: { title: esc(c.s), system: '' }, q: esc(c.q), a: esc(c.a), o: wrongs(c) && c.o.map(esc) }));
  // A card with 4 choices: the answer is the right one, o holds the 3 wrong ones.
  const wrongs = c => Array.isArray(c.o) && c.o.length === 3 && c.o.every(x => typeof x === 'string' && x.trim());

  // Flashcards move up a box when known; each box waits longer.
  const WAIT = [0, 1, 3, 7, 14, 30];
  const within = id => L.filter(l => !id || l.id === id || l.subject === id || SUB[l.subject].term === id);
  const allCards = id => isOwn(id) ? ownCards(id) : [...within(id).flatMap(l => l.cards.map((c, i) => ({ key: `${l.id}:${i}`, l, q: c[0], a: c[1] }))), ...(!id || id === 'y2s1' ? ownCards() : [])];
  const due = id => allCards(id).filter(c => !S.cards[c.key] || S.cards[c.key].due <= Date.now());
  // New cards: added to the site after 2026-12-23 (always at the end of a lesson) and not studied yet.
  const fresh = c => !S.cards[c.key] && !c.key.startsWith('own:') && +c.key.split(':').pop() >= (CARDS_BEFORE[c.l.id] || 0);
  const only = (list, kind) => kind ? list.filter(c => fresh(c) === (kind === 'new')) : list;
  const allQ = id => within(id).flatMap(l => l.quiz.map((q, i) => ({ key: `${l.id}:${i}`, l, ...q })));
  const mastered = l => !!S.read[l.id] && (S.best[l.id] || 0) >= 80;
  const state = l => mastered(l) ? 'done' : S.read[l.id] || l.id in S.best ? 'part' : 'new';

  /* ---------- Language and theme ---------- */
  // The fixed texts of index.html, in the reader's language.
  document.documentElement.lang = LANG;
  if (FR) {
    $('.skip').textContent = 'Aller au contenu'; $('#menu').textContent = 'Menu'; $('#kinds').setAttribute('aria-label', 'Matière'); $('.brand span').textContent = 'Médecine · Années 1 et 2';
    $('.search .sr').textContent = 'Rechercher dans toutes les leçons'; $('#search').placeholder = 'Rechercher, ex. rein'; $('#nav').setAttribute('aria-label', 'Leçons');
    const tabs = ['Accueil', 'Menu', 'Cartes', 'Quiz', 'Images'];
    [...$('#tabs').children].forEach((x, i) => { const n = [...x.childNodes].find(c => c.nodeType === 3 && c.data.trim()); if (n) n.data = tabs[i]; });
    $('#tabs').setAttribute('aria-label', 'Menu principal');
    $('#zoom').querySelectorAll('button').forEach((b, i) => { b.textContent = ['Fermer', 'Précédente', 'Suivante'][i]; });
  }
  $('#lang').textContent = FR ? 'EN' : 'FR';
  $('#lang').setAttribute('lang', FR ? 'en' : 'fr');
  $('#lang').setAttribute('aria-label', FR ? 'Read in English' : 'Lire en français');
  $('#lang').onclick = () => setLang(FR ? 'en' : 'fr');
  $('#settings .lbl').textContent = T('Settings', 'Réglages');
  $('#settings').setAttribute('aria-label', T('Settings', 'Réglages'));
  // Light unless the reader chose dark on the Settings page; the device's own mode is not used.
  function theme(t) {
    document.documentElement.dataset.theme = t;
    $('meta[name=theme-color]').content = t === 'dark' ? '#1b2439' : '#f6f1e7';
  }
  theme(S.theme === 'dark' ? 'dark' : 'light');
  function settings() {
    main.innerHTML = `<h1>${T('Settings', 'Réglages')}</h1><section class="group"><h2>${T('Appearance', 'Apparence')}</h2>
      <div class="pick terms" role="group" aria-label="${T('Appearance', 'Apparence')}"><button data-theme-set="light">${T('Light', 'Clair')}</button><button data-theme-set="dark">${T('Dark', 'Sombre')}</button></div>
      <p class="note">${T('Your choice is kept on this device.', 'Votre choix est gardé sur cet appareil.')}</p></section>`;
    const all = [...main.querySelectorAll('[data-theme-set]')], show = () => all.forEach(b => b.setAttribute('aria-pressed', b.dataset.themeSet === document.documentElement.dataset.theme));
    all.forEach(b => b.onclick = () => { S.theme = b.dataset.themeSet; theme(S.theme); save(); show(); });
    show();
  }

  // The account line at the bottom of the home page. acc: accounts (null when turned off); who: the signed-in student.
  let acc = null, who = null;
  function syncNote() {
    const el = $('#sync'), here = T('Your progress is saved on this device.', 'Votre progression est enregistrée sur cet appareil.');
    if (!el) return;
    if (!acc) { el.textContent = here; return; }
    if (!who) {
      el.innerHTML = `${here} <button class="quiet" data-signin>${T('Sign in to keep it on all your devices', 'Connectez-vous pour la garder sur tous vos appareils')}</button>`;
      el.querySelector('[data-signin]').onclick = acc.open;
      return;
    }
    el.innerHTML = `${T('Signed in as', 'Connecté en tant que')} <b>${esc(who.email || who.name)}</b>. ${synced === 'on' ? T('Your progress is saved to your account and follows you to your other devices.', 'Votre progression est enregistrée dans votre compte et vous suit sur vos autres appareils.') : synced === 'error' ? T('Your progress is saved on this device. Syncing is not working right now.', 'Votre progression est enregistrée sur cet appareil. La synchronisation ne fonctionne pas pour le moment.') : T('Syncing…', 'Synchronisation…')} <button class="quiet" data-signout>${T('Sign out', 'Se déconnecter')}</button>`;
    el.querySelector('[data-signout]').onclick = () => acc.signOut();
  }

  /* ---------- Navigation ---------- */
  let here = '', subject = null, notes = []; // notes: the reader's own PDFs, see notes.js
  const notesOf = s => notes.filter(x => x.subject === s); // the PDFs added to one subject
  let kind = ''; // the type of content on the page, see kinds.js
  // Everything one subject offers, by type: [group, [[type, address], …]]
  const offers = s => [
    [T('Read', 'Lire'), [...kindsOf(s).map((k, i) => [k, i ? `${s}-${k}` : s]), ...(kindsOf(s).includes('review') ? [] : [['review', `sheet-${s}`]])]],
    [T('Test yourself', 'Se tester'), [['cards', `cards-${s}`], ['quiz', `quiz-${s}`]]],
    [T('Look up', 'Consulter'), [...(hasPictures(s) ? [['pictures', `atlas-${s}`]] : []), ['words', `words-${s}`]]]
  ];
  const hasPictures = s => of(s).some(l => l.sections.some(x => x.figs || x.draw));
  // The bar above a subject's pages: one tab for each type of content.
  function kindBar() {
    const s = subject, box = $('#kinds'); box.hidden = !s || !!SUB[s].notes; if (box.hidden) return;
    box.innerHTML = `<p class="where"><a href="#home">${TERMS[SUB[s].term]}</a> / <a class="name" href="#${s}">${SUB[s].name}</a></p>
      <div class="kindtabs">${offers(s).map(([g, list]) => `<div role="group" aria-label="${g}"><span aria-hidden="true">${g}</span><div>${list.map(([k, h]) => `<a data-kind="${k}" href="#${h}" ${k === kind ? 'aria-current="true"' : ''}>${KINDS[k].icon}${KINDS[k].name}</a>`).join('')}</div></div>`).join('')}</div>`;
  }
  // The side menu shows the subjects, or, inside a subject, only what belongs to that subject.
  function nav(cur) {
    here = cur;
    const a = (h, t, on = cur === h) => `<a href="#${h || 'home'}" ${on ? 'aria-current="page"' : ''}>${t}</a>`;
    const typed = (k, h, on) => `<a data-kind="${k}" href="#${h}" ${on ? 'aria-current="page"' : ''}>${KINDS[k].icon}${KINDS[k].name}</a>`;
    const lessonLink = l => a(`lesson-${l.id}`, `<i class="dot ${state(l)}"></i>${l.title}`);
    const s = subject;
    if (s) {
      const groups = k => Object.keys(SUB[s].groups).filter(g => (SUB[s].kinds?.[g] || 'lesson') === k).map(g => {
        const ls = of(s).filter(l => l.system === g), links = ls.map(lessonLink).join(''); if (!ls.length) return '';
        return ls.length > 12 ? `<details class="sub" ${ls.some(l => cur === `lesson-${l.id}`) ? 'open' : ''}><summary>${groupName(s, g)} (${ls.length})</summary>${links}</details>` : `${groupName(s, g) === KINDS[k].name ? '' : `<h2>${groupName(s, g)}</h2>`}${links}`;
      }).join('');
      const own = notesOf(s).map(x => a(`notes-${x.id}`, esc(x.name))).join('');
      $('#nav').innerHTML = `<a class="back" href="#home">← ${T('All subjects', 'Toutes les matières')}</a><p class="insubject"><a href="#${s}">${SUB[s].name}</a></p>` + (SUB[s].notes ? own :
        kindsOf(s).map(k => `<details class="kindgroup" data-kind="${k}" ${k === kind ? 'open' : ''}><summary>${KINDS[k].icon}${KINDS[k].name}<small>${of(s).filter(l => kindOf(l) === k).length}</small></summary>${groups(k)}${k === 'review' ? a(`sheet-${s}`, T('Revision sheet', 'Fiche de révision'), location.hash === `#sheet-${s}`) : ''}</details>`).join('') +
        `<div class="tools">${offers(s).flatMap(([, list]) => list).filter(([k]) => !kindsOf(s).includes(k)).map(([k, h]) => typed(k, h, k === kind)).join('')}</div>${own ? `<div class="tools"><h2>${T('My notes', 'Mes notes')}</h2>${own}</div>` : ''}`);
    } else {
      const block = (name, ks) => `<div class="tools"><h2>${name}</h2>${ks.map(([k, h]) => typed(k, h, cur === h)).join('')}`;
      $('#nav').innerHTML = a('', T('Home', 'Accueil')) + Object.entries(TERMS).map(([k, name]) => `<details class="term" ${k === term ? 'open' : ''}><summary>${name}</summary>${ORDER[k].map(n => a(n, SUB[n].name)).join('')}</details>`).join('') +
        block(T('Test yourself', 'Se tester'), [['cards', 'cards'], ['quiz', 'quiz']]) + '</div>' + block(T('Look up', 'Consulter'), [['pictures', 'atlas'], ['words', 'words'], ['checks', 'checks']]) + '</div>' +
        block(T('My own material', 'Mes documents'), [['own', 'own'], ['notes', 'notes']]) + notes.filter(x => !SUB[x.subject]).map(x => a(`notes-${x.id}`, esc(x.name))).join('') + '</div>';
    }
    document.querySelectorAll('#tabs a').forEach(x => x.toggleAttribute('aria-current', x.hash === (cur === '' ? '#home' : `#${cur}`)));
    if (cur === 'settings') $('#settings').setAttribute('aria-current', 'page'); else $('#settings').removeAttribute('aria-current');
    const on = $('#nav').querySelector('[aria-current]'); if (on) $('#nav').scrollTop += on.getBoundingClientRect().top - $('#nav').getBoundingClientRect().top - innerHeight / 3;
  }
  const closeMenu = () => { $('#nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false'); };
  $('#menu').onclick = $('#tabs button').onclick = () => { const open = $('#nav').classList.toggle('open'); $('#menu').setAttribute('aria-expanded', open); if (open) scrollTo(0, 0); };
  $('#nav').onclick = e => { if (e.target.closest('a')) closeMenu(); };

  /* ---------- Overview ---------- */
  const count = s => T(`${of(s).filter(mastered).length} of ${of(s).length}`, `${of(s).filter(mastered).length} sur ${of(s).length}`);
  const bar = s => { const ls = of(s), pct = k => ls.filter(l => state(l) === k).length / ls.length * 100; return `<div class="bar" role="img" aria-label="${count(s)} ${T('lessons mastered', 'leçons maîtrisées')}"><i style="width:${pct('done')}%"></i><i style="width:${pct('part')}%"></i></div>`; };
  const chip = l => `<span class="chip ${state(l)}">${mastered(l) ? T('Mastered', 'Maîtrisée') : S.read[l.id] ? T('Read', 'Lue') : T('Not read', 'Non lue')}</span>${l.id in S.best ? `<span class="chip">Quiz ${S.best[l.id]} %</span>` : ''}${l.new && state(l) === 'new' ? `<span class="chip fresh">${T('New', 'Nouveau')}</span>` : ''}`;
  const thumb = l => { const d = l.sections.flatMap(s => s.draw || [])[0], f = l.sections.flatMap(s => s.figs || [])[0], g = f && FIGS[f.f]; return `<span class="thumb" aria-hidden="true">${d ? DR[d].svg : g ? `<img loading="lazy" src="${g.src}" alt="">` : ''}</span>`; };
  // One type of lesson at a time; the tabs above lead to the others.
  function subjectPage(s) {
    if (SUB[s].notes) { notesPage('', s); return; }
    const ls = of(s).filter(l => kindOf(l) === kind), n = due(s).length, l0 = last.get(), open = (l0 && ls.includes(l0) ? l0 : ls[0]).system, first = kind === kindsOf(s)[0];
    const tileOf = (l, i) => `<li data-kind="${kind}"><a href="#lesson-${l.id}">${thumb(l)}${badge(kind, kind === 'lesson' || kind === 'lab' ? `${KINDS[kind].one} ${i + 1}` : '')}<b>${l.title}</b><span>${l.goal}</span></a><p>${chip(l)}</p></li>`;
    const sheetTile = `<li data-kind="review"><a href="#sheet-${s}">${badge('review', T('Revision sheet', 'Fiche de révision'))}<b>${T('Everything on one page', 'Tout sur une page')}</b><span>${T('The key points, numbers and questions of every lesson, ready to print.', 'Les points clés, les chiffres et les questions de toutes les leçons, à imprimer si besoin.')}</span></a></li>`;
    const groups = Object.keys(SUB[s].groups).filter(g => ls.some(l => l.system === g));
    main.innerHTML = `<header class="intro">${typedTitle(kind)}<p class="lead">${KINDS[kind].about}</p>` +
      (first ? `<p class="note prose">${SUB[s].about}</p>${bar(s)}<p class="note">${T(`${count(s)} lessons mastered (marked as read, with at least 80% on the quiz).`, `${count(s)} leçons maîtrisées (marquées comme lues, avec au moins 80 % au quiz).`)}${n ? ` <a href="#cards-${s}">${T(`${n} flashcards to review`, `${n} cartes à réviser`)}</a>` : ''}</p>` : '') + '</header>' +
      (ls.some(l => l.topic) ? `<label><span class="sr">${T('Find a topic', 'Trouver un sujet')}</span><input class="find" type="search" placeholder="${T('Find a topic, e.g. femoral', 'Trouver un sujet, ex. fémoral')}" autocomplete="off"></label>` : '') +
      groups.map(g => { const own = ls.filter(l => l.system === g), t = groupName(s, g); return own[0].topic ? `<details class="topicgroup" data-system="${g}" ${g === open ? 'open' : ''}><summary><h2>${t}</h2><span class="note">${T(`${own.filter(mastered).length} of ${own.length} mastered`, `${own.filter(mastered).length} sur ${own.length} maîtrisées`)}</span></summary><ol class="topics">${own.map(l => `<li><a href="#lesson-${l.id}"><i class="dot ${state(l)}"></i>${l.title}</a></li>`).join('')}</ol></details>` : `<section class="group">${groups.length > 1 ? `<h2>${t}</h2>` : ''}<ul class="tiles">${own.map(l => tileOf(l, ls.indexOf(l))).join('')}${kind === 'review' ? sheetTile : ''}</ul></section>`; }).join('');
    const find = main.querySelector('.find'), lists = [...main.querySelectorAll('.topicgroup')];
    if (find) find.oninput = () => {
      const v = find.value.trim().toLowerCase();
      lists.forEach(d => { let n = 0; d.querySelectorAll('li').forEach(li => { li.hidden = v && !li.textContent.toLowerCase().includes(v); if (!li.hidden) n++; }); d.hidden = !n; d.open = v ? true : d.dataset.system === open; });
    };
  }
  const typeTile = (k, h, text) => `<a data-kind="${k}" href="#${h}">${KINDS[k].icon}<b>${KINDS[k].name}</b><span>${text}</span></a>`;
  function home() {
    const l = last.get() || of(ORDER[term].find(s => SUB[s]))[0], d = due(term).length, miss = allQ(term).filter(q => S.missed[q.key]).length, next = of(l.subject)[of(l.subject).indexOf(l) + 1];
    const go = mastered(l) && next ? next : l;
    main.innerHTML = `<h1>${last.get() ? T('Welcome back', 'Bon retour') : T('Your lectures, ready to revise', 'Vos cours, prêts à réviser')}</h1>
      <div class="pick terms" role="group" aria-label="${T('Year and semester', 'Année et semestre')}">${Object.entries(TERMS).map(([k, n]) => `<button data-term="${k}" ${k === term ? 'aria-pressed="true"' : 'aria-pressed="false"'}>${n}</button>`).join('')}</div>
      <a class="continue" data-kind="${kindOf(go)}" href="#lesson-${go.id}">${KINDS[kindOf(go)].icon}<div><span>${last.get() ? go === l ? T('Continue reading', 'Continuer la lecture') : T('Next lesson', 'Leçon suivante') : T('Start here', 'Commencer ici')}</span><b>${go.title}</b><em>${SUB[go.subject].full}</em></div></a>
      <section class="group"><h2>${T('Subjects', 'Matières')}</h2><div class="subjects">${ORDER[term].map(s => SUB[s].notes ? `<section class="subject"><h3><a href="#${s}">${SUB[s].name}</a></h3><p class="note">${T('Your own notes, kept on this device.', 'Vos propres notes, gardées sur cet appareil.')}</p><div class="links"><a data-kind="notes" href="#${s}">${KINDS.notes.icon}${notesOf(s).length ? T('Open my notes', 'Ouvrir mes notes') : T('Add my notes', 'Ajouter mes notes')}</a></div></section>` : `<section class="subject"><h3><a href="#${s}">${SUB[s].name}</a></h3>${bar(s)}<p class="note">${count(s)} ${T('lessons mastered', 'leçons maîtrisées')}</p><div class="links">${offers(s).flatMap(([, x]) => x).filter(([k]) => ['lesson', 'review', 'cards', 'quiz'].includes(k)).map(([k, h]) => `<a data-kind="${k}" href="#${h}">${KINDS[k].icon}${KINDS[k].name}</a>`).join('')}</div></section>`).join('')}</div></section>
      <section class="group"><h2>${T('Revise all subjects together', 'Réviser toutes les matières ensemble')}</h2><div class="types">
        ${typeTile('cards', `cards-${term}`, d ? T(`${d} to review, about 20 per session`, `${d} à revoir, environ 20 par séance`) : T('Nothing to review now', 'Rien à revoir pour le moment'))}
        ${typeTile('quiz', `quiz-${term}`, miss ? T(`${miss} missed questions to retry`, `${miss} questions manquées à reprendre`) : T('Mixed questions from this semester', 'Questions mélangées de ce semestre'))}
        ${typeTile('pictures', 'atlas', T('Labelled drawings and slides', 'Dessins légendés et diapositives'))}
        ${typeTile('words', 'words', T('Every important term, A to Z', 'Tous les termes importants, de A à Z'))}</div></section>
      <section class="group"><h2>${T('My own material', 'Mes documents')}</h2><div class="types">
        ${typeTile('own', 'own', T('Write or paste your own questions', 'Écrivez ou collez vos propres questions'))}
        ${typeTile('notes', 'notes', T('Your PDFs, kept on this device', 'Vos PDF, gardés sur cet appareil'))}</div></section>
      <div class="row" style="margin-top:40px"><button id="reset" class="quiet">${T('Reset all progress', 'Effacer toute la progression')}</button></div><p class="note" id="sync"></p>`;
    syncNote();
    main.querySelectorAll('[data-term]').forEach(b => b.onclick = () => { setTerm(b.dataset.term); nav(here); home(); });
    $('#reset').onclick = () => { 
      const b = $('#reset');
      if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = T('Tap again to erase everything', 'Touchez encore pour tout effacer'); setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = T('Reset all progress', 'Effacer toute la progression'); } }, 5000); return; }
      S = { ...SYNC.blank(), reset: Date.now(), theme: S.theme }; save(); route();
    };
  }

  /* ---------- Lesson ---------- */
  const figure = f => {
    const n = FIGS[f.f] || {}, from = n.slide ? `${T('slide', 'diapositive')} ${n.slide}` : T('class drawing', 'dessin de cours');
    return `<figure><button data-src="${n.src}" data-cap="${esc(f.c)} (${from})" aria-label="${T('Enlarge', 'Agrandir')} : ${esc(f.c)}"><img loading="lazy" src="${n.src}" width="${n.w}" height="${n.h}" alt="${esc(f.c)}"></button><figcaption>${f.c}. ${from[0].toUpperCase()}${from.slice(1)}.</figcaption></figure>`;
  };
  const tile = id => `<a class="tile" data-system="${DR[id].l.system}" href="#atlas-${id}"><span class="thumb" aria-hidden="true">${DR[id].svg}</span><b>${DR[id].t}</b></a>`;
  const drawing = id => `<figure class="draw"><div class="dw">${DR[id].svg}</div><figcaption>${DR[id].t}. ${T('Simplified drawing.', 'Dessin simplifié.')}</figcaption><div class="row"><button data-hide aria-pressed="false">${T('Hide labels', 'Masquer les légendes')}</button><button data-big>${T('Enlarge', 'Agrandir')}</button></div></figure>`;
  // "Hide labels" covers every label; tap a cover to check your answer.
  function cover(fig, on) {
    fig.querySelectorAll('.mask').forEach(m => m.remove());
    fig.querySelector('[data-hide]').setAttribute('aria-pressed', on); fig.querySelector('[data-hide]').textContent = on ? T('Show labels', 'Afficher les légendes') : T('Hide labels', 'Masquer les légendes');
    if (on) fig.querySelectorAll('.lb').forEach(g => {
      const b = [...g.querySelectorAll('text')].map(t => t.getBBox()), x = Math.min(...b.map(r => r.x)), y = Math.min(...b.map(r => r.y)), m = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      const w = Math.max(...b.map(r => r.x + r.width)) - x, h = Math.max(...b.map(r => r.y + r.height)) - y;
      m.innerHTML = `<rect x="${x - 4}" y="${y - 1}" width="${w + 8}" height="${h + 2}" rx="5"/><text x="${x + w / 2}" y="${y + h / 2 + 6}" text-anchor="middle">?</text>`;
      m.setAttribute('class', 'mask'); m.setAttribute('tabindex', 0); m.setAttribute('role', 'button'); m.setAttribute('aria-label', T('Hidden label, tap to show', 'Légende masquée, touchez pour l’afficher'));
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

  const checkBox = l => ([w, s, r]) => `<div class="check"><b>${w}</b><p>${SUB[l.subject].said} : ${s}</p><p>${T('Textbooks', 'Manuels')} : ${r}</p></div>`;
  // Tables, key points and formulas in the text get their own box.
  const boxed = html => html.replace(/<table>[\s\S]*?<\/table>/g, m => block('table', `<div class="tw">${m}</div>`))
    .replace(/<(p|div) class="(key|formula)">([\s\S]*?)<\/\1>/g, (m, tag, c, x) => block(c, `<div class="${c}">${x}</div>`));
  function lesson(l, at) {
    last.set(l.id);
    const ls = of(l.subject), k = ls.indexOf(l), prev = ls[k - 1], next = ls[k + 1], heads = [...l.sections.map((s, i) => [`s${i}`, s.h]), ...(l.numbers.length ? [['num', l.numHead || T('Numbers to know', 'Chiffres à retenir')]] : []), ...(l.checks.length ? [['ask', T('Ask your lecturer', 'À demander au professeur')]] : [])];
    main.innerHTML = `<div class="reader"><article class="lesson"><header class="intro"><p class="crumb">${badge(kindOf(l))}${groupName(l.subject, l.system) === KINDS[kindOf(l)].name ? '' : groupName(l.subject, l.system)}</p><h1>${l.title}</h1>${l.hideGoal ? '' : `<p class="lead">${l.goal}</p>`}
      <div class="row"><a class="btn typedbtn" data-kind="quiz" href="#quiz-${l.id}">${KINDS.quiz.icon}${T('Take the quiz', 'Faire le quiz')}</a><a class="btn typedbtn" data-kind="cards" href="#cards-${l.id}">${KINDS.cards.icon}${T('Flashcards', 'Cartes mémoire')}</a></div>
      ${l.topic ? '' : `<p class="note">${SUB[l.subject].source} : ${esc(l.deck)}</p>`}</header>
      ${l.sections.map((s, i) => `<section id="s${i}"><h2>${s.h}</h2><div class="prose">${boxed(s.html)}</div>${block('drawing', (s.draw || []).map(drawing).join(''))}${block('tool', s.widget ? `<div class="widget" data-widget="${s.widget}"></div>` : '')}${block('slides', s.figs ? `<div class="figs">${s.figs.map(figure).join('')}</div>` : '')}</section>`).join('')}
      ${l.rel && byId(l.rel) ? `<p class="related">${T('Labelled drawings and more detail', 'Dessins légendés et plus de détails')} : <a href="#lesson-${l.rel}">${byId(l.rel).title}</a></p>` : ''}${l.numbers.length ? `<section id="num"><h2>${l.numHead || T('Numbers to know', 'Chiffres à retenir')}</h2>${block('numbers', `<dl class="numbers">${l.numbers.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`)}</section>` : ''}
      ${l.checks.length ? `<section class="prose" id="ask"><h2>${T('Ask your lecturer', 'À demander au professeur')}</h2><p>${T('These points differ from standard textbooks. Find out which version the exam expects.', 'Ces points diffèrent des manuels de référence. Demandez quelle version l’examen attend.')}</p>${block('ask', l.checks.map(checkBox(l)).join(''))}</section>` : ''}
      <div class="row" style="margin-top:40px"><button id="read"></button><a class="btn typedbtn" data-kind="quiz" href="#quiz-${l.id}">${KINDS.quiz.icon}${T('Take the quiz', 'Faire le quiz')}</a></div>
      <div class="pager">${prev ? `<a data-system="${prev.system}" href="#lesson-${prev.id}"><span>${T('Previous', 'Précédente')}</span>${prev.title}</a>` : '<i></i>'}${next ? `<a class="nx" data-system="${next.system}" href="#lesson-${next.id}"><span>${T('Next', 'Suivante')}</span>${next.title}</a>` : ''}</div></article>
      <aside class="toc" aria-label="${T('In this lesson', 'Dans cette leçon')}"><h2>${T('In this lesson', 'Dans cette leçon')}</h2>${heads.map(([id, h]) => `<a href="#lesson-${l.id}-${id}" data-to="${id}">${h}</a>`).join('')}</aside></div>`;
    wireDrawings(main); wireShots(); follow();
    main.querySelectorAll('[data-widget]').forEach(w => WIDGETS[w.dataset.widget](w));
    const r = $('#read'), label = () => r.textContent = S.read[l.id] ? T('Mark as not read', 'Marquer comme non lue') : T('Mark as read', 'Marquer comme lue');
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
      main.innerHTML = `<p class="crumb">${badge('pictures')}<a href="#atlas-${d.l.subject}">${T('All pictures of this subject', 'Toutes les images de cette matière')}</a></p><h1>${d.t}</h1>${drawing(id)}<p>${T('Explained in', 'Expliqué dans')} <a href="#lesson-${d.l.id}-s${d.i}">${d.l.title}</a>.</p>
        <div class="pager"><a href="#atlas-${to(-1)}"><span>${T('Previous', 'Précédent')}</span>${DR[to(-1)].t}</a><a class="nx" href="#atlas-${to(1)}"><span>${T('Next', 'Suivant')}</span>${DR[to(1)].t}</a></div>`;
      return wireDrawings(main);
    }
    const drawn = n => drawIds.filter(d => DR[d].l.subject === n), figs = l => l.sections.flatMap(s => s.figs || []).filter(f => !f.again), slides = n => of(n).filter(l => figs(l).length); // "again": already shown with an earlier topic
    if (SUB[id] && hasPictures(id)) { // one subject: all its drawings, then its slides, lesson by lesson
      main.innerHTML = `${typedTitle('pictures')}<p class="lead">${T('Open a drawing and hide its labels to test yourself.', 'Ouvrez un dessin et masquez ses légendes pour vous tester.')}</p>` +
        (drawn(id).length ? `<section class="group"><h2>${T('Labelled drawings', 'Dessins légendés')} (${drawn(id).length})</h2><div class="gallery">${drawn(id).map(tile).join('')}</div></section>` : '') +
        (slides(id).length ? `<section class="group"><h2>${T('Course pictures', 'Images des cours')} (${slides(id).flatMap(figs).length})</h2>${slides(id).map(l => `<h3>${l.title}</h3><div class="gallery">${figs(l).map(figure).join('')}</div>`).join('')}</section>` : '');
    } else // all subjects: a first look at each, with a link to the rest
      main.innerHTML = `${typedTitle('pictures')}<p class="lead">${T('Choose a subject to see all its drawings and slides.', 'Choisissez une matière pour voir tous ses dessins et diapositives.')}</p>` +
        names.filter(n => of(n).length && hasPictures(n)).map(n => { const all = drawn(n).length + slides(n).flatMap(figs).length; return `<section class="group"><h2><a href="#atlas-${n}">${SUB[n].full}</a></h2><div class="gallery">${drawn(n).length ? drawn(n).slice(0, 4).map(tile).join('') : slides(n).flatMap(figs).slice(0, 4).map(figure).join('')}</div>${all > 4 ? `<a class="btn" href="#atlas-${n}">${T(`See all ${all} pictures`, `Voir les ${all} images`)}</a>` : ''}</section>`; }).join('');
    wireShots();
  }

  /* ---------- Quiz ---------- */
  function quiz(id) {
    const l = id && byId(id), s = SUB[id], missed = allQ(id).filter(q => S.missed[q.key]), title = s ? T(`${s.full} quiz`, `Quiz : ${s.full}`) : TERMS[id] ? T(`Mixed quiz: ${TERMS[id]}`, `Quiz mélangé : ${TERMS[id]}`) : T('Mixed quiz', 'Quiz mélangé');
    if (l) return runQuiz(shuffle(allQ(id)), l.title, id);
    main.innerHTML = `<div class="practice">${typedTitle('quiz', title)}<p class="lead">${T(`Questions from every ${s ? `${s.name.toLowerCase()} lesson` : 'subject'}, in random order. Mixing topics makes recall harder now and stronger later.`, `Des questions de ${s ? `toutes les leçons de ${s.name.toLowerCase()}` : 'toutes les matières'}, dans un ordre aléatoire. Mélanger les sujets rend le rappel plus difficile maintenant et plus solide ensuite.`)}</p>
      <div class="row"><button class="primary" data-n="10">10 questions</button><button data-n="20">20 questions</button><button data-n="999">${T('All', 'Toutes')} (${allQ(id).length})</button>${missed.length ? `<button data-m>${T(`Retry ${missed.length} missed`, `Reprendre les ${missed.length} manquées`)}</button>` : ''}</div></div>`;
    main.querySelectorAll('[data-n]').forEach(b => b.onclick = () => runQuiz(shuffle(allQ(id)).slice(0, +b.dataset.n), title));
    const m = main.querySelector('[data-m]'); if (m) m.onclick = () => runQuiz(shuffle(missed), T('Missed questions', 'Questions manquées'));
  }
  let keys = null;
  function runQuiz(qs, title, id) {
    let i = 0, score = 0; const wrong = [];
    const step = () => {
      if (i >= qs.length) return end();
      const q = qs[i], opts = shuffle(q.o.map((t, k) => ({ t, ok: k === 0 }))); // the first option in the content file is the correct one
      main.innerHTML = `<div class="practice" data-system="${q.l.system}"><p class="note">${badge('quiz')}${title} : ${T(`question ${i + 1} of ${qs.length}${i ? `, ${score} correct so far` : ''}`, `question ${i + 1} sur ${qs.length}${i ? `, ${score} juste${score > 1 ? 's' : ''} pour l’instant` : ''}`)}</p><div class="meter"><i style="width:${i / qs.length * 100}%"></i></div>
        <h2 tabindex="-1">${q.q}</h2><div class="opts">${opts.map((o, k) => `<button><kbd>${k + 1}</kbd><span>${o.t}</span></button>`).join('')}</div><div aria-live="polite" id="fb"></div></div>`;
      const bs = [...main.querySelectorAll('.opts button')];
      keys = e => { if (!e.target.matches('input') && bs[e.key - 1] && !bs[0].disabled) bs[e.key - 1].click(); };
      bs.forEach((b, k) => b.onclick = () => {
        bs.forEach((x, j) => { x.disabled = true; if (opts[j].ok) x.classList.add('right'); });
        if (opts[k].ok) { score++; if (S.missed[q.key]) set('missed', q.key, 0); } else { b.classList.add('wrong'); wrong.push(q); set('missed', q.key, 1); }
        save();
        $('#fb').innerHTML = `<p><b>${opts[k].ok ? T('Correct.', 'Juste.') : T('Not quite.', 'Pas tout à fait.')}</b> ${q.e}</p><button class="primary" id="next">${i + 1 < qs.length ? T('Next question', 'Question suivante') : T('See result', 'Voir le résultat')}</button>`;
        $('#next').onclick = () => { i++; step(); }; $('#next').focus();
      });
      if (i) main.querySelector('h2').focus();
      scrollTo(0, 0);
    };
    const end = () => {
      keys = null;
      const pc = Math.round(score / qs.length * 100);
      if (id) { S.best[id] = Math.max(S.best[id] || 0, pc); S.t[`best:${id}`] = Date.now(); save(); }
      main.innerHTML = `<div class="practice"><div class="ring" style="--p:${pc}"><b>${pc} %</b></div><h1>${T(`${score} of ${qs.length} correct`, `${score} sur ${qs.length} justes`)}</h1><p class="lead">${pc >= 80 ? T('Solid. Come back in a few days to check it stays.', 'Solide. Revenez dans quelques jours pour vérifier que c’est acquis.') : T('Reread the sections below, then try again.', 'Relisez les sections ci-dessous, puis réessayez.')}</p>
        ${wrong.length ? `<h2>${T('To review', 'À revoir')}</h2><ul class="hits">${wrong.map(q => `<li>${q.q}<br><b>${q.o[0]}</b><br><a href="#lesson-${q.l.id}">${q.l.title}</a></li>`).join('')}</ul>` : ''}
        <div class="row"><button class="primary" id="again">${T('Try again', 'Recommencer')}</button>${wrong.length ? `<button id="redo">${T('Only the missed ones', 'Seulement les manquées')}</button>` : ''}<a class="btn" href="#home">${T('Overview', 'Accueil')}</a></div></div>`;
      $('#again').onclick = () => runQuiz(shuffle(qs), title, id);
      if ($('#redo')) $('#redo').onclick = () => runQuiz(shuffle(wrong), T('Missed questions', 'Questions manquées'));
      main.focus(); scrollTo(0, 0);
    };
    step();
  }

  /* ---------- Flashcards ---------- */
  // The Flashcards page: choose a course, then new cards or the others.
  let cardsFor = ''; try { cardsFor = localStorage.getItem(KEY + '-cardsfor') || ''; } catch { }
  function cardsHome() {
    nav('cards');
    if (cardsFor && !SUB[cardsFor] && cardsFor !== 'own') cardsFor = '';
    const id = cardsFor || undefined, fresh_ = only(allCards(id), 'new').length, old = only(due(id), 'old').length, all = allCards(id).length;
    const opt = (v, t) => `<option value="${v}" ${v === cardsFor ? 'selected' : ''}>${t}</option>`;
    main.innerHTML = `<div class="own">${typedTitle('cards')}
      <label>${T('Course', 'Cours')}<select id="cfor">${opt('', T('All courses', 'Tous les cours'))}${Object.entries(TERMS).map(([k, name]) => `<optgroup label="${name}">${ORDER[k].filter(s => !SUB[s].notes).map(s => opt(s, SUB[s].name)).join('')}</optgroup>`).join('')}${opt('own', T('My own cards', 'Mes propres cartes'))}</select></label>
      ${cardsFor === 'own' ? '' : `<section class="group"><h2>${T('New cards', 'Nouvelles cartes')}</h2><p class="note">${T('Added to the site since 23 December 2026 and not studied yet.', 'Ajoutées au site depuis le 23 décembre 2026 et pas encore étudiées.')}</p>
        ${fresh_ ? `<button class="primary" data-go="new">${T(`Study ${fresh_} new cards`, `Étudier ${fresh_} nouvelles cartes`)}</button>` : `<p>${T('No new cards for now.', 'Pas de nouvelles cartes pour le moment.')}</p>`}</section>`}
      <section class="group"><h2>${cardsFor === 'own' ? T('My own cards', 'Mes propres cartes') : T('Other cards', 'Autres cartes')}</h2><p class="note">${T(`${old} due now: cards to see again and cards you have not studied yet. About 20 per session.`, `${old} à revoir maintenant : cartes à revoir et cartes pas encore étudiées. Environ 20 par séance.`)}</p>
        <div class="row">${old ? `<button class="primary" data-go="old">${T('Review', 'Réviser')}</button>` : ''}${all ? `<button data-go="all">${T(`Review all ${all} cards`, `Réviser les ${all} cartes`)}</button>` : ''}</div></section></div>`;
    $('#cfor').onchange = e => { cardsFor = e.target.value; try { localStorage.setItem(KEY + '-cardsfor', cardsFor); } catch { } cardsHome(); };
    main.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { const k = b.dataset.go; cards(id, k === 'all', k === 'all' ? '' : k, true); });
  }
  // from: started from the Flashcards page, which the end screen goes back to.
  function cards(id, all, kind = '', from = false) {
    const l = id && byId(id); let deck = shuffle(only(all ? allCards(id) : due(id), kind)).slice(0, all || l ? undefined : 20), done = 0;
    const total = deck.length, title = l ? l.title : SUB[id] ? T(`${SUB[id].full} flashcards`, `Cartes : ${SUB[id].full}`) : TERMS[id] ? T(`Flashcards: ${TERMS[id]}`, `Cartes : ${TERMS[id]}`) : isOwn(id) ? esc(id.slice(4)) || T('My own cards', 'Mes propres cartes') : T('Today\'s flashcards', 'Cartes du jour');
    const step = () => {
      nav(id ? null : 'cards');
      if (!deck.length) {
        keys = null;
        const left = only(due(id), kind).length;
        main.innerHTML = `<div class="practice"><h1>${total ? T('Session finished', 'Séance terminée') : T('Nothing due', 'Rien à revoir')}</h1><p class="lead">${total ? T(`You reviewed ${total} cards. `, `Vous avez révisé ${total} cartes. `) : ''}${left ? T(`${left} more are due.`, `${left} autres sont à revoir.`) : T('The next cards will appear when they are due.', 'Les prochaines cartes apparaîtront quand elles seront à revoir.')}</p>
          <div class="row">${left ? `<button class="primary" id="more">${T('Keep going', 'Continuer')}</button>` : ''}<button id="all">${T('Review all cards anyway', 'Réviser toutes les cartes quand même')}</button><a class="btn" href="#${from ? 'cards' : isOwn(id) ? 'own' : 'home'}">${from ? T('Flashcards', 'Cartes mémoire') : isOwn(id) ? T('My own cards', 'Mes propres cartes') : T('Overview', 'Accueil')}</a></div></div>`;
        if (from) main.querySelector('a.btn').onclick = e => { e.preventDefault(); cardsHome(); };
        if ($('#more')) $('#more').onclick = () => cards(id, false, kind, from); $('#all').onclick = () => cards(id, true, kind, from); return;
      }
      const c = deck[0];
      main.innerHTML = `<div class="practice" data-system="${c.l.system}"><p class="note">${badge('cards')}${title} : ${T(`${done} of ${total} learned in this session`, `${done} sur ${total} apprises pendant cette séance`)}</p><div class="meter"><i style="width:${done / total * 100}%"></i></div>
        <div class="card" aria-live="polite"><p class="q">${c.q}</p>${c.o ? '' : `<p class="a" hidden>${c.a}</p>`}</div>
        ${c.o ? `<div class="opts">${(c.pick = shuffle([c.a, ...c.o])).map((t, k) => `<button><kbd>${k + 1}</kbd><span>${t}</span></button>`).join('')}</div><div class="row" id="ask" hidden></div>` : `<div class="row" id="ask"><button class="primary">${T('Show answer', 'Voir la réponse')}</button><span class="note">${T('or press Space', 'ou appuyez sur Espace')}</span></div>`}
        <div class="row" id="rate" hidden><button>${T('1. I did not know', '1. Je ne savais pas')}</button><button class="primary">${T('2. I knew it', '2. Je savais')}</button></div>
        <p class="note">${c.o ? T('Choose the right answer. From', 'Choisissez la bonne réponse. Tiré de') : T('Say the answer out loud before you look. From', 'Dites la réponse à voix haute avant de regarder. Tiré de')} : ${c.l.title}</p></div>`;
      const show = () => { main.querySelector('.a').hidden = false; $('#ask').hidden = true; $('#rate').hidden = false; $('#rate .primary').focus(); };
      const rate = ok => {
        const box = ok ? Math.min((S.cards[c.key]?.box || 0) + 1, WAIT.length - 1) : 0;
        S.cards[c.key] = { box, due: Date.now() + WAIT[box] * DAY, t: Date.now() }; save();
        deck.shift(); if (ok) done++; else deck.splice(Math.min(3, deck.length), 0, c);
        step();
      };
      const [no, yes] = main.querySelectorAll('#rate button'); no.onclick = () => rate(false); yes.onclick = () => rate(true);
      if (c.o) { // 4 choices: picking one shows the right answer, then Next rates the card
        const bs = [...main.querySelectorAll('.opts button')];
        let picked = null;
        const choose = k => {
          if (picked !== null) return; picked = c.pick[k] === c.a;
          bs.forEach((x, j) => { x.disabled = true; if (c.pick[j] === c.a) x.classList.add('right'); });
          if (!picked) bs[k].classList.add('wrong');
          $('#ask').hidden = false;
          $('#ask').innerHTML = `<b>${picked ? T('Correct.', 'Juste.') : T('Not quite.', 'Pas tout à fait.')}</b><button class="primary">${T('Next', 'Suivante')}</button>`;
          const next = $('#ask button'); next.onclick = () => rate(picked); next.focus();
        };
        bs.forEach((b, k) => b.onclick = () => choose(k));
        keys = e => {
          if (e.target.matches('input, textarea, select')) return;
          if (picked === null && /^[1-4]$/.test(e.key)) choose(+e.key - 1);
        };
        return;
      }
      $('#ask button').onclick = show;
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
  let topic = '', filter = '', mcOn = false;
  function ownPage(say = '', undo) {
    const all = own.get(), topics = [...new Set(all.map(c => c.s))].sort((a, b) => a.localeCompare(b)), n = due('own').length;
    if (!topics.includes(filter)) filter = '';
    const many = k => T(`${k} card${k === 1 ? '' : 's'}`, `${k} carte${k > 1 ? 's' : ''}`), shown = all.filter(c => !filter || c.s === filter).reverse();
    main.innerHTML = `<div class="own">${typedTitle('own')}<p class="lead">${T('Add questions from any course. They come back for review just before you forget them.', 'Ajoutez des questions de n’importe quel cours. Elles reviennent en révision juste avant que vous les oubliiez.')}</p>
      ${all.length ? `<div class="row"><a class="btn primary" href="#cards-own">${T(`Review my cards (${n} due)`, `Réviser mes cartes (${n} à revoir)`)}</a></div>` : ''}
      <p id="say" role="status">${say}</p>${undo ? `<button id="undo">${T('Undo', 'Annuler')}</button>` : ''}
      <section class="panel"><h2>${T('Add cards', 'Ajouter des cartes')}</h2>
        <label>${T('Subject or topic', 'Matière ou sujet')}<input id="topic" list="topics" maxlength="60" autocomplete="off" value="${esc(topic)}"></label><datalist id="topics">${topics.map(t => `<option value="${esc(t)}">`).join('')}</datalist>
        <form id="one"><label>Question<textarea id="q" rows="2"></textarea></label>
          <label class="tick"><input type="checkbox" id="mc"> ${T('4 choices (one right answer, three wrong ones)', '4 choix (une bonne réponse, trois fausses)')}</label>
          <label><span id="alabel">${T('Answer', 'Réponse')}</span><textarea id="a" rows="3"></textarea></label>
          <div id="wrongs" hidden>${[1, 2, 3].map(k => `<label>${T(`Wrong answer ${k}`, `Fausse réponse ${k}`)}<input class="w" maxlength="300" autocomplete="off"></label>`).join('')}</div>
          <button class="primary">${T('Add card', 'Ajouter la carte')}</button></form>
        <details id="paste"><summary>${T('Paste many cards at once', 'Coller plusieurs cartes d’un coup')}</summary>
          <p>${T('Put one card on each line: the question, then <b>::</b>, then the answer. You can also copy a two-column table from Word or Excel.', 'Mettez une carte par ligne : la question, puis <b>::</b>, puis la réponse. Vous pouvez aussi copier un tableau à deux colonnes depuis Word ou Excel.')}</p>
          <label>${T('Cards', 'Cartes')}<textarea id="bulk" rows="8" placeholder="${T('Normal resting heart rate :: 60 to 100 per minute', 'Fréquence cardiaque normale au repos :: 60 à 100 par minute')}"></textarea></label><p class="note" id="preview" role="status"></p><button class="primary" id="addbulk" disabled>${T('Add cards', 'Ajouter les cartes')}</button></details></section>
      ${all.length ? `<section><h2>${T('Your cards', 'Vos cartes')}</h2>${topics.length > 1 ? `<label class="pick">${T('Show', 'Afficher')}<select id="filter"><option value="">${T('All topics', 'Tous les sujets')} (${all.length})</option>${topics.map(t => `<option value="${esc(t)}" ${t === filter ? 'selected' : ''}>${esc(t)} (${all.filter(c => c.s === t).length})</option>`).join('')}</select></label>` : ''}
        ${filter ? `<p><a href="${ownLink(filter)}">${T(`Review only ${esc(filter)} (${due(`own/${filter}`).length} due)`, `Réviser seulement ${esc(filter)} (${due(`own/${filter}`).length} à revoir)`)}</a></p>` : ''}
        <ul class="mine">${shown.map(c => `<li data-id="${esc(c.id)}"><div><b>${esc(c.q)}</b><p>${wrongs(c) ? `✓ ${esc(c.a)}</p><p class="note">✗ ${c.o.map(esc).join(' · ')}` : esc(c.a)}</p><span class="note">${esc(c.s)}</span></div><div class="row"><button data-edit>${T('Edit', 'Modifier')}</button><button data-del>${T('Delete', 'Supprimer')}</button></div></li>`).join('')}</ul></section>` : `<p class="note">${T('You have no cards yet.', 'Vous n’avez encore aucune carte.')}</p>`}
      <section class="panel"><h2>${T('Backup and other devices', 'Sauvegarde et autres appareils')}</h2><p>${T('Your cards are saved only in this browser. They are not published on the website, and clearing your browser data deletes them. Save a backup file, then open it on your phone or another computer.', 'Vos cartes sont enregistrées uniquement dans ce navigateur. Elles ne sont pas publiées sur le site, et effacer les données du navigateur les supprime. Enregistrez un fichier de sauvegarde, puis ouvrez-le sur votre téléphone ou un autre ordinateur.')}</p>
        <div class="row"><button id="export" ${own.get().length ? '' : 'disabled'}>${T('Save backup file', 'Enregistrer une sauvegarde')}</button><label class="btn">${T('Open backup file', 'Ouvrir une sauvegarde')}<input id="import" type="file" accept=".json,application/json"></label></div></section></div>`;
    const commit = (v, text, back) => { const ok = own.put(v); ownPage(ok ? text : T('This browser could not save the change. Its storage may be full or blocked.', 'Ce navigateur n’a pas pu enregistrer la modification. Son stockage est peut-être plein ou bloqué.'), ok && back); nav('own'); return ok; };
    const named = () => topic.trim() || T('My cards', 'Mes cartes');
    $('#topic').oninput = e => { topic = e.target.value; };
    const mcSet = on => { $('#wrongs').hidden = !on; $('#alabel').textContent = on ? T('Right answer', 'Bonne réponse') : T('Answer', 'Réponse'); };
    $('#mc').checked = mcOn; mcSet(mcOn);
    $('#mc').onchange = e => { mcOn = e.target.checked; mcSet(mcOn); };
    $('#one').onsubmit = e => {
      e.preventDefault(); const q = $('#q').value.trim(), a = $('#a').value.trim(), ws = [...main.querySelectorAll('#wrongs .w')], o = ws.map(x => x.value.trim());
      if (!q || !a) { $('#say').textContent = T('Write both a question and an answer.', 'Écrivez une question et une réponse.'); (q ? $('#a') : $('#q')).focus(); return; }
      if (mcOn && o.some(x => !x)) { $('#say').textContent = T('Write the three wrong answers.', 'Écrivez les trois fausses réponses.'); ws[o.findIndex(x => !x)].focus(); return; }
      if (mcOn && new Set([a, ...o].map(x => x.toLowerCase())).size < 4) { $('#say').textContent = T('The four choices must all be different.', 'Les quatre choix doivent être tous différents.'); return; }
      if (commit([...own.get(), { id: newId(), s: named(), q, a, ...(mcOn ? { o } : {}) }], T(`Card added to ${esc(named())}.`, `Carte ajoutée à ${esc(named())}.`))) $('#q').focus(); else { $('#q').value = q; $('#a').value = a; o.forEach((x, k) => { main.querySelectorAll('#wrongs .w')[k].value = x; }); }
    };
    $('#bulk').oninput = () => {
      const { good, bad } = readLines($('#bulk').value);
      $('#preview').textContent = good.length || bad.length ? T(`${many(good.length)} ready.${bad.length ? ` ${bad.length} line${bad.length === 1 ? ' has' : 's have'} no answer, for example: ${bad[0].slice(0, 60)}` : ''}`, `${many(good.length)} prête${good.length > 1 ? 's' : ''}.${bad.length ? ` ${bad.length} ligne${bad.length > 1 ? 's n’ont' : ' n’a'} pas de réponse, par exemple : ${bad[0].slice(0, 60)}` : ''}`) : '';
      $('#addbulk').disabled = !good.length; $('#addbulk').textContent = good.length ? T(`Add ${many(good.length)}`, `Ajouter ${many(good.length)}`) : T('Add cards', 'Ajouter les cartes');
    };
    $('#addbulk').onclick = () => {
      const text = $('#bulk').value, { good, bad } = readLines(text);
      const ok = commit([...own.get(), ...good.map(c => ({ id: newId(), s: named(), ...c }))], T(`${many(good.length)} added to ${esc(named())}.${bad.length ? ' The lines without an answer are still in the box.' : ''}`, `${many(good.length)} ajoutée${good.length > 1 ? 's' : ''} à ${esc(named())}.${bad.length ? ' Les lignes sans réponse sont restées dans la zone.' : ''}`));
      if (!ok || bad.length) { $('#paste').open = true; $('#bulk').value = ok ? bad.join('\n') : text; $('#bulk').oninput(); }
    };
    if ($('#filter')) $('#filter').onchange = e => { filter = e.target.value; ownPage(); $('#filter').focus(); };
    if (undo) $('#undo').onclick = () => { const v = own.get(); v.splice(undo.i, 0, undo.c); commit(v, T('Card restored.', 'Carte restaurée.')); };
    main.querySelectorAll('.mine li').forEach(li => {
      const id = li.dataset.id;
      li.querySelector('[data-del]').onclick = () => { const v = own.get(), i = v.findIndex(c => c.id === id); if (i < 0) return ownPage(); const [c] = v.splice(i, 1); if (commit(v, T('Card deleted.', 'Carte supprimée.'), { i, c })) $('#undo').focus(); };
      li.querySelector('[data-edit]').onclick = () => {
        const c = own.get().find(c => c.id === id); if (!c) return ownPage();
        li.innerHTML = `<form><label>${T('Topic', 'Sujet')}<input maxlength="60" value="${esc(c.s)}"></label><label>Question<textarea rows="2">${esc(c.q)}</textarea></label><label>${wrongs(c) ? T('Right answer', 'Bonne réponse') : T('Answer', 'Réponse')}<textarea rows="3">${esc(c.a)}</textarea></label>${wrongs(c) ? c.o.map((x, k) => `<label>${T(`Wrong answer ${k + 1}`, `Fausse réponse ${k + 1}`)}<input class="w" maxlength="300" value="${esc(x)}"></label>`).join('') : ''}<div class="row"><button class="primary">${T('Save', 'Enregistrer')}</button><button type="button">${T('Cancel', 'Annuler')}</button></div></form>`;
        const [q, a] = li.querySelectorAll('textarea'), s = li.querySelector('input'), ws = [...li.querySelectorAll('.w')]; q.focus();
        li.querySelector('[type=button]').onclick = () => ownPage();
        li.querySelector('form').onsubmit = e => {
          e.preventDefault(); if (!q.value.trim() || !a.value.trim()) return (q.value.trim() ? a : q).focus();
          const o = ws.map(w => w.value.trim()); if (o.some(x => !x)) return ws[o.findIndex(x => !x)].focus();
          commit(own.get().map(x => x.id === id ? { ...x, s: s.value.trim() || T('My cards', 'Mes cartes'), q: q.value.trim(), a: a.value.trim(), ...(ws.length ? { o } : {}) } : x), T('Card saved.', 'Carte enregistrée.'));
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
        const v = own.get(), have = new Set(v.map(c => c.id)), add = d.cards.filter(c => c && text(c.id) && text(c.q) && text(c.a) && !have.has(c.id) && have.add(c.id)).map(c => ({ id: c.id, s: text(c.s) || T('My cards', 'Mes cartes'), q: c.q, a: c.a, ...(wrongs(c) ? { o: c.o } : {}) }));
        commit([...v, ...add], add.length ? T(`${many(add.length)} added from the backup.`, `${many(add.length)} ajoutée${add.length > 1 ? 's' : ''} depuis la sauvegarde.`) : T('Every card in this backup is already here.', 'Toutes les cartes de cette sauvegarde sont déjà là.'));
      } catch { $('#say').textContent = T('This is not a backup file from this page.', 'Ce n’est pas un fichier de sauvegarde de cette page.'); scrollTo(0, 0); }
    };
  }

  /* ---------- Lecturer list and search ---------- */
  function checks() {
    main.innerHTML = `<div class="prose">${typedTitle('checks')}<p class="lead">${T('Points where the course material differs from standard textbooks. Bring this list to class and confirm which version the exam expects.', 'Points où le cours diffère des manuels de référence. Apportez cette liste en cours et confirmez la version attendue à l’examen.')}</p>${L.filter(l => l.checks.length).map(l => `<section class="group" data-system="${l.system}"><h2>${l.title}</h2>${l.checks.map(checkBox(l)).join('')}</section>`).join('')}</div>`;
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
    return [...m.values()].sort((a, b) => a.term.localeCompare(b.term, LANG, { sensitivity: 'base' }));
  })();
  const prep = x => ({ ...x, H: fold(x.h), T: fold(x.t), S: fold(x.l.title) });
  const index = [...L.flatMap(l => [{ k: 'Lesson', l, h: l.title, t: l.goal }, ...l.sections.map((s, i) => ({ k: 'Section', l, i, h: strip_(s.h), t: strip_(s.html) })), ...l.cards.map(c => ({ k: 'Flashcard', l, h: strip_(c[0]), t: strip_(c[1]) }))]),
    ...WORDS.map(x => ({ k: 'Key word', term: 1, l: x.at[0].l, i: x.at[0].i, h: x.term, t: x.at[0].ctx }))].map(prep);
  const KIND = { Lesson: T('Lesson', 'Leçon'), Section: 'Section', Flashcard: T('Flashcard', 'Carte'), 'Key word': T('Key word', 'Mot clé'), 'My card': T('My card', 'Ma carte') };
  const TYPE = { Flashcard: 'cards', 'Key word': 'words', 'My card': 'own' }; // a lesson or section has the type of its lesson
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
    const chips = [['', T('All', 'Tout'), all.length], ...names.filter(s => per[s]).map(s => [s, SUB[s].full, per[s]]), ...(per.own ? [['own', T('My own cards', 'Mes propres cartes'), per.own]] : [])];
    main.innerHTML = `<div class="prose search"><h1>${T(`Results for “${esc(v)}”`, `Résultats pour « ${esc(v)} »`)}</h1>
      ${all.length ? `<div class="pick filters" role="group" aria-label="${T('Show results from', 'Afficher les résultats de')}">${chips.map(([k, t, n]) => `<button data-in="${k}" aria-pressed="${k === searchIn}">${t} <b>${n}</b></button>`).join('')}</div><p class="note">${T('Press Enter to open the first result. Words are found in lessons, flashcards and key words.', 'Appuyez sur Entrée pour ouvrir le premier résultat. La recherche couvre les leçons, les cartes et les mots clés.')}</p>`
        : `<p class="lead">${T('Nothing found. Try a shorter word, such as “stress” or “kidney”, or browse the <a href="#words">key words</a>.', 'Aucun résultat. Essayez un mot plus court, comme « stress » ou « rein », ou parcourez les <a href="#words">mots clés</a>.')}</p>`}
      <ul class="hits">${hits.map(x => {
        const w = words.find(w => x.T.includes(w)), p = w ? Math.max(0, x.T.indexOf(w) - 70) : 0;
        return `<li data-system="${x.l.system}">${badge(TYPE[x.k] || kindOf(x.l), x.k === 'Lesson' ? '' : KIND[x.k])} <a href="${href(x)}">${hl(x.h)}</a><br><span class="note">${x.own ? T('My own cards', 'Mes propres cartes') : `${SUB[x.l.subject].full}: ${x.l.title}`}</span>${x.t ? `<br>${p ? '…' : ''}${hl(x.t.slice(p, p + 200))}${x.t.length > p + 200 ? '…' : ''}` : ''}</li>`;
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
  $('#search').oninput = e => { const v = e.target.value.trim(); keys = null; onscroll = null; if (v.length > 1) { main.removeAttribute('data-system'); main.removeAttribute('data-kind'); $('#kinds').hidden = true; search(v); } else if (!v) route(); };
  $('#search').onkeydown = e => {
    if (e.key === 'Enter') { const a = main.querySelector('.hits a'); if (a) { e.preventDefault(); e.target.blur(); a.click(); } }
    else if (e.key === 'Escape') { e.target.value = ''; route(); }
  };

  function words(s) {
    const list = WORDS.filter(x => !s || x.at.some(a => a.l.subject === s));
    main.innerHTML = `<div class="prose words">${typedTitle('words')}<p class="lead">${T('Every term in bold in the lessons, from A to Z. Open one to read it in context and jump to its lesson.', 'Tous les termes en gras des leçons, de A à Z. Ouvrez-en un pour le lire dans son contexte et aller à sa leçon.')}</p>
      ${s ? '' : `<div class="pick filters" role="group" aria-label="${T('Subject', 'Matière')}"><a class="btn" href="#words" aria-current="page">${T('All', 'Tous')}</a>${ORDER[term].filter(n => of(n).length).map(n => `<a class="btn" href="#words-${n}">${SUB[n].name}</a>`).join('')}</div>`}
      <label class="wf"><span class="sr">${T('Filter key words', 'Filtrer les mots clés')}</span><input type="search" placeholder="${T(`Filter ${list.length} key words`, `Filtrer ${list.length} mots clés`)}" autocomplete="off"></label>
      <p class="az" aria-label="${T('Jump to a letter', 'Aller à une lettre')}"></p><div id="wl"></div></div>`;
    const draw = q => {
      const f = fold(q.trim()), by = {};
      for (const x of list) if (!f || fold(x.term).includes(f)) { const c = fold(x.term)[0].toUpperCase(); (by[/[A-Z]/.test(c) ? c : '#'] ||= []).push(x); }
      const where = x => [...new Set(x.at.map(a => SUB[a.l.subject].full))].join(', ');
      $('#wl').innerHTML = Object.keys(by).length ? Object.entries(by).map(([c, xs]) => `<section id="w-${c}"><h2>${c}</h2>${xs.map(x => `<details><summary>${esc(x.term)} <span class="note">${where(x)}</span></summary>${x.at.map(a => `<p>${esc(a.ctx)} <a href="#lesson-${a.l.id}-s${a.i}" data-w="${esc(fold(x.term))}">${a.l.title}</a></p>`).join('')}</details>`).join('')}</section>`).join('') : `<p>${T('No key word matches.', 'Aucun mot clé ne correspond.')}</p>`;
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
    main.innerHTML = `<div class="prose sheet">${typedTitle('review', `${T('Revision sheet', 'Fiche de révision')} : ${SUB[s].full}`)}
      <p class="lead">${T('The key points, numbers and questions of every lesson on one page. Hide the answers to test yourself, then tap an answer to see it.', 'Les points clés, les chiffres et les questions de toutes les leçons sur une page. Masquez les réponses pour vous tester, puis touchez une réponse pour la voir.')}</p>
      <div class="row"><button id="hide" aria-pressed="false">${T('Hide answers', 'Masquer les réponses')}</button><button id="print">${T('Print', 'Imprimer')}</button><a class="btn" href="#cards-${s}">${T('Flashcards', 'Cartes mémoire')}</a></div>` +
      of(s).map(l => `<section class="group" data-system="${l.system}"><h2><a href="#lesson-${l.id}">${l.title}</a></h2>
        ${keyPoints(l).map(k => `<div class="key">${k}</div>`).join('')}
        ${l.numbers.length ? `<dl class="numbers">${l.numbers.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}
        <dl class="qa">${l.cards.map(([q, a]) => `<dt>${q}</dt><dd tabindex="0">${a}</dd>`).join('')}</dl></section>`).join('') + '</div>';
    $('#print').onclick = () => print();
    $('#hide').onclick = e => { const on = main.classList.toggle('noanswers'); e.target.setAttribute('aria-pressed', on); e.target.textContent = on ? T('Show answers', 'Afficher les réponses') : T('Hide answers', 'Masquer les réponses'); main.querySelectorAll('.qa dd').forEach(d => d.classList.remove('show')); };
    main.querySelectorAll('.qa dd').forEach(d => d.onclick = d.onkeydown = e => { if (e.type === 'click' || e.key === 'Enter' || e.key === ' ') { e.preventDefault?.(); d.classList.toggle('show'); } });
  }

  /* ---------- My notes: the reader's own PDFs ---------- */
  const loadNotes = () => NOTES.list().then(v => { notes = v; }, () => { notes = []; });
  // s: a subject made of the reader's own notes ("notes": true in subjects.js). Without it, the page lists every PDF.
  function notesPage(say = '', s = '') {
    const mine = s ? notesOf(s) : notes, others = s ? notes.filter(x => !SUB[x.subject]) : [];
    main.innerHTML = `<div class="own">${s ? `<p class="crumb">${TERMS[SUB[s].term]}</p>` : ''}${typedTitle('notes', s ? SUB[s].name : '')}<p class="lead">${s ? SUB[s].about : T('Read your own PDF notes here, next to your lessons.', 'Lisez ici vos propres notes en PDF, à côté de vos leçons.')}</p><p id="say" role="status">${say}</p>
      ${mine.length ? `<ul class="mine">${mine.map(x => `<li data-id="${x.id}"><div><b><a href="#notes-${x.id}">${esc(x.name)}</a></b><p>${[x.pages && `${x.pages} pages`, x.marks.length && T(`${x.marks.length} lectures`, `${x.marks.length} cours`)].filter(Boolean).join(', ')}</p></div><div class="row"><button data-del>${T('Remove', 'Retirer')}</button></div></li>`).join('')}</ul>` : ''}
      ${others.length ? `<h2>${T('Already in My notes', 'Déjà dans Mes notes')}</h2><ul class="mine">${others.map(x => `<li data-id="${x.id}"><div><b>${esc(x.name)}</b></div><div class="row"><button data-move>${T(`Move to ${SUB[s].name}`, `Déplacer vers ${SUB[s].name}`)}</button></div></li>`).join('')}</ul>` : ''}
      ${s ? `<div class="row"><a class="btn" href="#own" id="mcard">${T('Write a card', 'Écrire une carte')}</a>${ownCards(`own/${SUB[s].name}`).length ? `<a class="btn" href="${ownLink(SUB[s].name)}">${T('Review my cards', 'Réviser mes cartes')}</a>` : ''}</div>` : ''}
      <form class="panel" id="addnote"><h2>${T('Add notes', 'Ajouter des notes')}</h2><label>${s ? T('Name', 'Nom') : T('Course name', 'Nom du cours')}<input id="nname" maxlength="60" autocomplete="off" placeholder="${s ? T('All lectures', 'Tous les cours') : T('My course', 'Mon cours')}"></label><label>${T('PDF file', 'Fichier PDF')}<input id="nfile" type="file" accept=".pdf,application/pdf"></label><button class="primary">${T('Add', 'Ajouter')}</button>
        <p class="note">${T('The file is saved only in this browser. It is not uploaded and other visitors cannot see it. Clearing your browser data removes it from here, so keep the original. Add it once on each device.', 'Le fichier est enregistré uniquement dans ce navigateur. Il n’est pas envoyé en ligne et les autres visiteurs ne peuvent pas le voir. Effacer les données du navigateur le supprime d’ici : gardez l’original. Ajoutez-le une fois sur chaque appareil.')}</p></form></div>`;
    $('#addnote').onsubmit = async e => {
      e.preventDefault(); const f = $('#nfile').files[0], b = e.target.querySelector('button');
      if (!f) { $('#say').textContent = T('Choose a PDF file first.', 'Choisissez d’abord un fichier PDF.'); $('#nfile').focus(); return; }
      b.disabled = true; $('#say').textContent = T('Adding your notes…', 'Ajout de vos notes…');
      try { const x = await NOTES.add(f, $('#nname').value.trim() || f.name.replace(/\.pdf$/i, ''), s); await loadNotes(); location.hash = `notes-${x.id}`; }
      catch (err) { b.disabled = false; $('#say').textContent = err.message === 'not a PDF' ? T('This file is not a PDF. Save it as a PDF first.', 'Ce fichier n’est pas un PDF. Enregistrez-le d’abord en PDF.') : T('This browser could not save the file. Its storage may be full or blocked (private window).', 'Ce navigateur n’a pas pu enregistrer le fichier. Son stockage est peut-être plein ou bloqué (fenêtre privée).'); }
    };
    main.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => {
      const x = notes.find(n => n.id === b.closest('li').dataset.id);
      if (!confirm(T(`Remove "${x.name}" from this browser? Your original file is not changed.`, `Retirer « ${x.name} » de ce navigateur ? Votre fichier d’origine n’est pas modifié.`))) return;
      await NOTES.remove(x.id); await loadNotes(); nav(s || 'notes'); notesPage(T(`${esc(x.name)} was removed.`, `${esc(x.name)} a été retiré.`), s);
    });
    main.querySelectorAll('[data-move]').forEach(b => b.onclick = async () => {
      const x = notes.find(n => n.id === b.closest('li').dataset.id);
      await NOTES.save({ ...x, subject: s }); await loadNotes(); nav(s); notesPage(T(`${esc(x.name)} is now in ${SUB[s].name}.`, `${esc(x.name)} est maintenant dans ${SUB[s].name}.`), s);
    });
    if (s) $('#mcard').onclick = () => { topic = SUB[s].name; };
  }
  let noteUrl = '';
  async function noteReader(id) {
    const x = notes.find(n => n.id === id), hash = location.hash; if (!x) { notesPage(T('These notes are not on this device. Add the PDF below.', 'Ces notes ne sont pas sur cet appareil. Ajoutez le PDF ci-dessous.')); return; }
    main.innerHTML = `<p class="note">${T('Opening your notes…', 'Ouverture de vos notes…')}</p>`;
    const blob = await NOTES.file(id).catch(() => null); if (location.hash !== hash) return;
    if (!blob) { notesPage(T('The file could not be opened. Remove it and add it again.', 'Le fichier n’a pas pu être ouvert. Retirez-le et ajoutez-le à nouveau.')); return; }
    URL.revokeObjectURL(noteUrl); noteUrl = URL.createObjectURL(blob);
    const touch = matchMedia('(pointer:coarse)').matches || navigator.pdfViewerEnabled === false; // phones show only the first page, or nothing, inside a web page
    const marks = x.marks, cur = () => { let i = -1; marks.forEach((m, k) => { if (m.p <= x.page) i = k; }); return i; };
    main.innerHTML = `<div class="own reader">${SUB[x.subject] ? `<p class="crumb">${TERMS[SUB[x.subject].term]} / <a href="#${x.subject}">${SUB[x.subject].name}</a></p>` : ''}<h1>${esc(x.name)}</h1>
      <div class="row">${marks.length ? `<label class="pick">${T('Lecture', 'Cours')}<select id="nlec">${marks[0].p > 1 ? `<option value="-1">${T('Start', 'Début')}</option>` : ''}${marks.map((m, i) => `<option value="${i}">${i + 1}. ${esc(m.t)}</option>`).join('')}</select></label>` : ''}<label class="npage">Page${x.pages ? T(` of ${x.pages}`, ` sur ${x.pages}`) : ''}<input id="npage" type="number" inputmode="numeric" min="1" ${x.pages ? `max="${x.pages}"` : ''}></label></div>
      <div class="row">${marks.length ? `<button id="nprev">${T('Previous lecture', 'Cours précédent')}</button><button id="nnext">${T('Next lecture', 'Cours suivant')}</button>` : ''}<a class="btn ${touch ? 'primary' : ''}" id="nopen" target="_blank" rel="noopener">${touch ? T('Open the PDF', 'Ouvrir le PDF') : T('Open in a new tab', 'Ouvrir dans un nouvel onglet')}</a><button id="ncard">${T('Write a card', 'Écrire une carte')}</button></div>
      ${touch ? `<p class="note">${T('On a phone or tablet the PDF opens in its own viewer. If it starts at page 1, go to the page number shown above.', 'Sur téléphone ou tablette, le PDF s’ouvre dans sa propre visionneuse. S’il commence à la page 1, allez au numéro de page indiqué ci-dessus.')}</p>` : '<div id="nframe"></div>'}</div>`;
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
    subject = l ? l.subject : SUB[id] ? id : SUB[p] ? p : p === 'atlas' && DR[id] ? DR[id].l.subject : p === 'notes' && notes.find(n => n.id === id)?.subject || null;
    kind = p === 'lesson' && l ? kindOf(l) : SUB[p] && !SUB[p].notes ? kindsOf(p).includes(id) ? id : kindsOf(p)[0] : { cards: 'cards', quiz: 'quiz', atlas: 'pictures', words: 'words', sheet: 'review', own: 'own', notes: 'notes', checks: 'checks' }[p] || '';
    main.dataset.kind = kind; $('#kinds').classList.toggle('deep', p === 'lesson' || p === 'cards' || p === 'quiz' || !!DR[id]);
    setTerm(termOf(subject || (TERMS[id] ? id : '')));
    nav(p === 'notes' && id ? `notes-${id}` : p === 'lesson' ? `lesson-${id}` : subject && p !== subject ? null : p === 'atlas' || p === 'words' ? p : id ? null : p || ''); kindBar(); scrollTo(0, 0);
    document.title = `${p === 'words' ? T('Key words', 'Mots clés') : p === 'sheet' ? `${T('Revision sheet', 'Fiche de révision')} : ${SUB[id] ? SUB[id].full : ''}` : p === 'atlas' ? T('Pictures', 'Images') : p === 'own' || isOwn(id) ? T('My own cards', 'Mes propres cartes') : p === 'notes' ? T('My notes', 'Mes notes') : p === 'settings' ? T('Settings', 'Réglages') : l ? l.title : SUB[id] || SUB[p] ? (SUB[id] || SUB[p]).full : TERMS[id] ? TERMS[id] : T('Medicine: years 1 and 2', 'Médecine : années 1 et 2')}`;
    if (SUB[id]?.notes) subjectPage(id); else if (p === 'lesson' && l) { lesson(l, at); glow(); } else if (p === 'quiz') quiz((l || SUB[id] || TERMS[id]) && id); else if (p === 'cards' && !id) cardsHome(); else if (p === 'cards') cards((l || SUB[id] || TERMS[id] || isOwn(id)) && id); else if (p === 'settings') settings(); else if (p === 'checks') checks(); else if (p === 'own') ownPage(); else if (p === 'notes') id ? noteReader(id) : notesPage(); else if (p === 'atlas') atlas(id); else if (p === 'words') words(SUB[id] ? id : ''); else if (p === 'sheet' && SUB[id]) sheet(id); else if (SUB[p]) subjectPage(p); else home();
  }
  addEventListener('hashchange', () => { $('#search').value = ''; route(); });
  // A session started from the Flashcards page keeps #cards: the Cards links then go back to that page.
  document.addEventListener('click', e => { if (location.hash === '#cards' && e.target.closest('a[href="#cards"]')) { e.preventDefault(); closeMenu(); cardsHome(); } });
  $('.skip').onclick = e => { e.preventDefault(); main.focus(); };
  route();
  loadNotes().then(() => { if (!notes.length) return; if (/^#notes/.test(location.hash) || SUB[here]?.notes || here === '' && !$('#search').value) route(); else nav(here); });
  startAccounts({
    get: () => S,
    put: p => { S = { ...p, theme: S.theme }; store(); if (here === '' && !$('#search').value) { const y = scrollY; home(); scrollTo(0, y); } nav(here); },
    status: v => { synced = v; syncNote(); },
    onUser: u => { who = u; syncNote(); }
  }).then(a => { if (!a) return; acc = a; changed = a.changed; syncNote(); });
})();
