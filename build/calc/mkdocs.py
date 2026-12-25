r"""python3 calc/mkdocs.py OUT [c1-1 ...]: guide text (md/<key>.md) -> OUT/<key>.json, the blocks of a tab in a Claude Doc.
A Claude Doc typesets displayed formulas only, so a formula inside a sentence becomes text: x², x₀, and real superscripts and subscripts where no such sign exists;
long fraction formulas at the end of a line get a displayed line of their own (function big).  A path to a .md file works in place of a key (lesson plans, start pages).  Figures: OUT/blobs.txt gives the blob id of each picture
("uc1l1-f1 blob/...", one per line); a picture without an id stops the run.  Animations become a link to the app."""
import re,sys,os,json,glob
H=os.path.dirname(os.path.abspath(__file__)); B=os.path.dirname(H); APP='https://soobicha.github.io/precalc-study/'
# ---------- TeX -> tree ----------
SYM={'pi':'π','theta':'θ','infty':'∞','Delta':'Δ','varepsilon':'ε','epsilon':'ε','delta':'δ','sigma':'σ','lambda':'λ','mu':'μ','ell':'ℓ','ldots':'…','dots':'…','cdots':'⋯','alpha':'α','beta':'β','Phi':'Φ','varphi':'φ','Sigma':'Σ','rho':'ρ','gamma':'γ','omega':'ω','tau':'τ','nabla':'∇','partial':'∂','phi':'φ','kappa':'κ','imath':'ı','jmath':'ȷ','Vert':'‖','prime':'′','nu':'ν','lVert':'‖','rVert':'‖','eta':'η','chi':'χ','_':'_'}
BIN={'cdot':'·','pm':'±','mp':'∓','times':'×','div':'÷','cup':'∪','cap':'∩','circ':'∘'}
REL={'to':'→','le':'≤','ge':'≥','ne':'≠','neq':'≠','approx':'≈','Rightarrow':'⇒','Leftrightarrow':'⇔','Longleftrightarrow':'⇔','gt':'>','lt':'<','longrightarrow':'→','ll':'≪','gg':'≫','mapsto':'↦','in':'∈','equiv':'≡','iff':'⇔','mid':'|'}
FN='cosh sinh tanh sin cos tan sec csc cot arcsin arccos arctan ln log max min det'.split()
def tok(s): return re.findall(r'\\(?:[a-zA-Z]+|.)|\{,\}|\d+(?:(?:\.|\{,\})\d+)*|\.\d+|\s+|.',s)
class P:
    def __init__(s,t): s.t=tok(t); s.i=0
    def peek(s): return s.t[s.i] if s.i<len(s.t) else None
    def group(s):
        while s.peek() and s.peek().isspace(): s.i+=1
        x=s.peek()
        if x=='{': s.i+=1; r=s.nodes('}'); return r
        if x and re.fullmatch(r'\d{2,}.*',x): s.t[s.i]=x[1:]; return [N('num',x[0])]
        n=s.one(); return [n]
    def raw(s):  # the text between braces, as typed
        assert s.peek()=='{'; d=0; o=''
        while True:
            x=s.t[s.i]; s.i+=1; d+=(x=='{')-(x=='}')
            if d==0: return o[1:]
            o+=x
    def nodes(s,end=None):
        o=[]
        while True:
            x=s.peek()
            if x is None:
                assert end is None,('no end',end,s.t); return o
            if x==end: s.i+=1; return o
            if x.isspace(): s.i+=1; continue
            if x in '^_':
                s.i+=1; g=s.group(); b=o[-1] if o else N('ord',''); 
                if not o: o.append(b)
                if x=='^' and [y['t'] for y in g if y['k'] not in('sp','ws')]in(['′'],['′','′']): b['pr']=b.get('pr',0)+sum(y['t']=='′' for y in g); continue
                b['sup' if x=='^' else 'sub']=g; continue
            if x=="'" and not o: s.i+=1; o.append(N('ord','′')); continue  # the prime sign alone
            if x=="'": s.i+=1; o[-1]['pr']=o[-1].get('pr',0)+1; continue
            n=s.one()
            if n: o.append(n)
    def one(s):
        x=s.t[s.i]; s.i+=1
        if x=='{': return N('grp',b=s.nodes('}'))
        if x[0]=='\\':
            c=x[1:]
            if c in('frac','tfrac','dfrac'): return N('frac',a=s.group(),b=s.group())
            if c=='binom': a=s.group(); return N('close','('+plain(runs(a))+' choose '+plain(runs(s.group()))+')')
            if c=='sqrt':
                r=None
                if s.peek()=='[': s.i+=1; r=s.nodes(']')
                return N('sqrt',a=s.group(),r=r)
            if c in('text','mathrm','texttt'): return N('text',s.raw())
            if c in('hat','dot','bar','vec'):
                g=s.group(); t=g[0]['t']+{'hat':'\u0302','dot':'\u0307','bar':'\u0304','vec':'\u20d7'}[c]; return N('ord',{'ı\u0302':'î','ȷ\u0302':'ĵ','ı\u20d7':'i\u20d7'}.get(t,t),it=1)
            if c=='operatorname': return N('fn',s.raw())
            if c=='mathcal': return N('ord',{'L':'ℒ'}[s.group()[0]['t']])
            if c=='displaystyle': return None
            if c=='mathbf': return N('ord',s.group()[0]['t'],it=2)  # a vector: bold
            if c=='overline': return N('grp',b=[N('num',''.join(x+'\u0305' for x in plain(runs(s.group()))))])
            if c=='langle': return N('open','⟨')
            if c=='rangle': return N('close','⟩')
            if c in FN: return N('fn',c)
            if c=='lim': return N('big','lim')
            if c in('int','iint','iiint','oint','oiint'): return N('big',{'int':'∫','iint':'∬','iiint':'∭','oint':'∮','oiint':'∯'}[c])
            if c=='sum': return N('big','Σ')
            if c in SYM: return N('ord',SYM[c])
            if c in BIN: return N('bin',BIN[c])
            if c in REL: return N('rel',REL[c])
            if c in('left','right','bigl','bigr','big','Bigl','Bigr','Big'):
                if s.peek()=='.': s.i+=1; return None
                n=s.one()
                if n['t']=='|': n['k']='open' if c in('left','bigl','Bigl') else 'close' if c in('right','bigr','Bigr') else 'ord'
                return n
            if c in('lvert',): return N('open','|')
            if c in('rvert',): return N('close','|')
            if c in(',',): return N('sp','\u2009')
            if c in(' ',';','quad','qquad'): return N('sp',' ')
            if c=='!': return None
            if c in '%$': return N('ord',c)
            if c in '{': return N('open','{')
            if c in '}': return N('close','}')
            if c=='begin':
                assert s.raw()=='cases'; o=[]; r=[]; cell=[]
                while True:
                    x=s.peek()
                    if x=='&': s.i+=1; r.append(cell); cell=[]
                    elif x=='\\\\': s.i+=1; o.append(r+[cell]); r=[]; cell=[]
                    elif x=='\\end': s.i+=1; assert s.raw()=='cases'; o.append(r+[cell]); return N('cases',rows=o)
                    elif x in '^_': s.i+=1; cell[-1]['sup' if x=='^' else 'sub']=s.group()
                    else:
                        n=s.one()
                        if n and n['k']!='ws': cell.append(n)
            raise SystemExit(f'TeX command {x} is not known')
        if x.isspace(): return N('ws')
        if x=='{,}': return N('ord',',')
        if x[0].isdigit() or x[0]=='.' and len(x)>1: return N('num',x.replace('{,}',','))
        if x in '+-−': return N('bin','−' if x in '-−' else '+')
        if x in '·×±÷': return N('bin',x)
        if x in '=<>≤≥≈≠→': return N('rel',x)
        if x in '([': return N('open',x)
        if x in ')]': return N('close',x)
        if x in ',;:': return N('pu',x)
        if x=='!': return N('close','!')
        if x=='/': return N('sl','/')
        return N('ord',x,it=x.isascii() and x.isalpha())
def N(k,t='',**a): return dict(k=k,t=t,**a)
# ---------- tree -> runs (text, italic, shift) ----------
SUP=dict(zip('0123456789+−-()=nix,/xyabcdefghjklmoprstuvwz','⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁻⁽⁾⁼ⁿⁱˣ')); SUP={c:s for c,s in zip('0123456789+−()=nix','⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁽⁾⁼ⁿⁱˣ')}
SUB={c:s for c,s in zip('0123456789+−','₀₁₂₃₄₅₆₇₈₉₊₋')}
OPERAND=('ord','num','close','frac','sqrt','text','grp')
def plain(r): return ''.join(t for t,_,_ in r)
def whole(ns):  # one thing: a number, a letter (with its power), f(x), a bracket
    ns=[n for n in ns if n['k']!='sp']
    if len(ns)==1: return ns[0]['k'] in('num','ord','sqrt','text') and not(ns[0]['k']=='text' and ' ' in ns[0]['t'])
    if len(ns)==2 and ns[0]['t']=='Δ' and ns[1]['k']=='ord': return True
    if ns and (ns[0]['k']=='open' or ns[0]['k']=='ord' and ns[0]['t'] in 'fgFG') or ns and ns[0]['k']=='fn' and len(ns)>1 and ns[1]['k']=='open':
        i=0 if ns[0]['k']=='open' else 1
        if ns[i]['k']!='open': return False
        d=0
        for j in range(i,len(ns)):
            d+=(ns[j]['k']=='open')-(ns[j]['k']=='close' and ns[j]['t']!='!')
            if d==0: return j==len(ns)-1
    return False
def outer(ns):  # what stands outside brackets
    d=0; o=[]
    for n in ns:
        d-=n['k']=='close' and n['t']!='!'
        if d==0: o.append(n)
        d+=n['k']=='open'
    return o
def diff(ns): return bool(re.fullmatch(r'(?:d[²³ⁿ]?[a-zA-Zθ]?\u20d7?[²³ⁿ]?|(?:∂[²³ⁿ]?[a-zA-Zθφρ]?\u20d7?[²³ⁿ]?)+)',''.join(n['t']+('²' if n.get('sup') else '') for n in ns if n['k']!='ws'))) and ns[0]['t'] in('d','∂')
def runs(ns,lv=0):
    o=[]; prev=None; ns=[n for n in ns if n['k']!='ws']
    def put(t,it=0,sh=None): o.append((t,it,sh))
    def sp(c=' '):
        if o and not o[-1][0].endswith((' ','\u2009')): put(c)
    for i,n in enumerate(ns):
        k=n['k']; nx=ns[i+1] if i+1<len(ns) else None; nk=nx and nx['k']; after=nk
        if nk=='sp' and i+2<len(ns): after=ns[i+2]['k'] if not(ns[i+2]['k']=='ord' and ns[i+2]['t']=='d') else 'd'
        if k=='sp':
            if o and prev not in('bin','rel','big','fn'): sp(n['t'] if lv or not(nx and nx['t']=='d') else ' ')
            continue
        if k in('bin','rel'):
            un=k=='bin' and n['t'] in '−+±∓' and prev in(None,'bin','rel','open','pu','fn','big')
            if un: put(n['t']); prev='un'; continue
            if lv: put(n['t'])
            else: sp(); put(n['t']); put(' ')
            prev=k; continue
        if k=='sl': put('/'); prev='sl'; continue
        if k=='pu':
            put(n['t']); 
            if nx and not lv: put(' ')
            elif nx: put(' ' if n['t']!=',' else ',' and ', '[1:])
            prev=k; continue
        if k=='cases':
            for j,(a,c) in enumerate(n['rows']):
                if j: put(', and ' if j==len(n['rows'])-1 else ', ')
                o.extend(runs(a,lv)); put(' for '); o.extend(runs(c,lv))
            prev='text'; continue
        op=prev in OPERAND
        if k=='fn':
            if op: sp()
            put(n['t']); script(n,o,lv)
            if nk not in('open','frac'): put(' ')
            prev='fn'; continue
        if k=='big':
            if op: sp()
            put(n['t']); script(n,o,lv)
            if nx: put(' ')
            prev='big'; continue
        if k=='frac':
            a,b=n['a'],n['b']; ta,tb=plain(runs(a,1)),plain(runs(b,1)); num=re.fullmatch(r'\d+',ta) and re.fullmatch(r'\d+',tb)
            if diff(a) and (diff(b) and len(b)>1):
                if op: sp()
                o.extend(runs(a,lv)); put('/'); o.extend(runs(b,lv)); script(n,o,lv)
                if nk in('ord','open','fn','frac','num','sqrt'): put(' ')
                prev='frac'; continue
            mixed=num and prev=='num'
            if num and (ta,tb)==('1','2') and not n.get('sup') and prev not in('ord','close','fn') and not lv: put('½'); prev='frac'; continue
            par=(op and not mixed) or prev=='fn' or after in('ord','open','fn','frac','num','sqrt','text','big') or n.get('sup')
            if mixed: put(' ')
            if par: put('(')
            neg=a and a[0]['k']=='bin'; terms=[x for j,x in enumerate(outer(a)) if x['k'] in('bin','rel') and j or x['k']=='sl']
            pa=bool(terms) or any(x['k'] in('fn','frac','big') or x['k']=='text' and ' ' in x['t'] for x in outer(a)) and not whole(a) or neg and prev in('bin','un') and not par
            if pa: put('(')
            o.extend(runs(a,lv))
            if pa: put(')')
            put('/')
            if len(b)==1 and b[0]['k']=='fn' and re.fullmatch('[a-z]+',tb.strip()): put(tb.strip()); script(n,o,lv); prev='frac'; continue  # 1/tan, only the name
            pb=not(whole(b) or diff(b))
            if pb: put('(')
            o.extend(runs(b,lv))
            if pb: put(')')
            if par: put(')')
            script(n,o,lv); prev='frac'; continue
        if k=='sqrt':
            rt={'3':'∛','4':'∜'}.get(plain(runs(n['r'],1))) if n['r'] else None
            if n['r'] and not rt:
                if op: put('\u2009')
                o.extend((t,it,'super') for t,it,_ in runs(n['r'],1))
            a=n['a']; one=len(a)==1 and a[0]['k'] in('num','ord') and not a[0].get('sup') and not a[0].get('sub')
            if n.get('sup'): put('(')
            put(rt or '√')
            if not one: put('(')
            o.extend(runs(a,lv))
            if not one: put(')')
            if n.get('sup'): put(')')
            script(n,o,lv)
            if one and nk in('ord','num','sqrt'): put('\u2009')
            prev='sqrt'; continue
        if k=='grp': o.extend(runs(n['b'],lv)); script(n,o,lv); prev='grp' if n['b'] else prev; continue
        if k=='num' and op and prev in('ord','close','frac') and not lv: put('\u2009')
        if n['t']=='d' and op and nk=='ord' and nx.get('it') and prev in('close','ord','num') and not lv: sp()
        put(n['t'],2 if n.get('it')==2 else 1 if n.get('it') else 0)
        if n.get('pr'): put('′'*n['pr'])
        script(n,o,lv); prev=k
    return o
def script(n,o,lv):
    for w,U,sh in(('sub',SUB,'sub'),('sup',SUP,'super')):
        if n.get(w) is None: continue
        r=runs(n[w],1); t=plain(r)
        if all(c in U for c in t) and (lv or w=='sub' or n['k']!='big') and not (lv==0 and n['k']=='big'): o.append((''.join(U[c] for c in t),0,None))
        elif lv==0: o.extend((a,it,sh) for a,it,_ in r)
        elif w=='sup': o.append(('^',0,None)); o.append(('(',0,None)) if len(t)>1 else None; o.extend(r); o.append((')',0,None)) if len(t)>1 else None
        else: o.extend(r)
def depth(ns,of=('frac','sqrt')):
    d=0
    for n in ns or []:
        for w in('a','b','sup','sub','r'):
            if n.get(w): d=max(d,depth(n[w],of)+(n['k'] in of and w in 'ab'))
        for r in n.get('rows',[]): d=9
    return d
def math(t): return P(t).nodes()
def trim(r):  # no space at the end
    while r and not r[-1][0].strip(): r=r[:-1]
    return r[:-1]+[(r[-1][0].rstrip(' \u2009'),*r[-1][1:])] if r else r
def big(t):  # better on a line of its own: a fraction in a fraction, a long fraction line, an integral or limit of a fraction
    ns=math(t); s=plain(runs(ns)); f='\\frac' in t
    return depth(ns)>1 or f and (len(s)>38 or re.search(r'\\i*o?int',t) or '\\lim' in t or '\\sum' in t) or len(s)>58
# ---------- text -> runs with marks ----------
def T(s,m): return {'type':'text','text':s,**({'marks':m} if m else {})}
M={'b':{'type':'bold'},'i':{'type':'italic'}}
def inline(s,bold=False,ital=False):
    o=[]; s=re.sub(r'\$\\texttt\{([^{}$]*)\}\$',r'`\1`',s)
    for x in re.split(r'(`[^`]+`|(?<!\\)\$[^$\n]+\$|\*\*\*.+?\*\*\*|\*\*.+?\*\*|(?<![\w*])\*[^*\s](?:[^*]*[^*\s])?\*(?![\w*])|\[[^\]]+\]\([^)\s]+\))',s):
        if not x: continue
        if x[0]=='`' and len(x)>2: o.append(T(x[1:-1],[{'type':'code'}]))
        elif x[0]=='$' and len(x)>2 and x[-1]=='$':
            for t,it,sh in trim(runs(math(x[1:-1]))):
                if t: o.append(T(t,([M['b']] if bold or it==2 else [])+([M['i']] if ital else [])+([{'type':'baseline','shift':sh}] if sh else [])))
        elif x.startswith('***') and x.endswith('***') and len(x)>6: o+=inline(x[3:-3],True,True)
        elif x.startswith('**') and x.endswith('**') and len(x)>4: o+=inline(x[2:-2],True,ital)
        elif x[0]=='*' and x[-1]=='*' and len(x)>2: o+=inline(x[1:-1],bold,True)
        elif re.fullmatch(r'\[[^\]]+\]\([^)\s]+\)',x):
            a,u=re.fullmatch(r'\[([^\]]+)\]\(([^)\s]+)\)',x).groups(); o.append({'type':'mention','attrs':{'ref':u}} if u.startswith('file/') else T(a,([M['b']] if bold else [])+[{'type':'link','href':u}]))
        else: o.append(T(re.sub(r'\\([$*_#\[\]|])',r'\1',x.replace('&#91;','[').replace('&amp;','&').replace('&lt;','<').replace('&gt;','>')),([M['b']] if bold else [])+([M['i']] if ital else [])))
    r=[]
    for t in o:  # neighbours with the same marks become one piece
        if r and 'text' in r[-1] and 'text' in t and r[-1].get('marks')==t.get('marks'): r[-1]['text']+=t['text']
        else: r.append(t)
    return r
def para(s,**a): return {'type':'paragraph',**({'attrs':a} if a else {}),'content':inline(s)}
def code(t): return {'type':'codeBlock','attrs':{'language':'latex'},'content':[{'type':'text','text':t}]}
def rows(s):  # a line with a matrix: the matrix gets a line of its own, and the sentence goes on below it
    o=[]
    for x in re.split(r'((?<!\\)\$[^$\n]*\\begin\{[a-z]matrix\}[^$\n]*\$(?:[.,;]?”|[.,;])?)',s):
        if '\\begin{' in x: a,b=x[1:].rsplit('$',1); o.append(code(a+('' if b=='.' else b if not b.endswith('”') else '\\text{'+b+'}'))); STAT['own line']+=1
        elif x.strip(): o.append(para(x.strip()))
    return o
def tall(n):  # a picture that would be higher than the screen in the 672 px wide text column gets a smaller display size
    from PIL import Image
    w,h=Image.open(f'{B}/app/figs/{n}.webp').size
    return {'dims':{'w':round(560*w/h),'h':560},'align':'center'} if min(672,w)*h/w>560 else {}
def cell(s):  # a table cell of a document takes no typeset formula: a matrix in it is written with tall brackets, one line for each of its rows
    o=[]
    for x in re.split(r'((?<!\\)\$\\begin\{[bp]matrix\}[^$]*\\end\{[bp]matrix\}\$)',s):
        if '\\begin{' in x:
            k,b=re.fullmatch(r'\$\\begin\{([bp])matrix\}(.*)\\end\{[bp]matrix\}\$',x).groups(); R=[[plain(trim(runs(math(e)))) for e in r.split('&')] for r in b.split('\\\\')]; n=len(R); assert n>1 and len({len(r) for r in R})==1,(s,R)
            w=[max(len(r[c]) for r in R) for c in range(len(R[0]))]; L,G=('⎡⎢⎣','⎤⎥⎦') if k=='b' else ('⎛⎜⎝','⎞⎟⎠')
            for m,r in enumerate(R): h=0 if m==0 else 2 if m==n-1 else 1; o.append({'type':'paragraph','content':[T(f"{L[h]} "+'  '.join(e.rjust(w[c],'\u2007') for c,e in enumerate(r))+f" {G[h]}",None)]})
        elif x.strip(): o.append(para(x.strip()))
    return o or [{'type':'paragraph'}]
def split(s,q=False):  # a line whose last formula is big: the line, then the formula on its own
    if re.search(r'\\begin\{[a-z]matrix\}',s): return rows(s)
    m=re.search(r'(?<!\\)\$([^$\n]+)\$([.,;]?)$',s)
    if q and m and (depth(math(m[1]),('frac',))<2 or '(a)' in s or '(A)' in s): return [para(s)]  # a question stays one line where it can: its answer opens under it
    if not m or not big(m[1]) or len(s[:m.start()].rstrip('* '))<2 or s[:m.start()].count('**')%2: return [para(s)]
    a=s[:m.start()].rstrip(); STAT['own line']+=1
    return [para(a),code(m[1]+('' if m[2]=='.' else m[2]))]
STAT={'own line':0,'formulas':0}
def blocks(L,key,blobs,used,inner=False):
    o=[]; i=0; num=re.compile(r'^(\d+)\. (.*)$')
    while i<len(L):
        ln=L[i]
        if not ln.strip(): i+=1; continue
        if ln.startswith('```latex'):
            j=L.index('```',i); o.append(code('\n'.join(L[i+1:j]))); i=j+1; continue
        m=re.match(r'^(#{1,3}) (.*)$',ln)
        if m:
            o.append(para(m[2],heading=len(m[1]))); i+=1
            if m[2]=='Check yourself': o.append(para('Open a question to see its answer.'))
            continue
        m=re.match(r'^&#91;image: Figure (\d+)\. (.*)\\\]$',ln)
        if m:
            n=f"u{key.split('-')[0]}l{key.split('-')[1]}-f{m[1]}"; used.append(n); alt=re.sub(r'\$([^$]+)\$',lambda x:plain(runs(math(x[1]))),prime(m[2])).replace('\\','')
            o.append({'type':'paragraph','content':[{'type':'media','attrs':{'blob':blobs[n],'alt':f'Figure {m[1]}. {alt}',**tall(n)}}]}); i+=1; continue
        m=re.match(r'^\*Diagram: Step-by-step animation \((.*)\)\*$',ln)
        if m: o.append({'type':'paragraph','content':[T('▶ ',None),T('Play this animation in the app',[{'type':'link','href':f'{APP}#/lesson/{key}'}]),*inline(': '+m[1][0].lower()*(not m[1][1:2].isupper())+m[1][0]*m[1][1:2].isupper()+prime(m[1][1:])+'.')]}); i+=1; continue
        if ln.startswith('> '): o.append({'type':'blockquote','content':split(ln[2:])}); i+=1; continue
        if ln=='- Answer':
            j=i+1; b=[]
            while j<len(L) and (L[j].startswith('  ') or not L[j].strip()): b.append(L[j][2:]); j+=1
            q=o[-1] if o and o[-1].get('q') else None  # a question of one line becomes the title that opens its own answer
            it={'type':'listItem','attrs':{'toggle':True},'content':[o.pop() if q else para('Answer')]+blocks(b,key,blobs,used,True)}
            if q and q['q']==2 and o and o[-1].get('qs'): o[-1]['content'].append(it)
            else: o.append({'type':'list','attrs':{'kind':'bullet'},'content':[it],**({'qs':1} if q and q['q']==2 else {})})
            i=j; continue
        if ln.startswith('1. '):  # a numbered list, also with empty lines between; questions (an answer follows) and broken lists keep their typed numbers
            j=i; run=[]
            while j<len(L) and (num.match(L[j]) and int(num.match(L[j])[1])==len(run)+1 or not L[j].strip()):
                if L[j].strip(): run.append(num.match(L[j])[2])
                j+=1
            more=next((int(num.match(x)[1]) for x in L[j:] if num.match(x)),0)
            if len(run)>1 and more!=len(run)+1 and not(j<len(L) and L[j]=='- Answer'):
                o.append({'type':'list','attrs':{'kind':'ordered'},'content':[{'type':'listItem','content':split(x)} for x in run]}); i=j; continue
        if ln.startswith('- '):
            kind='bullet'; it=[]
            while i<len(L) and L[i].startswith('- ') and L[i]!='- Answer': it.append({'type':'listItem','content':split(L[i][2:])}); i+=1
            o.append({'type':'list','attrs':{'kind':kind},'content':it}); continue
        m=num.match(ln)
        if m and not inner: o+=ask(split(f'**{m[1]}.** {m[2]}',True),2); i+=1; continue
        if ln.startswith('|'):
            R=[]
            while i<len(L) and L[i].startswith('|'): R.append([c.strip().replace('\x02','|') for c in re.split(r'(?<!\\)\|',re.sub(r'(?<!\\)\$[^$\n]+\$',lambda x:x[0].replace('|','\x02'),L[i]))[1:-1]]); i+=1
            assert set(''.join(R[1]))<=set('-: '),(key,R[1]); assert len({len(r) for r in R})==1,(key,R)
            o.append({'type':'table','content':[{'type':'row','content':[{'type':'cell',**({'attrs':{'header':True}} if j==0 else {}),'content':cell(c)} for c in r]} for j,r in enumerate(R) if j!=1]}); continue
        o+=ask(split(ln,True),1) if ln.startswith('**Quick check.**') else split(ln); i+=1
    return o
def prime(s): return re.sub(r"\b([a-zA-Z])('{1,2})(?=\W|$)",lambda m:m[1]+'′'*len(m[2]),s)
def ask(b,n):
    if len(b)==1: b[0]['q']=n
    return b
def clean(x):  # without the working marks
    if isinstance(x,list): return [clean(y) for y in x]
    return {k:clean(v) for k,v in x.items() if k not in('q','qs')} if isinstance(x,dict) else x
def check(k,x,incode=False):  # nothing of the source's own signs may be left in the text
    if isinstance(x,list): [check(k,y,incode) for y in x]
    elif isinstance(x,dict):
        if x.get('type')=='text' and not incode and {'type':'code'} not in x.get('marks',[]): assert not re.search(r'\\|\*\*|&#|[\^_]\{|(?<!\w)\*\w|\$(?!\d)',x['text']),(k,x['text'])
        for y in x.values(): check(k,y,x.get('type')=='codeBlock')
if __name__=='__main__':
    out=sys.argv[1]; keys=sys.argv[2:] or [os.path.basename(f)[:-3] for f in glob.glob(f'{B}/md/[a-z]*.md')]; keys.sort(key=lambda k:[int(x) for x in re.findall(r'\d+',os.path.basename(k))])
    f=f'{out}/blobs.txt'; blobs=dict(l.split() for l in open(f) if l.strip()) if os.path.exists(f) else {}
    class D(dict):
        def __missing__(s,k):
            if os.environ.get('TRY'): return 'blob/none'
            raise SystemExit(f'no blob for picture {k}')
    for k in keys:
        f=k if k.endswith('.md') else f'{B}/md/{k}.md'; k=os.path.basename(f)[:-3]; t=open(f,encoding='utf8').read(); used=[]; b=clean(blocks(t.split('\n'),k,D(blobs),used)); s=json.dumps(b,ensure_ascii=False,separators=(',',':'))
        check(k,b)
        open(f'{out}/{k}.json','w',encoding='utf8').write(s); print(k,'blocks',len(b),'figures',len(used),'KB',len(s.encode())//1024,STAT); STAT.update({x:0 for x in STAT})
