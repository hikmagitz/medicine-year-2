// Checks the content before publishing: npm test
import fs from 'node:fs';
import { DRAWINGS, FIGS, LESSONS, SUBJECTS, WIDGETS } from '../src/content/index.js';

let bad = 0;
const ok = (test, what) => { if (!test) { bad++; console.error('FAIL', what); } };
const at = p => new URL(`../${p}`, import.meta.url);
const css = fs.readFileSync(at('src/styles.css'), 'utf8');

const groups = Object.values(SUBJECTS).flatMap(s => Object.keys(s.groups));
ok(new Set(groups).size === groups.length, 'a lesson group is used twice');
ok(new Set(LESSONS.map(l => l.id)).size === LESSONS.length, 'a lesson id is used twice');
for (const g of groups) ok((css.match(new RegExp(`--${g}:`, 'g')) || []).length === 2 && css.includes(`[data-system=${g}]`), `no colours for group ${g} (run tools/colors.py)`);
for (const l of LESSONS) {
  ok(groups.includes(l.system), `${l.id}: unknown group ${l.system}`);
  ok(!SUBJECTS[l.id], `${l.id}: same name as a subject`);
  ok(l.quiz.every(q => new Set(q.o).size === 4), `${l.id}: a question does not have 4 different options`);
  for (const s of l.sections) {
    ok(!s.widget || WIDGETS[s.widget], `${l.id}: unknown tool ${s.widget}`);
    for (const f of s.figs || []) ok(FIGS[f.f] && fs.existsSync(at(`public/${FIGS[f.f].src}`)), `${l.id}: missing picture ${f.f}`);
    for (const d of s.draw || []) ok(DRAWINGS[d], `${l.id}: unknown drawing ${d}`);
  }
}
// French versions: same number of sections, pictures, cards, questions, numbers and checks as the English lesson.
const { LESSONS_FR, SUBJECTS_FR, DRAWINGS_FR } = await import('../src/content/fr/index.js');
for (const [id, f] of Object.entries(LESSONS_FR)) {
  const l = LESSONS.find(x => x.id === id);
  if (!l) { ok(false, `fr: ${id} is not an English lesson`); continue; }
  ok(f.title && f.sections?.length === l.sections.length, `fr ${id}: ${f.sections?.length} sections, English has ${l.sections.length}`);
  for (const k of ['cards', 'quiz', 'numbers', 'checks']) ok((f[k] || []).length === l[k].length, `fr ${id}: ${(f[k] || []).length} ${k}, English has ${l[k].length}`);
  ok(!!f.goal === !!l.goal && !!f.numHead === !!l.numHead, `fr ${id}: goal or numbers heading missing`);
  (f.sections || []).forEach((s, i) => ok((s.caps || []).length === (l.sections[i]?.figs || []).length, `fr ${id} section ${i + 1}: ${(s.caps || []).length} captions for ${(l.sections[i]?.figs || []).length} pictures`));
  (f.quiz || []).forEach((q, i) => ok(new Set(q.o).size === 4, `fr ${id}: question ${i + 1} does not have 4 different options`));
}
for (const k of Object.keys(SUBJECTS_FR)) ok(SUBJECTS[k], `fr: unknown subject ${k}`);
for (const k of Object.keys(DRAWINGS_FR)) ok(DRAWINGS[k], `fr: unknown drawing ${k}`);
const y2 = LESSONS.filter(l => Object.values(SUBJECTS).some(s => s.term === 'y2s1' && s.groups[l.system]));
console.log(`French: ${y2.filter(l => LESSONS_FR[l.id]).length} of ${y2.length} Year 2 lessons translated`);
// Accounts: privacy rules and the Firebase settings file.
const rules = fs.existsSync(at('firestore.rules')) ? fs.readFileSync(at('firestore.rules'), 'utf8') : '';
ok(rules.includes('request.auth.uid == uid') && rules.includes("hasOnly(['reset', 'read', 'best', 'cards', 'missed', 't'])"), 'firestore.rules: progress must be private to its owner');
ok(rules.includes('match /profiles/{uid}') && rules.includes("hasOnly(['year', 'birth'])") && rules.includes('request.resource.data.year <= 3'), 'firestore.rules: profiles must be private to their owner');
const { FIREBASE } = await import('../src/firebase-config.js').catch(() => ({}));
ok(FIREBASE && ['apiKey', 'authDomain', 'projectId', 'appId'].every(k => typeof FIREBASE[k] === 'string'), 'src/firebase-config.js must export FIREBASE');
const { profileError } = await import('../src/profile.js').catch(() => ({}));
ok(typeof profileError === 'function', 'src/profile.js must export profileError');
if (profileError) {
  const today = new Date('2026-12-22');
  ok(profileError({ year: 2, birth: '2006-05-01' }, today) === '', 'profile: a valid profile is refused');
  ok(profileError({ year: 0, birth: '2006-05-01' }, today) === 'year' && profileError({ year: 4, birth: '2006-05-01' }, today) === 'year' && profileError({ year: 3, birth: '2006-05-01' }, today) === '', 'profile: year must be 1 to 3');
  ok(profileError({ year: 2, birth: '2015-01-01' }, today) === '' && profileError({ year: 2, birth: '1930-01-01' }, today) === '', 'profile: no age limit');
  ok(profileError({ year: 2, birth: '' }, today) === 'birth' && profileError({ year: 2, birth: '2006-05' }, today) === 'birth' && profileError({ year: 2, birth: '2006-02-30' }, today) === 'birth' && profileError({ year: 2, birth: '2026-12-23' }, today) === 'birth', 'profile: date of birth must be a full real date, not in the future');
}
const page = fs.readFileSync(at('index.html'), 'utf8');
ok(page.includes('id="account"') && page.includes('id="signin"'), 'index.html: sign-in button or dialog missing');
// Cards that existed on 2026-12-23 do not count in the "due" badge until studied (src/content/cards-before.js).
const { CARDS_BEFORE } = await import('../src/content/cards-before.js').catch(() => ({}));
ok(CARDS_BEFORE && Object.keys(CARDS_BEFORE).length > 600, 'src/content/cards-before.js missing');
for (const [id, n] of Object.entries(CARDS_BEFORE || {})) { const l = LESSONS.find(x => x.id === id); ok(l && n <= l.cards.length, `cards-before: ${id} has fewer cards than recorded (cards must only be added at the end)`); }
const count = k => LESSONS.reduce((n, l) => n + l[k].length, 0);
console.log(`${LESSONS.length} lessons, ${count('cards')} cards, ${count('quiz')} questions, ${count('checks')} checks, ${Object.keys(FIGS).length} pictures, ${bad} failures`);
process.exitCode = bad ? 1 : 0;
