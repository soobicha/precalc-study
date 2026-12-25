#!/usr/bin/env python3
"""Lesson plans: plans/u<N>.txt (written by hand) + the guides, videos and practice sets -> app/data/plans.json.

Source, one block per lesson:
  @2-7
  can: what you can do afterwards | ...
  need: 2-3: what you need from lesson 2-3 | something from school
  go: O S1-3~ S4 V1 P1 / S5 V2* C      the order of work
      O opening and warm-up, S4 or S1-3 guide steps, V1 or V1,2 videos, P1 the lesson's practice sets and articles
      in course order, SP the unnumbered practice step, C summary and Check yourself.
      ~ background (skip if the warm-up was easy), * extra (skip when time is short), / start a new sitting here.
  slip: the usual mistake
  done: how you know that you have it
The times are estimates, not measurements: 130 words a minute, 15 seconds for each displayed formula, 30 seconds for
each figure, 90 seconds to try each question, answers at half weight; videos at their real length; 12 minutes for a
practice set, 8 for an article, 2.2 minutes for a quiz question.
"""
import json, re, os, sys
H = os.path.dirname(os.path.abspath(__file__)); B = os.path.dirname(H)
COURSE = json.load(open(f'{B}/app/data/course.json')); QUIZ = json.load(open(f'{H}/quizzes.json'))
WPM, FORMULA, FIGURE, TRY, SET, ARTICLE, QQ, SIT = 130, .25, .5, 1.5, 12, 8, 2.2, 50

def size(s):
    f = len(re.findall(r'```latex|\$\$', s)); s = re.sub(r'(?s)```.*?```|\$\$.*?\$\$', '', s)
    im = len(re.findall(r'!\[', s)); s = re.sub(r'!\[[^\]]*\]\([^)]*\)', '', s)
    return len(re.findall(r'[A-Za-z0-9]+', s)) / WPM + f * FORMULA + im * FIGURE

def sections(key):
    out = []
    for i, p in enumerate(re.split(r'(?m)^## ', open(f'{B}/md/{key}.md', encoding='utf8').read())):
        head, body = ('', p) if i == 0 else (p.split('\n', 1) + [''])[:2]
        ans = re.findall(r'(?ms)^[-*] Answer.*?(?=^\S|\Z)', body); rest = body
        for a in ans: rest = rest.replace(a, '\n')
        q = len(re.findall(r'(?m)^\*{0,2}\d+\.', rest)) if head.startswith('Check yourself') else len(ans)
        out.append((head.strip(), size(rest) + len(ans) * TRY + size(' '.join(ans)) / 2, q))
    return out

def parse(u):
    unit, lessons, cur = {}, {}, None
    for ln in open(f'{H}/u{u}.txt', encoding='utf8'):
        ln = ln.rstrip('\n')
        if not ln.strip(): continue
        if ln[0] == '@': cur = lessons.setdefault(ln[1:].strip(), {}); continue
        k, v = ln.split(':', 1); (unit if cur is None else cur)[k.strip()] = v.strip()
    return unit, lessons

def cap(s):  # a capital for a word, not for a formula such as f(g(x)), sin(a + b), u − v or π/6
    w = re.match(r"[a-z]+(?=[ ,.:;’'-]|$)", s)
    return s[:1].upper() + s[1:] if w and w[0] not in ('sin', 'cos', 'tan', 'ds') and (len(w[0]) > 1 or w[0] == 'a') else s
def dot(s): s = cap(s.strip()); return s if s[-1] in '.!?' else s + '.'

def lesson(l, src, quizzes, err):
    key = l['key']; sec = sections(key); steps, sp, tail, nq = {}, None, 0, 0
    for h, m, q in sec[1:]:
        a = re.match(r'Step (\d+)\.\s*(.+)', h)
        if a: steps[int(a[1])] = (a[2], m)
        elif h.startswith('The practice set'): sp = (h, m)
        elif h.startswith('Check yourself'): tail += m / 2; check = m; nq = q
        else: tail += m
    vids = [i for i in l['items'] if i['kind'] == 'video']; prac = [i for i in l['items'] if i['kind'] != 'video']
    seenS, seenV, seenP, items, forced = [], [], [], [], False
    def add(**k):
        nonlocal forced
        if forced: k['brk'] = 1; forced = False
        items.append(k)
    for tok in src['go'].split():
        if tok == '/': forced = True; continue
        flag = tok[-1] if tok[-1] in '~*' else ''; t = tok.rstrip('~*')
        if t == 'O': add(id='o', k='guide', t='Opening and warm-up', s='Four short questions from earlier work', m=sec[0][1], at='top')
        elif t == 'SP': add(id='sp', k='guide', t=sp[0], s='', m=sp[1], at='The practice set')
        elif t == 'C':
            add(id='c', k='check', t='Summary and Check yourself, the odd-numbered questions', s=f'Questions 1, 3, 5 and so on. There are {nq} questions; keep the even ones for the review.', m=tail, at='Check yourself')
        elif t[0] == 'S':
            a, b = (t[1:].split('-') + [t[1:]])[:2]; r = list(range(int(a), int(b) + 1))
            if any(n not in steps for n in r): err.append(f'{key}: no step {r}'); continue
            seenS += r; last = items[-1] if items else None
            if last and last.get('st') and not forced and bool(flag) == bool(last.get('bg')) and not flag and last['st'][-1] + 1 == r[0] and last['m'] + sum(steps[n][1] for n in r) < 16:
                last['st'] += r; last['m'] += sum(steps[n][1] for n in r)
            else: add(k='guide', st=r, m=sum(steps[n][1] for n in r), **({'bg': 1, 'x': 1} if flag else {}))
        elif t[0] in 'VP':
            for n in map(int, t[1:].split(',')):
                L = vids if t[0] == 'V' else prac
                if not 1 <= n <= len(L): err.append(f'{key}: no {t[0]}{n}'); continue
                it = L[n - 1]; (seenV if t[0] == 'V' else seenP).append(n); x = {'x': 1} if flag == '*' else {}
                if t[0] == 'V': add(id='v' + it['yt'], k='video', t=it['title'], s='', m=(it['dur'] or 0) / 60, yt=it['yt'], n=n, **x)
                elif it['kind'] == 'exercise': add(id=f'p{n}', k='practice', t=it['title'], s='on Khan Academy', m=SET, url=it['url'], **x)
                else: add(id=f'p{n}', k='article', t=it['title'], s='on Khan Academy', m=ARTICLE, url=it['url'], **x)
        else: err.append(f'{key}: what is {tok}?')
    if sorted(seenS) != sorted(steps): err.append(f'{key}: steps {sorted(seenS)} of {sorted(steps)}')
    if sorted(seenV) != list(range(1, len(vids) + 1)): err.append(f'{key}: videos {sorted(seenV)} of {len(vids)}')
    if sorted(seenP) != list(range(1, len(prac) + 1)): err.append(f'{key}: practice {sorted(seenP)} of {len(prac)}')
    if not any(i.get('id') == 'c' for i in items): err.append(f'{key}: no C')
    if len(src['can'].split('|')) < 3: err.append(f'{key}: fewer than three “can” lines')
    if any(len(x.strip()) < 4 for x in src['can'].split('|')): err.append(f'{key}: a “can” line is cut (a | inside a formula?)')
    for it in items:
        if 'st' in it:
            r = it['st']; it['id'] = f's{r[0]}'; tt = [re.sub(r'^Background: *', '', steps[n][0]) for n in r]
            it['t'] = ('Background, step' if it.get('bg') else 'Step') + (f' {r[0]}' if len(r) == 1 else f's {r[0]} and {r[1]}' if len(r) == 2 else f's {r[0]} to {r[-1]}')
            if len(r) == 1: it['t'] += ': ' + cap(tt[0]); it['s'] = ''
            else: it['s'] = ' · '.join(cap(x) for x in tt)
            it['at'] = r[0]; del it['st']
    # sittings of about SIT minutes: the split with the smallest penalty
    n = len(items); m = [i['m'] for i in items]; best = [(0, None)] + [(1e18, None)] * n
    for j in range(1, n + 1):
        for i in range(j):
            if any(items[k].get('brk') for k in range(i + 1, j)): continue
            t = sum(m[i:j]); c = best[i][0] + (t - SIT) ** 2 * (3 if t > SIT else 1) + (0 if i == 0 else 60 + (160 if items[i]['k'] == 'video' else 0) + (90 if items[i]['k'] == 'practice' else 0))
            if c < best[j][0]: best[j] = (c, i)
    sit, j = [], n
    while j: i = best[j][1]; sit.insert(0, items[i:j]); j = i
    for it in items: it.pop('brk', None); it['m'] = max(1, round(it['m']))
    for x in sit:
        if not 25 <= sum(i['m'] for i in x) <= 75: err.append(f"{key}: a sitting of {sum(i['m'] for i in x)} minutes")
    need = []
    for x in [x.strip() for x in src.get('need', '').split('|') if x.strip()]:
        a = re.match(r'([a-z]?\d+-\d+): *(.+)', x); b = re.match(r'([a-z]?\d+-\d+) and ([a-z]?\d+-\d+): *(.+)', x)
        need.append({'k': [b[1], b[2]], 't': cap(b[3])} if b else {'k': [a[1]], 't': cap(a[2])} if a else {'k': [], 't': cap(x)})
    qs = [{'id': 'q-' + f, 'k': 'quiz', 't': t, 's': f'{c} questions, in the course pack', 'm': round(c * QQ), 'res': f} for f, t, a, c in quizzes if a == l['n']]
    full = sum(i['m'] for i in items); short = sum(i['m'] for i in items if not i.get('x'))
    for x in need:
        if re.search(r'\b[a-z]?\d+-\d+\b', x['t']): err.append(f"{key}: lesson code left in the need line: {x['t']}")
    return {'can': [cap(x.strip()) for x in src['can'].split('|')], 'need': need, 'sit': sit, 'quiz': qs, 'slip': dot(src['slip']), 'done': src['done'].rstrip('.') + '.',
            'later': round(check / 2), 'nq': nq, 'm': full, 'short': short}

def main():
    out, err = {'units': {}, 'lessons': {}}, []
    for U in COURSE['units']:
        if not os.path.exists(f"{H}/u{U['n']}.txt"): print(f"unit {U['n']}: no plans yet"); continue
        unit, src = parse(U['n']); qz = QUIZ[str(U['n'])]
        if set(src) != {l['key'] for l in U['lessons']}: err.append(f"unit {U['n']}: lessons {sorted(set(src) ^ {l['key'] for l in U['lessons']})}")
        for l in U['lessons']: out['lessons'][l['key']] = lesson(l, src[l['key']], qz, err)
        L = [out['lessons'][l['key']] for l in U['lessons']]; q = sum(x['m'] for p in L for x in p['quiz'])
        out['units'][U['n']] = {'about': unit['unit'], 'use': unit['use'], 'care': unit['care'], 'm': sum(p['m'] + p['later'] for p in L) + q, 'short': sum(p['short'] for p in L) + sum(x['m'] for p in L for x in p['quiz'] if x['res'] == 'test')}
    if err: sys.exit('\n'.join(err))
    json.dump(out, open(f'{B}/app/data/plans.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    print('lesson plans', len(out['lessons']), ' hours', round(sum(u['m'] for u in out['units'].values()) / 60, 1), ' short', round(sum(u['short'] for u in out['units'].values()) / 60, 1))
    return out

if __name__ == '__main__':
    o = main()
    if '-v' in sys.argv:
        for k, p in o['lessons'].items(): print(k, p['m'], p['short'], 'later', p['later'], 'nq', p['nq'], [sum(i['m'] for i in s) for s in p['sit']], [[i['id'] for i in s] for s in p['sit']] if '-vv' in sys.argv else '')
        for k, u in o['units'].items(): print('unit', k, round(u['m'] / 60, 1), round(u['short'] / 60, 1))
