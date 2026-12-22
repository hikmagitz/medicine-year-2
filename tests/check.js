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
const count = k => LESSONS.reduce((n, l) => n + l[k].length, 0);
console.log(`${LESSONS.length} lessons, ${count('cards')} cards, ${count('quiz')} questions, ${count('checks')} checks, ${Object.keys(FIGS).length} pictures, ${bad} failures`);
process.exitCode = bad ? 1 : 0;
