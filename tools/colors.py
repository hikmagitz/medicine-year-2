# Adds a light and a dark colour for every lesson group in subjects.js that styles.css does not colour yet.
# Run from the site folder: python tools/colors.py
import json, re, colorsys
t = open('subjects.js', encoding='utf8').read()
i = t.index('window.SUBJECTS = ') + len('window.SUBJECTS = '); S = json.loads(t[i:t.index('\n};', i) + 2])
css = open('styles.css', encoding='utf8').read()
lines = css.split('\n')
li = next(k for k, l in enumerate(lines) if l.strip().startswith('--heart:#b8'))
di = next(k for k, l in enumerate(lines) if l.strip().startswith('--heart:#ff'))
ri = next(k for k, l in enumerate(lines) if l.startswith('[data-system=heart]'))
def hexc(h, l, s):
    r, g, b = colorsys.hls_to_rgb(h, l, s); return '#%02x%02x%02x' % tuple(round(x * 255) for x in (r, g, b))
HUES = [0.58, 0.02, 0.36, 0.78, 0.08, 0.48, 0.92, 0.14, 0.66, 0.28]
n = 0
for s in S.values():
    for k, g in enumerate(s['groups']):
        if re.search(r'--%s:' % re.escape(g), css): continue
        h = HUES[(n + k * 3) % len(HUES)]
        lines[li] += ' --%s:%s;' % (g, hexc(h, .30, .60))
        lines[di] += ' --%s:%s;' % (g, hexc(h, .74, .65))
        lines[ri] += ' [data-system=%s]{--accent:var(--%s)}' % (g, g)
    n += 1
open('styles.css', 'w', encoding='utf8', newline='\n').write('\n'.join(lines))
print('done')
