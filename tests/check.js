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
const count = k => LESSONS.reduce((n, l) => n + l[k].length, 0);
console.log(`${LESSONS.length} lessons, ${count('cards')} cards, ${count('quiz')} questions, ${count('checks')} checks, ${Object.keys(FIGS).length} pictures, ${bad} failures`);
process.exitCode = bad ? 1 : 0;
