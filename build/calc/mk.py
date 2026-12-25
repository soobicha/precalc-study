r"""python3 calc/mk.py [c1-1 ...]: guide sources (calc/src/<key>.txt) -> md/<key>.md, the format the app and the guide documents are made from.
Source format:  first line = title
  @fig name | description          the next figure (calc/fig/<key>.py draws it; numbered in order; {name} in the text becomes “Figure N”)
  @anim id | **Watch it move: title.** sentence | description
  ?? question                      a quick check, its answer after => (more => lines are more paragraphs; $$...$$ lines may stand between)
  !! bold sentence. | rest         a watch-out box
  $$ formula                       a displayed formula (KaTeX); several lines starting with $$ make one formula
  $...$ typeset math inside a sentence, \$ a real dollar sign
  1. question / => answer          Check yourself questions, numbered by hand
  %% ...                           a note for the writer, dropped"""
import re,sys,os,glob,json
H=os.path.dirname(os.path.abspath(__file__)); B=os.path.dirname(H)
def build(key):
    L=open(f'{H}/src/{key}.txt',encoding='utf8').read().rstrip('\n').split('\n'); names=[]; anims=[]
    for ln in L:
        m=re.match(r'@fig ([\w-]+) \|',ln)
        if m: names.append(m[1])
    num={n:i+1 for i,n in enumerate(names)}; assert len(num)==len(names),(key,'figure name twice')
    def refs(t):
        def f(m):
            if m[1] in num: return f'Figure {num[m[1]]}'
            raise SystemExit(f'{key}: unknown figure {{{m[1]}}}')
        return ''.join(s if s.startswith('$') else re.sub(r'\{([a-z][\w-]*)\}',f,s) for s in re.split(r'((?<!\\)\$[^$]+\$)',t))
    lone=[i+1 for i in range(1,len(L)-1) if L[i].startswith('|') and not L[i-1].startswith('|') and not L[i+1].startswith('|')]
    if lone: raise SystemExit(f'{key}: a table row on its own, line {lone}')
    out=[f'# {L[0]}','','']; i=1
    def formula(i):
        t=[]
        while i<len(L) and L[i].startswith('$$'): t.append(L[i][2:].strip()); i+=1
        return ['```latex',*t,'```',''],i
    while i<len(L):
        ln=L[i]
        if ln.startswith('%%'): i+=1; continue
        if ln.startswith('$$'): f,i=formula(i); out+=f; continue
        if ln.startswith('@fig'):
            m=re.match(r'@fig ([\w-]+) \| (.*)$',ln); out+=[f'&#91;image: Figure {num[m[1]]}. {refs(m[2])}\\]','']; i+=1; continue
        if ln.startswith('@anim'):
            _,i_d,lead,desc=re.match(r'(@anim) (\w+) \| (.*?) \| (.*)$',ln).groups(); anims.append(i_d); out+=[refs(lead),'',f'*Diagram: Step-by-step animation ({desc})*','']; i+=1; continue
        if ln.startswith('!!'):
            a,b=(ln[2:].strip().split(' | ')+[''])[:2]; out+=[f'> **Watch out: {a}** {refs(b)}'.rstrip(),'']; i+=1; continue
        if ln.startswith('??'): out+=[f'**Quick check.** {refs(ln[2:].strip())}','']; i+=1; continue
        if ln.startswith('=>'):
            out+=['- Answer','']; 
            while i<len(L) and (L[i].startswith('=>') or L[i].startswith('$$')):
                if L[i].startswith('$$'): f,i=formula(i); out+=['  '+x if x else '' for x in f]
                else:
                    t=refs(L[i][2:].strip())
                    if t.startswith('|') or t.startswith('- '):  # a table or list in an answer: its lines stay together
                        while i<len(L) and L[i].startswith('=>') and L[i][2:].strip()[:1]==t[0]: out.append('  '+refs(L[i][2:].strip())); i+=1
                        out.append('')
                    else: out+=['  '+t,'']; i+=1
            continue
        if ln.strip()=='' : i+=1; 
        elif ln[0] in '|-' and i+1<len(L) and L[i+1][:1]==ln[0]:
            while i<len(L) and L[i][:1]==ln[0]: out.append(refs(L[i])); i+=1
            out.append('')
        else: out+=[refs(ln),'']; i+=1
    t=re.sub(r'\n{3,}','\n\n','\n'.join(out)).rstrip('\n')+'\n'; t=t.replace(f'# {L[0]}\n\n',f'# {L[0]}\n\n\n',1)
    open(f'{B}/md/{key}.md','w',encoding='utf8').write(t)
    qs=[int(x) for x in re.findall(r'^(\d+)\. ',t[t.find('## Check yourself'):],re.M)]; pl=re.sub(r'(?<!\\)\$[^$\n]+\$|`[^`\n]+`','M',re.sub(r'```.*?```','',t,flags=re.S)); pl=re.sub(r'^(?:&#91;image|\*Diagram:).*$','',pl,flags=re.M); bad=re.findall(r'—|(?<!\\)\$|\b(?:TODO|XXX)\b|\\(?!\]|\$)[a-z]+|[²³⁴₀₁√∞→′]',pl)
    w=len(re.findall(r'\w+',pl)); print(key,'words',w,'figs',len(names),'anims',len(anims),'quick',t.count('**Quick check.**'),'watch',t.count('Watch out:'),'questions',len(qs),'' if qs==list(range(1,len(qs)+1)) else f'ORDER {qs}','BAD '+str(bad) if bad else '', '' if t.count('- Answer')==t.count('**Quick check.**')+len(qs)+1 else f"ANSWERS {t.count('- Answer')}")
    return anims
if __name__=='__main__':
    keys=sys.argv[1:] or sorted((os.path.basename(f)[:-4] for f in glob.glob(H+'/src/*.txt')),key=lambda k:[int(x) for x in re.findall(r'\d+',k)])
    am=json.load(open(f'{B}/animmap.json'))
    for k in keys:
        a=build(k)
        if a: am[k]=a
        else: am.pop(k,None)
    json.dump(am,open(f'{B}/animmap.json','w'),indent=0)
