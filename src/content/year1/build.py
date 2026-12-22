# Builds year1/<file>.js from each year1/src/<file>.txt.
# A lesson starts with "@ id | group | Title"; the body uses the format described in tools/mini.py.
import os, re, sys, json
here = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(here, '..', '..', '..', 'tools'))
from mini import parse_body
total = [0, 0, 0]
for f in sorted(os.listdir(os.path.join(here, 'src'))):
    if not f.endswith('.txt'): continue
    src = open(os.path.join(here, 'src', f), encoding='utf8').read()
    out = []
    for b in [b for b in re.split(r'^@ ', src, flags=re.M)[1:] if b.strip()]:
        lines = [l.rstrip() for l in b.split('\n')]
        lid, sys_, title = [x.strip() for x in lines[0].split('|')]
        assert re.fullmatch(r'[a-z0-9]+', lid), lid
        d = parse_body(lines[1:], f'{f}:{lid}')
        out.append({'id': lid, 'system': sys_, 'title': title, 'deck': d['deck'] or title, 'goal': d['goal'] or '', 'rel': d['rel'],
                    'sections': d['sections'], 'numbers': d['numbers'], 'checks': d['checks'], 'cards': d['cards'], 'quiz': d['quiz']})
    name = f[:-4]
    open(os.path.join(here, name + '.js'), 'w', encoding='utf8').write(f'// Built by year1/build.py from year1/src/{f}. Edit the .txt file, not this one.\nexport default [\n' + ',\n'.join(json.dumps(l, ensure_ascii=False) for l in out) + '\n];\n')
    total[0] += len(out); total[1] += sum(len(l['cards']) for l in out); total[2] += sum(len(l['quiz']) for l in out)
    print(f'{name}: {len(out)} lessons')
print('total', total[0], 'lessons,', total[1], 'cards,', total[2], 'quiz')
