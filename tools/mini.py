# Shared helpers that turn the compact lesson text format into lesson objects for the site.
# Lines inside a lesson: "# heading", "- bullet", "|! header | row |", "| table | row |", "* key point",
# "? question = answer" (flashcard), "! question = right | wrong | wrong | wrong = explanation" (quiz),
# "% name | value" (numbers to know), "$ point | the course says | textbooks say" (ask your lecturer),
# "^ PG 37; WHO 46" (books used, with the page of the PDF file), "~ drawingid" (labelled drawing for this section),
# "-> lessonid" (related lesson), "> goal", "= source". Other lines are paragraphs. **text** is bold.
# Also: "1. item" (numbered list), "< <html>" (a line of HTML kept as it is), "+ caption" (caption of the section's next slide picture,
# used by the French lessons) and "%% heading" (heading of the numbers box).
import re
LEGACY_HEADS = ('', 'Feature', 'Level', 'Part', 'Wall', 'Layer', 'Type', 'Source', 'Cell', 'Duct', 'Point', 'Fold', 'Organ', 'Diameter')
BOOKS = {'PG': 'Pocket Guide to Musculoskeletal Diagnosis', 'WHO': 'WHO Manual of Diagnostic Imaging: Musculoskeletal System', 'SM': 'Sports Medicine: Just the Facts',
    'PM': 'Pain Medicine: Just the Facts', 'PMD': 'Paediatric Musculoskeletal Disease', 'PO': 'Pediatric Orthopedics for Primary Care', 'PR': 'Paediatric Radiography',
    'AS': 'The Aging Spine', 'SN': 'Screening Notes (Rehabilitation Specialist)', 'MT': 'Quick Reference Dictionary for Massage Therapy', 'TMJ': 'TMJ Disorders',
    'PN': 'Treatment of Pediatric Neurologic Disorders', 'NR': 'The Clinical Science of Neurologic Rehabilitation'}
def sources(s):
    out = []
    for x in s.split(';'):
        code, _, page = x.strip().partition(' ')
        out.append(f'<i>{BOOKS[code]}</i>' + (', p. ' + re.sub(r',(?=\d)', ', ', page) if page else ''))
    return '<p class="src">Read more: ' + '; '.join(out) + '</p>'
def inline(s):
    s = s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
    s = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)
    return re.sub(r'(?<![\w*])_(.+?)_(?!\w)', r'<i>\1</i>', s)
def section_html(lines, legacy=False):
    out, ul, tb, ol = [], [], [], []
    def flush():
        if ul: out.append('<ul>' + ''.join(f'<li>{inline(x)}</li>' for x in ul) + '</ul>'); ul.clear()
        if ol: out.append('<ol>' + ''.join(f'<li>{inline(x)}</li>' for x in ol) + '</ol>'); ol.clear()
        if tb:
            head = tb[0]
            has = head[0] == '!' if not legacy else (not any('**' in c for c in head[1]) and len(tb) > 1 and head[1][0] in LEGACY_HEADS)
            rows = [r[1] for r in (tb[1:] if has else tb)]
            h = '<thead><tr>' + ''.join(f'<th>{inline(c)}</th>' for c in head[1]) + '</tr></thead>' if has else ''
            out.append('<table>' + h + '<tbody>' + ''.join('<tr>' + ''.join(f'<td>{inline(c)}</td>' for c in r) + '</tr>' for r in rows) + '</tbody></table>'); tb.clear()
    for x in lines:
        if x.startswith('- '):
            if tb or ol: flush()
            ul.append(x[2:])
        elif re.match(r'\d+\. ', x):
            if tb or ul: flush()
            ol.append(x.split('. ', 1)[1])
        elif x.startswith('|'):
            if ul or ol: flush()
            mark = '!' if x.startswith('|!') else ''
            tb.append((mark, [c.strip() for c in x.strip().lstrip('|!').rstrip('|').split('|')]))
        else:
            flush()
            out.append(x[2:] if x.startswith('< ') else sources(x[2:]) if x.startswith('^ ') else f'<p class="key">{inline(x[2:])}</p>' if x.startswith('* ') else f'<p>{inline(x)}</p>')
    flush()
    return ''.join(out)
def parse_body(lines, where, legacy=False, extra=False):
    """Returns a dict with sections, cards, quiz, numbers, checks, rel, goal, deck."""
    secs, cur, d = [], None, {'cards': [], 'quiz': [], 'numbers': [], 'checks': [], 'rel': None, 'goal': None, 'deck': None, 'numHead': None}
    for l in lines:
        if not l.strip() or l.startswith('//'): continue
        if l.startswith('# '): cur = [l[2:], []]; secs.append(cur)
        elif l.startswith('? '):
            q, a = l[2:].split(' = ', 1); d['cards'].append([inline(q), inline(a)])
        elif l.startswith('! '):
            q, o, e = l[2:].split(' = ', 2); opts = [inline(x.strip()) for x in o.split(' | ')]
            assert len(opts) == 4 and len(set(opts)) == 4, (where, opts)
            d['quiz'].append({'q': inline(q), 'o': opts, 'e': inline(e)})
        elif l.startswith('%% '): d['numHead'] = inline(l[3:])
        elif l.startswith('% '):
            k, v = l[2:].split(' | ', 1); d['numbers'].append([inline(k), inline(v)])
        elif l.startswith('$ '):
            d['checks'].append([inline(x.strip()) for x in l[2:].split(' | ')])
        elif l.startswith('-> '): d['rel'] = l[3:].strip()
        elif l.startswith('> '): d['goal'] = inline(l[2:])
        elif l.startswith('= '): d['deck'] = l[2:].strip()
        else:
            if cur is None: cur = ['Key facts', []]; secs.append(cur)
            cur[1].append(l)
    assert extra or secs and d['cards'] and d['quiz'], where
    d['sections'] = []
    for h, ls in secs:
        s = {'h': inline(h), 'html': section_html([x for x in ls if not x.startswith(('~ ', '+ '))], legacy)}
        if any(x.startswith('+ ') for x in ls): s['caps'] = [inline(x[2:]) for x in ls if x.startswith('+ ')]
        if any(x.startswith('~ ') for x in ls): s['draw'] = [x[2:].strip() for x in ls if x.startswith('~ ')]
        d['sections'].append(s)
    return d
def load_more(*files):
    """Extra notes kept apart from the topic files: "@ lessonid", then the same line format. Returns {lesson id: parsed body}."""
    more = {}
    for f in files:
        for b in [b for b in re.split(r'^@ ', open(f, encoding='utf8').read(), flags=re.M) if b.strip() and not b.startswith('//')]:
            lines = [l.rstrip() for l in b.split('\n')]; k = lines[0].strip()
            assert k not in more, k
            # drawings listed before the first heading belong to the first section of the topic
            i = next((i for i, l in enumerate(lines) if l.startswith('# ')), len(lines))
            more[k] = parse_body([l for l in lines[1:i] if not l.startswith('~ ')] + lines[i:], k, extra=True)
            more[k]['first'] = [l[2:].strip() for l in lines[1:i] if l.startswith('~ ')]
    return more
def add_more(lesson, more):
    """Appends the extra notes to a lesson. Cards and questions only ever go at the end: saved progress counts on their order.
    Class notes are shown before the notes from the books."""
    m = more.pop(lesson['id'], None)
    if not m: return
    if m['first']: # a drawing is shown once per lesson
        old = [x for s in lesson['sections'] for x in s.get('draw', [])]
        lesson['sections'][0].setdefault('draw', []).extend(x for x in m['first'] if x not in old)
    sec = lesson['sections']
    at = next((i for i, s in enumerate(sec) if s['h'].startswith('From the books')), len(sec))
    lesson['sections'] = sec[:at] + m['sections'] + sec[at:]
    for k in ('cards', 'quiz', 'numbers', 'checks'): lesson[k] = lesson[k] + m[k]
