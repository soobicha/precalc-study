import re,os,glob,json,itertools
caps=json.load(open('animcaps.json'))
spec={}
for f in glob.glob('anim/s*.json'):
    for it in json.load(open(f))['items']: spec[it[0]]=(it[2],it[3])
def toks(s):
    s=s.lower().replace('−','-')
    return set(re.findall(r'[a-z]{3,}|\d+(?:\.\d+)?|[π√θ]',s))
res={};report=[]
for f in sorted(glob.glob('md/[0-9]*.md')):
    k=os.path.basename(f)[:-3];u,l=k.split('-')
    lines=open(f).read().split('\n')
    phs=[]
    for i,L in enumerate(lines):
        m=re.match(r'^\*Diagram: Step-by-step animation \((.*)\)\*$',L)
        if m:
            j=i-1
            while j>0 and not lines[j].strip(): j-=1
            phs.append((m[1],lines[j]))
    ids=[x for x in caps if x.startswith(f'u{u}l{l}_')]
    if not phs: continue
    def score(ph,i):
        if i in spec and (spec[i][1].strip()==ph[0].strip()): return 1000
        a=toks(ph[0]+' '+ph[1]); b=toks(' '.join(caps[i])+(' '.join(spec[i]) if i in spec else ''))
        return len(a&b)/ (len(a)**0.5+1)
    best=None
    for perm in itertools.permutations(ids,len(phs)) if len(ids)<=7 else []:
        s=sum(score(p,i) for p,i in zip(phs,perm))
        if best is None or s>best[0]: best=(s,perm)
    res[k]=list(best[1])
    for p,i in zip(phs,best[1]): report.append(f'{k} | {i} | {score(p,i):.1f} | {p[0][:70]}')
json.dump(res,open('animmap.json','w'),indent=0)
print('\n'.join(report))
