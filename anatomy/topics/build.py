# Builds anatomy/topics.js from the exam topic files ex1.txt, ex2.txt, ex3.txt.
# Format of each topic: "@ n", "# heading", "- bullet", "| table | row |", "* key point",
# "? question = answer" (flashcard), "! question = right | wrong | wrong | wrong = explanation" (quiz),
# "-> lessonid" (related lesson), other lines are paragraphs. **text** is bold.
import json, re, sys, os
here = os.path.dirname(os.path.abspath(__file__))
TITLES = json.load(open(os.path.join(here, 'titles.json'), encoding='utf8'))
ROMAN = {'1': 'I', '2': 'II', '3': 'III'}
NAMES = {'1': 'Development, microstructure, vessels and nerves', '2': 'Walls, peritoneum and digestive organs', '3': 'Urinary and genital organs, pelvis and perineum'}
LINK = {}
def inline(s):
    s = s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
    return re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)
def section_html(lines):
    out, ul, tb = [], [], []
    def flush():
        if ul: out.append('<ul>' + ''.join(f'<li>{inline(x)}</li>' for x in ul) + '</ul>'); ul.clear()
        if tb:
            head = tb[0]
            hasHead = not any('**' in c for c in head) and len(tb) > 1 and head[0] in ('', 'Feature', 'Level', 'Part', 'Wall', 'Layer', 'Type', 'Source', 'Cell', 'Duct', 'Point', 'Fold', 'Organ', 'Diameter')
            rows = tb[1:] if hasHead else tb
            h = '<thead><tr>' + ''.join(f'<th>{inline(c)}</th>' for c in head) + '</tr></thead>' if hasHead else ''
            out.append('<table>' + h + '<tbody>' + ''.join('<tr>' + ''.join(f'<td>{inline(c)}</td>' for c in r) + '</tr>' for r in rows) + '</tbody></table>'); tb.clear()
    for x in lines:
        if x.startswith('- '):
            if tb: flush()
            ul.append(x[2:])
        elif x.startswith('|'):
            if ul: flush()
            tb.append([c.strip() for c in x.strip().strip('|').split('|')])
        else:
            flush()
            out.append(f'<p class="key">{inline(x[2:])}</p>' if x.startswith('* ') else f'<p>{inline(x)}</p>')
    flush()
    return ''.join(out)
lessons = []
for n in '123':
    src = open(os.path.join(here, f'ex{n}.txt'), encoding='utf8').read()
    blocks = [b for b in re.split(r'^@ ', src, flags=re.M) if b.strip()]
    nums = []
    for b in blocks:
        lines = [l.rstrip() for l in b.split('\n')]
        k = int(lines[0].split('|')[0].strip()); nums.append(k)
        title = TITLES[n][k - 1]
        secs, cur, cards, quiz, link = [], None, [], [], None
        for l in lines[1:]:
            if not l.strip(): continue
            if l.startswith('# '): cur = [l[2:], []]; secs.append(cur)
            elif l.startswith('? '):
                q, a = l[2:].split(' = ', 1); cards.append([inline(q), inline(a)])
            elif l.startswith('! '):
                q, o, e = l[2:].split(' = '); opts = [inline(x.strip()) for x in o.split(' | ')]
                assert len(opts) == 4 and len(set(opts)) == 4, (n, k, opts)
                quiz.append({'q': inline(q), 'o': opts, 'e': inline(e)})
            elif l.startswith('-> '): link = l[3:].strip()
            else:
                if cur is None: cur = ['Key facts', []]; secs.append(cur)
                cur[1].append(l)
        assert secs and cards and quiz, (n, k)
        clin = 'clinical significance' in title.lower()
        short = re.sub(r'\s*\(including clinical significance\)', '', title).replace('(including clinical significance, ', '(').strip()
        sections = [{'h': h, 'html': section_html(ls)} for h, ls in secs]
        lessons.append({'id': f'ex{n}t{k:02d}', 'system': f'ex{n}', 'title': f'{ROMAN[n]}.{k} {short}', 'deck': f'Final exam topics, list {ROMAN[n]}, topic {k}', 'new': True, 'topic': True,
            'goal': f'Exam topic {ROMAN[n]}.{k}: {title}.', 'rel': link, 'sections': sections, 'numbers': [], 'checks': [], 'cards': cards, 'quiz': quiz})
    assert nums == list(range(1, len(TITLES[n]) + 1)), (n, nums)
js = '// Built by anatomy/topics/build.py from ex1.txt, ex2.txt and ex3.txt: one page per official exam topic.\nwindow.LESSONS.push(\n' + ',\n'.join(json.dumps(l, ensure_ascii=False) for l in lessons) + '\n);\n'
open(os.path.join(here, '..', 'topics.js'), 'w', encoding='utf8').write(js)
print(len(lessons), 'topics,', sum(len(l['cards']) for l in lessons), 'cards,', sum(len(l['quiz']) for l in lessons), 'quiz')
