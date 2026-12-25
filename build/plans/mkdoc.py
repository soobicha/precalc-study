#!/usr/bin/env python3
"""The lesson plans as Markdown, one file for each unit and one overview, for the Claude Docs copy: mkdoc.py <folder> [precalc|calc1|calc2|calc3]."""
import json, os, re, sys
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = json.load(open(f'{B}/app/data/plans.json')); C = json.load(open(f'{B}/app/data/course.json')); O = sys.argv[1]
course = sys.argv[2] if len(sys.argv) > 2 else 'precalc'; US = [U for U in C['units'] if U['course'] == course]; NAMES = {c['pre']: c['name'] for c in json.load(open(f'{B}/courses.json'))}; NAME = {c['id']: c['name'] for c in json.load(open(f'{B}/courses.json'))}[course]
KA = 'https://www.khanacademy.org'; APP = 'https://soobicha.github.io/precalc-study/'
dur = lambda m: f'{m} min' if m < 60 else f'{m // 60} h' + (f' {m % 60} min' if m % 60 else '')
hrs = lambda m: f'{m / 60:.1f}'.replace('.0', '') + ' hours'
esc = lambda s: re.sub(r'\$[^$]+\$|[|*_]', lambda m: m[0] if len(m[0]) > 1 else '\\' + m[0], s)  # formulas stay as they are
pre = lambda k: re.match('[a-z]?', k)[0]  # the course letter of a lesson
nl = lambda k: k[len(pre(k)):].replace('-', '.')
by = {l['key']: l for U in C['units'] for l in U['lessons']}
def bars(t):  # |x| inside a formula would end the table cell
    return re.sub(r'\$[^$]*\$', lambda m: re.sub(r'\|([^|]*)\|', r'\\lvert \1\\rvert', m[0]), t)

def line(l, i):
    t = esc(i['t']); n = {'video': f"Video {i.get('n')}: ", 'practice': 'Practice: ', 'article': 'Article: '}.get(i['k'], '')
    url = next(x['url'] for x in l['items'] if x['kind'] == 'video' and x.get('yt') == i['yt']) if i['k'] == 'video' else i.get('url')
    if url: s = f'[{n}{t}]({KA}{url})'
    elif i['k'] == 'check': s = f"Summary and Check yourself, the odd-numbered questions. Keep the even ones of the {D['lessons'][l['key']]['nq']} questions for the look back."
    else: s = 'Guide, ' + t[0].lower() + t[1:].replace(', step', ' step', 1) + (': ' + (esc(i['s'][0].lower() + i['s'][1:]) if i['at'] == 'top' else esc(i['s'])) if i['s'] else '')
    return bars(s) + (' *(skip if the warm-up was easy)*' if i.get('bg') else ' *(extra)*' if i.get('x') else '')
def lesson(l):
    p = D['lessons'][l['key']]; n = len(p['sit']); o = [f"## {nl(l['key'])} {l['title']}", '']
    o += [f"{n} sitting{'s' if n > 1 else ''}, about {dur(p['m'])}" + (f" ({dur(p['short'])} without the extras)" if p['short'] < p['m'] else '') + f". [Guide]({l['guideDoc']}) · [In the app]({APP}#/lesson/{l['key']}/plan)", '']
    o += ['**After this lesson you can**', ''] + [f'- {esc(c)}.' for c in p['can']] + ['']
    if p['need']: o += ['**What you need before:** ' + '; '.join(esc(x['t']) + (f" ({'' if pre(x['k'][0]) == pre(l['key']) else NAMES[pre(x['k'][0])].replace('Prec', 'prec') + ' '}lesson {' and '.join(nl(k) for k in x['k'])})" if x['k'] else '') for x in p['need']) + '.', '']
    o += ['| Sitting | What to do | Minutes |', '| --- | ------------------ | -: |']
    for k, s in enumerate(p['sit']):
        for j, i in enumerate(s): o.append(f"| {k + 1 if j == 0 else ''} | {line(l, i)} | {i['m']} |")
    o += [f"| After | Look back: Check yourself, the even-numbered questions, about a week later | {p['later']} |"] + [f"| After | {esc(q['t'])}: {q['s']} | {q['m']} |" for q in p['quiz']]
    return o + ['', f"**Watch out:** {esc(p['slip'])}", '', f"**You have it when** {esc(p['done'])}", '']
tot = sum(D['units'][str(U['n'])]['m'] for U in US); short = sum(D['units'][str(U['n'])]['short'] for U in US)
for U in US:
    u = D['units'][str(U['n'])]
    o = [f"# Unit {U['no']}: {U['title']}", '', u['about'], '', f"**Where you will use it.** {u['use']}", '', f"**How to go about it.** {u['care']}", '', f"{len(U['lessons'])} lessons, about {hrs(u['m'])} with {'quizzes and ' if any(D['lessons'][l['key']]['quiz'] for l in U['lessons']) else ''}look backs ({hrs(u['short'])} on the short route).", '']
    for l in U['lessons']: o += lesson(l)
    open(f"{O}/unit{U['no']:02d}.md", 'w').write('\n'.join(o))
ORDER = {'precalc': 'The units are in Khan Academy’s order. You can move units 4, 5 and 8, because they do not need the unit right before them. Unit 7 needs unit 6, lesson 9.3 needs combinations from lesson 8.4, and unit 10 uses units 1, 2 and 4.',
         'calc1': 'The units are in Khan Academy’s order, and here the order matters: units 2 and 3 give the rules for derivatives, units 4 and 5 use them, unit 6 runs them backwards, and units 7 and 8 use unit 6. Unit 1 goes through limits a second time, one level deeper than unit 10 of Precalculus. If that unit is still fresh, take the short route through unit 1.',
         'calc2': 'The units are in Khan Academy’s order. Units 1, 3 and 4 go through things from Calculus 1 a second time, one level deeper. If Calculus 1 is still fresh, take the short route there. Do units 1 and 2 first, because all the others use their integrals. Units 5 and 6 are new. They do not need each other, so you can swap them, but unit 5 uses arc length from unit 4, and unit 6 uses improper integrals from unit 2.',
         'calc3': 'The units are in Khan Academy’s order, and here the order matters: unit 2 gives the derivatives, unit 3 uses them to find highest and lowest points, unit 4 builds the integrals, and unit 5 joins both. For machine learning, units 1 to 3 are the heart of the course, above all the gradient, the multivariable chain rule and gradient descent. If time is short, take the short route through units 4 and 5.'}
o = [f'# Lesson plans for Khan Academy {NAME}', '', f"One plan for each of the {sum(len(U['lessons']) for U in US)} lessons: what to do in which order, how long it takes, and how you know that you have it. Every unit has its own tab. The same plans are in the [study app]({APP}#/plan), where you can tick them off and where the dates move with you.", '', '## Time', '',
     f"The whole course is about {tot / 60:.0f} hours, or {short / 60:.0f} hours on the short route. At 5 hours a week that is about {tot / 300:.0f} weeks, or {short / 300:.0f} weeks. The short route leaves out background steps, extra videos, articles, the smaller quizzes and the look backs. It keeps every practice set and the unit tests.", '',
     '| Unit | Lessons | Everything | Short route | Weeks at 5 hours |', '| ---- | -: | -: | -: | -: |'] + [f"| {U['no']}. {U['title']} | {len(U['lessons'])} | {hrs(D['units'][str(U['n'])]['m'])} | {hrs(D['units'][str(U['n'])]['short'])} | {D['units'][str(U['n'])]['m'] / 300:.1f} |" for U in US]
o += ['', 'The times are estimates: 130 words a minute for the guides, 90 seconds for each question in them, the real length of the videos, 12 minutes for a practice set and about 2 minutes for a quiz question. They have not been measured on you. If your first two lessons take longer, change the hours a week in the app until the dates look right.', '', '## How a plan works', '',
      '- Start with the warm-up. If it was easy, skip the background steps.', '- Read a step first, then watch the video that belongs to it. The plan lists them in that order.', '- Go on with 80% or more in a practice set. With less, open the step again and try the set once more tomorrow.', '- Do the odd-numbered questions of Check yourself now and the even ones about a week later. That week in between is what makes it stick.', '- Take the quizzes and the unit test in the app (they are in the course’s pack file), or Khan Academy’s own ones.', '',
      '## The order', '', ORDER[course], '']
open(f'{O}/overview.md', 'w').write('\n'.join(o))
