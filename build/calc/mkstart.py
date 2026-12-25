"""python3 calc/mkstart.py OUT PLANS_LINK [calc1|calc2|calc3]: the "Start here" tab of each unit document in Claude Docs, as OUT/startN.md (then: mkdocs.py OUT2 OUT/startN.md)."""
import json,os,re,sys
B=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); O,PLANS=sys.argv[1:3]; CO=(sys.argv[3:] or ['calc1'])[0]; NAME={c['id']:c['name'] for c in json.load(open(f'{B}/courses.json'))}[CO]; APP='https://soobicha.github.io/precalc-study/'
C=json.load(open(f'{B}/app/data/course.json')); D=json.load(open(f'{B}/app/data/plans.json')); US=[U for U in C['units'] if U['course']==CO]
hrs=lambda m:f'{m/60:.1f}'.replace('.0','')
dur=lambda m:f'{m} min' if m<60 else f'{m//60} h'+(f' {m%60} min' if m%60 else '')
for U in US:
    u=D['units'][U['n']]; t0=U['title']; t0=t0 if t0.split()[0].strip(',').endswith("'s") else t0[0].lower()+t0[1:]  # Green's keeps its capital
    o=[f"# {NAME}, unit {U['no']}: {t0}",'',u['about'],'',f"**Where you will use it.** {u['use']}",'',f"**How to go about it.** {u['care']}",'']
    ex=any(x['kind']=='exercise' for l in U['lessons'] for x in l['items'])  # Khan Academy has no practice sets and no quiz in the first unit of Calculus 3
    o+=['## The lessons','',f"Each lesson has its own tab. All {len(U['lessons'])} together take about {hrs(u['m'])} hours with the videos{', the practice sets and the quizzes' if ex else ' and the articles'}, or {hrs(u['short'])} hours on the short route."+('' if ex else ' Khan Academy has no practice sets and no quiz for this unit, so the questions in the guides are your practice.'),'','| Lesson | After it you can | Time |','| - | - | - |']
    for l in U['lessons']:
        P=D['lessons'][l['key']]; t='; '.join([P['can'][0]]+[x[0].lower()*(x[1]!=' ' and x[1:2].islower())+x[0]*(not(x[1]!=' ' and x[1:2].islower()))+x[1:] for x in P['can'][1:]]); o.append(f"| [{l['key'][1:]} {l['title']}](file/{l['guideDoc'].split('#')[1]}) | {t} | {dur(P['m'])} |")
    o+=['','## How to use a guide','','- Read a step, then watch the video that belongs to it. The [lesson plans]('+PLANS+') say which one.','- Answer every question before you open its answer. The answers are folded away below the questions.','- Do the odd-numbered questions of Check yourself now, and the even ones about a week later.','',
        '## The same guides in the app','',f"In the [study app]({APP}#/lesson/{U['n']}-1) you also get what a document can't do: animations that play, formulas typeset inside the sentences, {'your own writing on the page, and the quizzes and the unit test' if ex else 'and your own writing on the page'}. Here a small formula inside a sentence is plain text, and a line that starts with ▶ is a link to its animation in the app.",'']
    o+=['**The other units:** '+' · '.join(f"[{V['no']} {V['title']}]({V['lessons'][0]['guideDoc'].split('#')[0]})" for V in US if V is not U),'']
    open(f"{O}/start{U['no']}.md",'w').write('\n'.join(o))
