# Shared helpers that turn the compact lesson text format into lesson objects for the site.
# Lines inside a lesson: "# heading", "- bullet", "|! header | row |", "| table | row |", "* key point",
# "? question = answer" (flashcard), "! question = right | wrong | wrong | wrong = explanation" (quiz),
# "% name | value" (numbers to know), "$ point | the course says | textbooks say" (ask your lecturer),
# "-> lessonid" (related lesson), "> goal", "= source". Other lines are paragraphs. **text** is bold.
import re
LEGACY_HEADS = ('', 'Feature', 'Level', 'Part', 'Wall', 'Layer', 'Type', 'Source', 'Cell', 'Duct', 'Point', 'Fold', 'Organ', 'Diameter')
def inline(s):
    s = s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
    s = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)
    return re.sub(r'(?<![\w*])_(.+?)_(?!\w)', r'<i>\1</i>', s)
def section_html(lines, legacy=False):
    out, ul, tb = [], [], []
    def flush():
        if ul: out.append('<ul>' + ''.join(f'<li>{inline(x)}</li>' for x in ul) + '</ul>'); ul.clear()
        if tb:
            head = tb[0]
            has = head[0] == '!' if not legacy else (not any('**' in c for c in head[1]) and len(tb) > 1 and head[1][0] in LEGACY_HEADS)
            rows = [r[1] for r in (tb[1:] if has else tb)]
            h = '<thead><tr>' + ''.join(f'<th>{inline(c)}</th>' for c in head[1]) + '</tr></thead>' if has else ''
            out.append('<table>' + h + '<tbody>' + ''.join('<tr>' + ''.join(f'<td>{inline(c)}</td>' for c in r) + '</tr>' for r in rows) + '</tbody></table>'); tb.clear()
    for x in lines:
        if x.startswith('- '):
            if tb: flush()
            ul.append(x[2:])
        elif x.startswith('|'):
            if ul: flush()
            mark = '!' if x.startswith('|!') else ''
            tb.append((mark, [c.strip() for c in x.strip().lstrip('|!').rstrip('|').split('|')]))
        else:
            flush()
            out.append(f'<p class="key">{inline(x[2:])}</p>' if x.startswith('* ') else f'<p>{inline(x)}</p>')
    flush()
    return ''.join(out)
def parse_body(lines, where, legacy=False):
    """Returns a dict with sections, cards, quiz, numbers, checks, rel, goal, deck."""
    secs, cur, d = [], None, {'cards': [], 'quiz': [], 'numbers': [], 'checks': [], 'rel': None, 'goal': None, 'deck': None}
    for l in lines:
        if not l.strip() or l.startswith('//'): continue
        if l.startswith('# '): cur = [l[2:], []]; secs.append(cur)
        elif l.startswith('? '):
            q, a = l[2:].split(' = ', 1); d['cards'].append([inline(q), inline(a)])
        elif l.startswith('! '):
            q, o, e = l[2:].split(' = '); opts = [inline(x.strip()) for x in o.split(' | ')]
            assert len(opts) == 4 and len(set(opts)) == 4, (where, opts)
            d['quiz'].append({'q': inline(q), 'o': opts, 'e': inline(e)})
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
    assert secs and d['cards'] and d['quiz'], where
    d['sections'] = [{'h': inline(h), 'html': section_html(ls, legacy)} for h, ls in secs]
    return d
