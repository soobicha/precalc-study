r"""python3 calc/mkquiz.py c1 <out dir>: calc/quiz/c1.txt -> the pack's quiz pages (<id>.md for media/mkres.js), and the number checks (calc/chk/q-c1.py).
Source:  === id | title | subtitle | attach to lesson | covered lessons
         > intro line
         ? short title          a new question; the lines after it are its text (::graph {...} lines are kept)
         + right option   - wrong option   -. wrong option that stays last   (options are mixed, always in the same way)
         * hint     = solution (more = lines are more paragraphs)     A answer (only when there are no options; the hint must follow)
         ! check                a line for calc/check.py"""
import re,sys,os,json,random
H=os.path.dirname(os.path.abspath(__file__)); B=os.path.dirname(H); U,OUT=sys.argv[1:3]
ORD=['first','second','third','fourth','fifth','sixth']
def big(t): return re.sub(r'(?<!\\)\$([^$\n]+)\$',lambda m:'$'+('\\displaystyle ' if re.search(r'\\(lim|frac|int|sum)(?![a-z])',m[1]) and 'displaystyle' not in m[1] else '')+m[1]+'$',t)
quizzes,q=[],None
L=open(f'{H}/quiz/{U}.txt',encoding='utf8').read().split('\n')
for n,ln in enumerate(L,1):
    if not ln.strip():
        if q and q['mode']=='text': q['text'].append('')
        continue
    if ln.startswith('=== '):
        a=[x.strip() for x in ln[4:].split('|')]; assert len(a)==5,ln; quizzes.append(dict(id=a[0],title=a[1],sub=a[2],attach=a[3],covers=a[4],intro='',qs=[])); q=None
    elif ln.startswith('> '): quizzes[-1]['intro']=ln
    elif ln.startswith('? '): q=dict(t=ln[2:],text=[],opt=[],hint='',sol=[],ans='',mode='text'); quizzes[-1]['qs'].append(q)
    elif ln.startswith('! '): q.setdefault('chk',[]).append(ln[2:])
    elif ln[:2] in('+ ','- ') or ln.startswith('-. '): q['mode']='x'; q['opt'].append((ln[0]=='+',ln.split(' ',1)[1],ln.startswith('-.')))
    elif ln.startswith('* '): q['mode']='x'; q['hint']=ln[2:]
    elif ln.startswith('= '): q['mode']='x'; q['sol'].append(ln[2:])
    elif ln.startswith('A ') and L[n].startswith('* '): q['mode']='x'; q['ans']=ln[2:]   # any other line that starts with the word "A" is text
    else:
        assert q and q['mode']=='text',(n,ln); q['text'].append(ln)
os.makedirs(OUT,exist_ok=True); chk=[]; want={i[0]:i[3] for i in json.load(open(f'{B}/plans/quizzes.json'))[U]}; bad=0
for z in quizzes:
    o=[f"---\nid: {z['id']}\nkind: {'test' if z['id']=='test' else 'quiz'}\ntitle: {z['title']}\nsubtitle: {z['sub']}\nattach: {z['attach']}\ncovers: {z['covers']}\norigin: Written by Claude for this offline pack, with its own numbers. Not an official Khan Academy {'test' if z['id']=='test' else 'quiz'}.\n---\n",z['intro'],'']
    for i,q in enumerate(z['qs'],1):
        w=f"{U} {z['id']} Q{i} {q['t']}"; r=sum(a for a,_,_ in q['opt'])
        if not q['hint'] or not q['sol'] or (q['opt'] and not r) or (not q['opt'] and not q['ans']): print('BAD incomplete:',w); bad+=1
        if not ''.join(q['text']).strip() or (q['opt'] and q['ans']): print('BAD no question text, or an answer besides the options:',w); bad+=1
        if len({b for _,b,_ in q['opt']})!=len(q['opt']): print('BAD same option twice:',w); bad+=1
        body=[x for x in '\n'.join(q['text']).strip('\n').split('\n')]
        o+=[f":::q Q{i}. {q['t']}",*[x if x.startswith('::') else big(x) for x in body]]
        if q['opt']:
            mix=[x for x in q['opt'] if not x[2]]; random.Random(w).shuffle(mix); mix+=[x for x in q['opt'] if x[2]]; multi=r>1 or 'all that' in ' '.join(q['text']).lower()
            o+=[f"::choices {'multi' if multi else 'single'}",*[f"- [{'x' if a else ' '}] {b if b.startswith('::') else big(b)}" for a,b,_ in mix]]
            if multi: k=[ORD[j] for j,x in enumerate(mix) if x[0]]; ans='The '+(k[0] if len(k)==1 else ', the '.join(k[:-1])+' and the '+k[-1])+(' (all of them)' if len(k)==len(mix) else '')
            else: ans=next(('Option '+'ABCDEF'[j]) if x[1].startswith('::') else big(x[1]) for j,x in enumerate(mix) if x[0])
        else: ans=big(q['ans'])
        o+=['::hint',big(q['hint']),'::answer',ans,'::solution','\n\n'.join(big(x) for x in q['sol']),':::','']
        chk+=q.get('chk',[])
        for t in q['text']+[b for _,b,_ in q['opt']]+[q['hint'],q['ans']]+q['sol']:
            if t.startswith('::'): t.startswith('::img ') or json.loads(t.split(' ',1)[1]); continue
            if re.search('[—–]',t) or t.replace('\\$','').count('$')%2: print('BAD text:',w,t[:80]); bad+=1
    if len(z['qs'])!=want.get(z['id']): print('BAD count',z['id'],len(z['qs']),want.get(z['id'])); bad+=1
    open(f"{OUT}/{z['id']}.md",'w',encoding='utf8').write('\n'.join(o))
open(f'{H}/chk/q-{U}.py','w').write('\n'.join(chk)+'\n')
print(U,'quizzes',len(quizzes),'questions',sum(len(z['qs']) for z in quizzes),'without choices',sum(not q['opt'] for z in quizzes for q in z['qs']),'number checks',len(chk),'problems',bad)
