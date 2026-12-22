# Builds fr/<subject>.js from each fr/src/<subject>.txt: the French versions of the lessons.
# A lesson starts with "@ id | Titre", where id is the id of the English lesson; the body uses the format of tools/mini.py.
# Sections, flashcards and quiz questions must be in the same order and number as in English (npm test checks this):
# pictures, drawings and saved progress are matched by their position. "+ légende" lines give the captions of the slide pictures.
# Run from anywhere: python src/content/fr/build.py
import os, re, sys, json
here = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(here, '..', '..', '..', 'tools'))
import mini
# In the French files a few inline HTML tags may be written as they are (CO<sub>2</sub>, <i>Staphylococcus</i>, <br>).
KEEP = re.compile(r'</?(?:sub|sup|br|i|em|span|u|small|abbr|code)\b[^>]*>', re.I)
plain = mini.inline
def inline(s):
    tags = []
    s = KEEP.sub(lambda m: tags.append(m.group(0)) or f'\x00{len(tags) - 1}\x00', s)
    s = plain(s)
    return re.sub(r'\x00(\d+)\x00', lambda m: tags[int(m.group(1))], s)
mini.inline = inline
total = [0, 0, 0]
for f in sorted(os.listdir(os.path.join(here, 'src'))):
    if not f.endswith('.txt'): continue
    out = {}
    for b in [b for b in re.split(r'^@ ', open(os.path.join(here, 'src', f), encoding='utf8').read(), flags=re.M)[1:] if b.strip()]:
        lines = [l.rstrip() for l in b.split('\n')]
        lid, title = [x.strip() for x in lines[0].split('|', 1)]
        assert lid not in out, (f, lid)
        d = mini.parse_body(lines[1:], f'{f}:{lid}', extra=True)
        out[lid] = {k: v for k, v in {'title': inline(title), 'goal': d['goal'], 'deck': d['deck'], 'numHead': d['numHead'], 'sections': d['sections'],
                    'cards': d['cards'], 'quiz': d['quiz'], 'numbers': d['numbers'], 'checks': d['checks']}.items() if v not in (None, [])}
    name = f[:-4]
    open(os.path.join(here, name + '.js'), 'w', encoding='utf8', newline='\n').write(
        f'// Built by fr/build.py from fr/src/{f}. Edit the .txt file, not this one.\nexport default {{\n' + ',\n'.join(f'{json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}' for k, v in out.items()) + '\n};\n')
    total[0] += len(out); total[1] += sum(len(l.get('cards', [])) for l in out.values()); total[2] += sum(len(l.get('quiz', [])) for l in out.values())
    print(f'{name}: {len(out)} lessons')
print('total', total[0], 'lessons,', total[1], 'cards,', total[2], 'quiz')
