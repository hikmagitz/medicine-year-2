# Builds bacteriology/content.js from bacteriology/src/*.txt (read in name order).
# A lesson starts with "@ id | group | Title"; the body uses the format described in tools/mini.py.
# Run from anywhere: python src/content/bacteriology/build.py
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
        out.append({'id': lid, 'system': sys_, 'title': title, 'deck': d['deck'] or title, 'goal': d['goal'] or '', 'rel': d['rel'],
                    'sections': d['sections'], 'numbers': d['numbers'], 'checks': d['checks'], 'cards': d['cards'], 'quiz': d['quiz']})
open(os.path.join(here, 'content.js'), 'w', encoding='utf8', newline='\n').write(
    '// Built by bacteriology/build.py from bacteriology/src/*.txt. Edit the .txt files, not this one.\nexport default [\n' + ',\n'.join(json.dumps(l, ensure_ascii=False) for l in out) + '\n];\n')
print(len(out), 'lessons,', sum(len(l['cards']) for l in out), 'cards,', sum(len(l['quiz']) for l in out), 'quiz,', sum(len(l['checks']) for l in out), 'checks')
