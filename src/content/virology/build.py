# Builds virology/content.js from virology/src/*.txt (read in name order).
# A lesson starts with "@ id | group | Title"; the body uses the format described in tools/mini.py.
# "+ picture | caption" shows a slide picture (its name is a key of figures.js) at the end of the section.
# Run from anywhere: python src/content/virology/build.py
import os, re, sys, json
here = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(here, '..', '..', '..', 'tools'))
from mini import parse_body
out = []
for f in sorted(os.listdir(os.path.join(here, 'src'))):
    if not f.endswith('.txt'): continue
    src = open(os.path.join(here, 'src', f), encoding='utf8').read()
    for b in [b for b in re.split(r'^@ ', src, flags=re.M)[1:] if b.strip()]:
        lines = [l.rstrip() for l in b.split('\n')]
        lid, sys_, title = [x.strip() for x in lines[0].split('|')]
        assert re.fullmatch(r'[a-z0-9]+', lid), lid
        d = parse_body(lines[1:], f'{f}:{lid}')
        for s in d['sections']:
            if 'caps' in s: s['figs'] = [dict(zip('fc', (x.strip() for x in c.split('|', 1)))) for c in s.pop('caps')]
        out.append({'id': lid, 'system': sys_, 'title': title, 'deck': d['deck'] or title, 'goal': d['goal'] or '', 'rel': d['rel'],
                    'sections': d['sections'], 'numbers': d['numbers'], 'checks': d['checks'], 'cards': d['cards'], 'quiz': d['quiz']})
open(os.path.join(here, 'content.js'), 'w', encoding='utf8', newline='\n').write(
    '// Built by virology/build.py from virology/src/*.txt. Edit the .txt files, not this one.\nexport default [\n' + ',\n'.join(json.dumps(l, ensure_ascii=False) for l in out) + '\n];\n')
print(len(out), 'lessons,', sum(len(l['cards']) for l in out), 'cards,', sum(len(l['quiz']) for l in out), 'quiz,', sum(len(l['checks']) for l in out), 'checks')
