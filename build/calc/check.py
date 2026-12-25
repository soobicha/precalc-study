"""python3 calc/check.py c1-1 ...: recomputes the numbers of a guide (calc/chk/<key>.py) with sympy"""
import sys,os,glob
import sympy as sp
from sympy import *
H=os.path.dirname(os.path.abspath(__file__)); N0=[0]
x,y,t,h,k,n,u,a,b,c,r,s,w,z,C=sp.symbols('x y t h k n u a b c r s w z C',real=True); th=sp.Symbol('theta',real=True)
def _c(ok,*m):
    N0[0]+=1
    if not ok: raise AssertionError(*m)
def eq(p,q): d=sp.simplify(sp.sympify(p)-sp.sympify(q)); _c(d==0 or abs(complex(d.subs({v:sp.Rational(37,29) for v in d.free_symbols}).evalf()))<1e-9 and abs(complex(d.subs({v:sp.Rational(11,17) for v in d.free_symbols}).evalf()))<1e-9,p,'is not',q,'difference',d)
def ok(c): _c(bool(c),'not true')
def near(p,q,tol=6e-3): v=complex(sp.N(p)); _c(abs(v-complex(sp.N(q)))<=tol*max(1,abs(complex(sp.N(q)))) ,p,'=',v,'not',q)
def lim(f,p,L,side='+-',v=None):
    v=v or (sorted(sp.sympify(f).free_symbols,key=str) or [x])[0]
    got=[sp.limit(f,v,p,d) for d in (side if p not in (sp.oo,-sp.oo) else '-')]; _c(all(sp.simplify(g-L)==0 if L not in (sp.oo,-sp.oo) else g==L for g in got),'limit',f,p,'is',got,'not',L)
def D(f,df,v=x): eq(sp.diff(f,v),df)
def I(f,lo,hi,val,v=x): 
    got=sp.integrate(f,(v,lo,hi)); _c(abs(complex(sp.N(got-val)))<1e-9,'integral',f,'is',got,'not',val)
def A(f,F,v=x): eq(sp.diff(F,v),f)
def root(f,*rs,v=x): _c(all(abs(sp.N(f.subs(v,q)))<1e-9 for q in rs) or sorted(map(sp.N,sp.solveset(f,v,sp.S.Reals)))==sorted(map(sp.N,rs)),'roots',f,rs)  # putting the numbers in comes first: solving can take minutes
def S(f,pts,signs,v=x):
    """the signs of f at the test points: S(f,[-1,2],'+-')"""
    got=''.join('+' if q>0 else '-' if q<0 else '0' for q in (float(sp.N(sp.sympify(f).subs(v,p))) for p in pts)); _c(got==signs,'signs',f,'are',got,'not',signs)
bad=0
for key in sys.argv[1:] or sorted(os.path.basename(f)[:-3] for f in glob.glob(H+'/chk/*.py')):
    N0[0]=0; g={n:v for n,v in globals().items() if not n.startswith('_')}
    for i,ln in enumerate(open(f'{H}/chk/{key}.py',encoding='utf8').read().split('\n'),1):
        for st in (ln.split(';') if not ln.startswith((' ','def','for','assert')) else [ln]):
            if not st.strip() or st.strip()[0]=='#': continue
            try: exec(st.strip(),g)
            except Exception as e: bad+=1; print(key,'line',i,st.strip()[:110],'->',type(e).__name__,*[str(q)[:120] for q in e.args])
    src=f'{H}/src/{key}.txt'
    if os.path.exists(src):  # a rewrite can leave the old title or the old first paragraph above the new one
        top=[_q for _q in open(src,encoding='utf8').read().split('\n') if _q.strip()][:5]
        for _q,_r in zip(top,top[1:]):
            if len(set(_q.split())&set(_r.split()))>.8*min(len(set(_q.split())),len(set(_r.split()))): bad+=1; print(key,"the opening says this twice:",_r[:90])
    print(key,N0[0],'checks')
sys.exit(bad>0)
