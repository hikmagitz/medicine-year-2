# Builds year1/anat1.js (semester 1) and year1/anat2.js (semester 2) from the exam topic files
# a1.txt, a2.txt, a3.txt (semester 1, lists I–III) and b1.txt, b2.txt, b3.txt (semester 2).
# Each topic starts with "@ n" (its number in the official list, titles in titles.json);
# the body uses the line format described in tools/mini.py. A file may be missing while it is being written.
import glob, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(here, '..', '..', '..', '..', 'tools'))
from mini import parse_body, load_more, add_more, inline, section_html
MORE = load_more(*sorted(glob.glob(os.path.join(here, 'more-*.txt')))) # notes added from the books
CLASS = load_more(os.path.join(here, 'class.txt')) # notes from the anatomy practicals
CLASS2 = load_more(os.path.join(here, 'class-2.txt')) # notes from the year 1 lectures and practicals of 2026
# Class drawings (drawings.txt): shown in a "From class" section of each topic, with the names of the numbered parts to open
DRAWN = {}
for b in re.split(r'^@ ', open(os.path.join(here, 'drawings.txt'), encoding='utf8').read(), flags=re.M)[1:]:
    head, *ls = [l.strip() for l in b.split('\n') if l.strip()]
    pic, cap, topics = [x.strip() for x in head.split('|')]
    legend = [l.split(' = ', 1) for l in ls if not l.startswith('- ')]
    html = '<p>' + ('Name the numbered parts, then open the legend.' if legend else 'Cover the names, then say them from memory.') + '</p>'
    if legend: html += '<details class="legend"><summary>Show the legend</summary><ul>' + ''.join(f'<li>{n}: {inline(t)}</li>' for n, t in legend) + '</ul></details>'
    html += section_html([l for l in ls if l.startswith('- ')])
    for i, t in enumerate(topics.split()): # "again": the pictures page shows each drawing once
        DRAWN.setdefault(t, []).append({'h': 'From class: ' + cap[0].lower() + cap[1:], 'html': html, 'figs': [{'f': 'y1-' + pic, 'c': cap, **({'again': True} if i else {})}]})
def add_drawn(lesson):
    sec = lesson['sections']
    at = next((i for i, s in enumerate(sec) if s['h'].startswith('From ')), len(sec))
    lesson['sections'] = sec[:at] + DRAWN.pop(lesson['id'], []) + sec[at:]
TITLES = json.load(open(os.path.join(here, 'titles.json'), encoding='utf8'))
ROMAN = {'1': 'I', '2': 'II', '3': 'III'}
SEM = {'a': ('anat1', 'semester 1'), 'b': ('anat2', 'semester 2')}

def short(title):
    t = re.sub(r'\s*\(including (anastomoses and )?clinical significance\)', '', title)
    t = re.sub(r'\(including (anastomoses and )?clinical significance, ', '(', t)
    t = re.sub(r'\s*\(including clinical\s*significance of ', ' (', t)
    return t.rstrip('. ').strip()

for s, (out, label) in SEM.items():
    lessons = []
    for n in '123':
        f = os.path.join(here, f'{s}{n}.txt')
        if not os.path.exists(f): continue
        src = open(f, encoding='utf8').read()
        nums = []
        for b in [b for b in re.split(r'^@ ', src, flags=re.M) if b.strip()]:
            lines = [l.rstrip() for l in b.split('\n')]
            k = int(lines[0].strip()); nums.append(k)
            title = TITLES[s][n][k - 1]
            d = parse_body(lines[1:], f'{s}{n}:{k}')
            lessons.append({'id': f'y{s}{n}t{k:02d}', 'system': f'y{s}{n}', 'title': f'{ROMAN[n]}.{k} {short(title)}', 'topic': True,
                'deck': f'Final exam topics, {label}, list {ROMAN[n]}, topic {k}', 'goal': f'Exam topic {ROMAN[n]}.{k}: {title.rstrip(".")}.',
                'rel': d['rel'], 'sections': d['sections'], 'numbers': d['numbers'], 'checks': d['checks'], 'cards': d['cards'], 'quiz': d['quiz']})
            add_more(lessons[-1], MORE); add_more(lessons[-1], CLASS); add_more(lessons[-1], CLASS2); add_drawn(lessons[-1])
        assert nums == list(range(1, len(nums) + 1)), (s, n, nums)
        print(f'{s}{n}: {len(nums)} of {len(TITLES[s][n])} topics')
    js = f'// Built by year1/anatomy/build.py: one page per official anatomy exam topic, year 1 {label}.\nexport default [\n' + ',\n'.join(json.dumps(l, ensure_ascii=False) for l in lessons) + '\n];\n'
    open(os.path.join(here, '..', out + '.js'), 'w', encoding='utf8').write(js)
assert not MORE and not CLASS and not CLASS2 and not DRAWN, list(MORE) + list(CLASS) + list(CLASS2) + list(DRAWN)
