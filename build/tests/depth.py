#!/usr/bin/env python3
r"""Is every guide as deep as the precalculus guides, and does it cover everything Khan Academy has in its lesson?

  python3 tests/depth.py                     all courses: the table, then what falls short
  python3 tests/depth.py calc3 | m2 | m2-5   one course, unit or lesson (a lesson with all its numbers)
  -v                                         every finding (without it: the first 12 of each course)
Exit code 1 if anything falls short, so it can stop a release.

PART 1, SIZE. The yardstick is the 89 precalculus guides as they were on 2026-12-25. Measured in each guide:
words (formulas count their letters and numbers, not their TeX commands; figure and animation descriptions don't count),
figures, step animations, steps, quick checks, and Check yourself questions.
 - Words are scaled to the lesson, because a lesson with four times the videos needs more guide. The line
   3,310 + 0.18 x (words in the lesson's videos and articles), at most 6,200, is the best straight line through the
   precalculus guides (least squares; 6,167 is their longest guide).
 - EACH guide must have what 9 of 10 precalculus guides have: 70% of its line, 4 figures, 3 animations, 7 steps,
   5 quick checks, 13 questions.
 - EACH COURSE must on average have what precalculus has on average: 100% of the line, 5.6 figures, 3.3 animations,
   7 quick checks, 16 questions. An average can hide a thin lesson; that is what the first rule is for.
PART 2, COVERAGE. coverage/<unit>.txt says for every video, article and practice set where its ideas are in the guide:
  @m2-5
  read: every word, 2026-12-25
  V1 Title of the video = S2 slope of the slice; S3 hold the other input still; Q4 sign of a partial
  P1 Title of the article or practice set = S5 ...
V1.. are the lesson's videos, P1.. its articles and practice sets in course order (the same codes as in plans/). After the
"=" come ideas, separated by ";": a place and a few words that name the idea. Places: S3 a step, Q7 a Check yourself
question, W everything before step 1, SP the unnumbered step "The practice set", M the summary.
Checked: every item of the lesson is there with its right title; every place exists; every word of an idea (4 or more
letters, by its first 5) really stands in that place; and there are enough ideas: one for each 500 words of the video or
article (at least 2, or 1 when it has under 250 words), for a practice set one for each of its question types.
coverage/source.json has those word counts and numbers of types. No Khan Academy text is in this repo, only counts and titles.
NOT checked, a machine can't: that the ideas are explained well, and that the reader of the sources left nothing out."""
import json, re, os, sys, statistics as st
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COURSE = json.load(open(f'{B}/../docs/data/course.json' if os.path.exists(f'{B}/../docs/data/course.json') else f'{B}/app/data/course.json'))
SRC = json.load(open(f'{B}/coverage/source.json'))
LINE = lambda words: min(6200, 3310 + .18 * words)
MIN = dict(fig=4, anim=3, step=7, quick=5, quest=13); SHARE = .70
MEAN = dict(share=1.0, fig=5.6, anim=3.3, quick=7, quest=16)
NAME = dict(words='words', share='of its line', fig='figures', anim='animations', step='steps', quick='quick checks', quest='questions')
COURSES = dict(precalc='Precalculus', calc1='Calculus 1', calc2='Calculus 2', calc3='Calculus 3')

def count(s): return len(re.findall(r"[^\W_]+(?:['’.,][^\W_]+)*", re.sub(r'\\[a-zA-Z]+|[{}\\]', ' ', s)))
def sections(t):  # guide text -> {'W':…, 'S1':…, 'SP':…, 'M':…, 'Q1':…}
    d = {}
    for i, p in enumerate(re.split(r'(?m)^## ', t)):
        a = re.match(r'Step (\d+)\.', p)
        if i == 0: d['W'] = p
        elif a: d['S' + a[1]] = p
        elif p.startswith('The practice set'): d['SP'] = p
        elif p.startswith('Summary'): d['M'] = p
        elif p.startswith('Check yourself'):
            q = re.split(r'(?m)^\*{0,2}(\d+)\.\*{0,2}\s', p)
            for n, x in zip(q[1::2], q[2::2]): d['Q' + n] = x
    return d
def measure(key):
    t = open(f'{B}/md/{key}.md', encoding='utf8').read(); s = sections(t)
    plain = re.sub(r'(?m)^(?:&#91;image|!\[|\*Diagram:).*$', '', t)
    r = dict(words=count(plain), fig=len(re.findall(r'(?m)^(?:&#91;image|!\[)', t)), anim=len(re.findall(r'(?m)^\*Diagram: Step-by-step animation', t)),
             step=sum(k[0] == 'S' and k != 'SP' for k in s), quick=len(re.findall(r'(?m)^\*{0,2}Quick check', t)), quest=sum(k[0] == 'Q' for k in s))
    r['src'] = sum(n for kind, _, n in SRC.get(key, []) if kind != 'exercise'); r['share'] = r['words'] / LINE(r['src'])
    return r, s

def record(unit):
    f = f'{B}/coverage/{unit}.txt'; out = {}; cur = None
    if not os.path.exists(f): return out
    for ln in open(f, encoding='utf8'):
        ln = ln.strip()
        if not ln or ln[0] == '#': continue
        if ln[0] == '@': cur = out.setdefault(ln[1:].strip(), dict(read='', items={})); continue
        if ln.startswith('read:'): cur['read'] = ln[5:].strip(); continue
        m = re.match(r'([VP]\d+) (.+?) = (.+)$', ln)
        if not m: cur['items'].setdefault('?', []).append(ln); continue
        cur['items'][m[1]] = (m[2].strip(), [x.strip() for x in m[3].split(';') if x.strip()])
    return out
plain = lambda s: re.sub(r'[^\w ]+', ' ', re.sub(r'\\[a-zA-Z]+|[*{}\\$]', ' ', s).lower())
def there(idea, text):  # words of the idea that the place doesn't have
    have = {w[:5] for w in plain(text).split()}
    return [w for w in plain(idea).split() if len(w) >= 4 and w[:5] not in have]
def coverage(lesson, s, rec):
    key = lesson['key']; bad = []; n = dict(items=len(lesson['items']), done=0, ideas=0)
    if key not in rec: return ['no coverage record'], n
    r = rec[key]; src = SRC.get(key, []); num = dict(V=0, P=0); seen = set()
    if not re.search(r'every word', r['read']): bad.append('the record does not say "read: every word"')
    for x in r['items'].get('?', []): bad.append(f'record line not understood: {x[:60]}')
    for it, (kind, title, size) in zip(lesson['items'], src):
        c = 'V' if kind == 'video' else 'P'; num[c] += 1; code = f'{c}{num[c]}'; seen.add(code)
        if code not in r['items']: bad.append(f'{code} “{title}” is not in the record'); continue
        t, ideas = r['items'][code]; ok = True
        if re.sub(r'\W+', '', t.lower()) != re.sub(r'\W+', '', title.lower()): bad.append(f'{code} is “{title}”, the record says “{t}”'); ok = False
        need = max(1, size) if kind == 'exercise' else 1 if size < 250 else max(2, round(size / 500))
        if len(ideas) < need: bad.append(f'{code} “{title}”: {len(ideas)} ideas, needs {need} ({size} ' + ('question types)' if kind == 'exercise' else 'words)')); ok = False
        for x in ideas:
            place, idea = (x.split(' ', 1) + [''])[:2]
            if place not in s: bad.append(f'{code}: the guide has no {place}'); ok = False; continue
            miss = there(idea, s[place])
            if miss or not idea.strip(): bad.append(f'{code}: {place} does not have “{idea}”' + (f' (missing: {", ".join(miss)})' if miss else '')); ok = False
        n['done'] += ok; n['ideas'] += len(ideas)
    bad += [f'{c} is in the record, not in the lesson' for c in r['items'] if c not in seen and c != '?']
    return bad, n

def main(args):
    v = '-v' in args; want = [a for a in args if a != '-v']; rows = []; bad = {}; fails = 0
    for u in COURSE['units']:
        rec = record(('u' if u['course'] == 'precalc' else '') + str(u['n']))
        for l in u['lessons']:
            m, s = measure(l['key']); m.update(key=l['key'], course=u['course'], unit=str(u['n'])); f = []
            if m['share'] < SHARE: f.append(f"{m['words']:,} words, needs {round(SHARE * LINE(m['src'])):,}")
            f += [f'{m[k]} {NAME[k]}, needs {x}' for k, x in MIN.items() if m[k] < x]
            c, n = coverage(l, s, rec); m.update(n); m['size'] = not f; m['cov'] = not c; m['title'] = l['title']; bad[l['key']] = (f, c); rows.append(m)
    pick = lambda m: not want or m['course'] in want or m['unit'] in want or m['key'] in want
    mean = lambda R, k: st.mean(r[k] for r in R)
    print(f"{'':13}{'guides':>7}{'words: median':>15}{'mean':>7}{'least':>7}{'of its line':>12}{'figures':>9}{'animations':>11}{'steps':>7}{'quick checks':>13}{'questions':>10}{'deep enough':>13}{'covered':>9}")
    for c, name in COURSES.items():
        R = [r for r in rows if r['course'] == c]; items, done = sum(r['items'] for r in R), sum(r['done'] for r in R)
        print(f"{name:13}{len(R):7}{st.median(r['words'] for r in R):15,.0f}{mean(R, 'words'):7,.0f}{min(r['words'] for r in R):7,}{mean(R, 'share'):12.0%}{mean(R, 'fig'):9.1f}{mean(R, 'anim'):11.1f}{mean(R, 'step'):7.1f}{mean(R, 'quick'):13.1f}{mean(R, 'quest'):10.1f}"
              f"{sum(r['size'] for r in R):8} of {len(R):<2}{'not recorded' if c == 'precalc' and not done else f'{done} of {items}':>13}")
    print('(figures to questions: average per guide. Deep enough: guides that meet every rule for a single guide. Covered: videos, articles and practice sets whose ideas were found in the guide.)')
    for c, name in COURSES.items():
        R = [r for r in rows if r['course'] == c and pick(r)]
        if not R: continue
        whole = len(R) == sum(r['course'] == c for r in rows); out = []
        if whole: out += [f'the course on average: {mean(R, k):.0%} {NAME[k]}, needs 100%' if k == 'share' else f'the course on average: {mean(R, k):.1f} {NAME[k]}, needs {x}' for k, x in MEAN.items() if round(mean(R, k), 2 if k == 'share' else 1) < x]
        for r in R:
            f, g = bad[r['key']]
            if c == 'precalc': g = []  # its coverage was never recorded item by item; the table says so
            if len(R) == 1 or v: out += [f"{r['key']}: {x}" for x in f + g]
            elif f or g: out.append(f"{r['key']}: " + ' · '.join(f + g[:1] + ([f'and {len(g) - 1} more'] if len(g) > 1 else [])))
        if len(R) == 1: r = R[0]; print(f"\n{r['key']} {r['title']}: {r['words']:,} words = {r['share']:.0%} of its line ({LINE(r['src']):,.0f}; its videos and articles have {r['src']:,}), " + ', '.join(f'{r[k]} {NAME[k]}' for k in MIN) + f", {r['done']} of {r['items']} items covered by {r['ideas']} ideas")
        print(f'\n{name}: ' + ('nothing falls short' if not out else f'{len(out)} findings')); lim = len(out) if v or len(R) == 1 or want else 12
        for x in out[:lim]: print('  ' + x)
        if len(out) > lim: print(f'  … {len(out) - lim} more (-v shows all)')
        if c != 'precalc': fails += len(out)   # the yardstick can't fail itself; its thin guides are listed
    print('\nRESULT:', 'every guide and course asked for is deep enough and covered' if not fails else f'{fails} findings')
    return 1 if fails else 0
if __name__ == '__main__': sys.exit(main(sys.argv[1:]))
