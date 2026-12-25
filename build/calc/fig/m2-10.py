from numpy import *
from matplotlib.colors import LinearSegmentedColormap as LC
def V(t,F,c='#8a97a3',R_=2.4,n=8,k=.85,at=(0,0)): return vfield(P((-R_+at[0],R_+at[0]),(-R_+at[1],R_+at[1]),t,eq=True,axes=False),F,n=n,c=c,k=k)
def wheel(p,d,r=.62,a=.3,at=(0,0),q=.95,ms=5):
    X,Y=at; p.ell(X,Y,r,r,fc='white',ec=O,lw=2.4)
    for k in range(4): p.seg((X,Y),(X+r*cos(a+k*pi/2),Y+r*sin(a+k*pi/2)),O,3)
    if d:
        T=linspace(.5,2.6,40) if d>0 else linspace(2.6,.5,40); q=q*r/.62; p.par(lambda s:X+q*cos(s),lambda s:Y+q*sin(s),T[0],T[-4],R,2.6).arr((X+q*cos(T[-5]),Y+q*sin(T[-5])),(X+q*cos(T[-1]),Y+q*sin(T[-1])),R,2.6)
    return p.pt(X,Y,None,ms=ms)
fig(0,'wheel','Curl 2, curl −2, curl 0.',[wheel(V('$(-y,\\,x)$',lambda x,y:(-y,x)),1),wheel(V('$(y,\\,-x)$',lambda x,y:(y,-x)),-1),wheel(V('$(x,\\,y)$',lambda x,y:(x,y)),0)],w=12,h=4)
p=wheel(P((-2.6,2.6),(-2.2,2.2),None,eq=True,axes=False),0,.95).arr((1.15,-.7),(1.15,.7),G,3.4).arr((-1.15,.7),(-1.15,-.7),G,3.4).arr((.7,1.15),(-.7,1.15),B,3.4).arr((-.7,-1.15),(.7,-1.15),B,3.4)
for x,y,t,c in((1.75,0,'up',G),(-1.85,0,'down',G),(0,1.55,'to the left',B),(0,-1.6,'to the right',B)): p.txt(x,y,t,c=c,fs=17)
fig(0,'pairs','Two pairs of arrows. Each pair pushes the wheel counterclockwise.',[p],w=6,h=5)
W=lambda t,F:V(t,F,c=B,n=7).ell(0,0,.95,.95,ec=O,lw=2,ls='--').pt(0,0,None,ms=5)
fig(0,'six','Positive, negative or zero at the center?',[W('A',lambda x,y:(-y,x)),W('B',lambda x,y:(-x+1.4*y,-1.4*x-y)),W('C',lambda x,y:(-y,-x)),W('D',lambda x,y:(0,1+.36*x)),W('E',lambda x,y:(1+.36*y,0)),W('F',lambda x,y:(1+.36*x,0))],w=11.5,h=7.8,cols=3,ws=.1,hs=.16)
a=vfield(P((-.2,6.2),(-.35,5.2),'straight, but with curl',eq=True,axes=False),lambda x,y:(maximum(y,0),0),c='#8a97a3',k=1.0,xs=[.5,1.6,2.7,3.8,4.9],ys=[0,.75,1.5,2.25,3,3.75,4.5]).rect(-.2,-.35,6.4,.3,fc='#d9c7a3',ec='#d9c7a3',lw=0,al=1); wheel(a,-1,.62,at=(3,2.25))
dr=lambda x,y:(-y/(x*x+y*y),x/(x*x+y*y)); b=P((-3,3),(-2.6,2.6),'in circles, but without curl',eq=True,axes=False)
for r in(.75,1.35,2.0,2.55):
    b.ell(0,0,r,r,ec='#c5ced8',lw=1.2)
    for k in range(6): t=k*pi/3+.25+r; l=.62/r; b.arr((r*cos(t),r*sin(t)),(r*cos(t)-l*sin(t),r*sin(t)+l*cos(t)),'#8a97a3',2)
b.ell(0,0,.2,.2,fc=K,ec=K); wheel(b,0,.42,at=(1.85,0))
fig(0,'streams','The small wheel decides, not the shape of the big paths.',[a,b],w=11,h=4.9)
b=vfield(P((.55,3.65),(-.15,2.15),None,eq=True,axes=False),lambda x,y:(x*y,x*x),c='#aab6c2',k=.8,lw=1.4,xs=[.8,1.25,1.75,2.25,2.75,3.2],ys=[0,.3,.75,1.25,1.7]).rect(1.5,.5,1,1,'#fdf3e6',K,1.6,.75).pt(2,1,'$(2,1)$',c=K,dx=0,dy=-17,ha='center',ms=6,fs=14)
for p_,q_,t,x,y,c in(((1.5,.5),(2.5,.5),'$+1$',2,.31,R),((2.5,.5),(2.5,1.5),'$+6.25$',2.78,1,R),((2.5,1.5),(1.5,1.5),'$-3$',2,1.69,B),((1.5,1.5),(1.5,.5),'$-2.25$',1.21,1,B)): b.arr(p_,q_,c,4.4,ms=18).txt(x,y,t,c=c,fs=17,bg=True)
fig(0,'lap','One lap, counterclockwise: $1+6.25-3-2.25=2$. Red: with the wind. Blue: against it.',[b],w=7,h=5.2)
p=P((-1.9,5.05),(-1.9,5.05),None,eq=True,xt=[(0,'0'),(pi/2,'$\\frac{\\pi}{2}$'),(pi,'$\\pi$'),(3*pi/2,'$\\frac{3\\pi}{2}$')],yt=[(0,'0'),(pi/2,'$\\frac{\\pi}{2}$'),(pi,'$\\pi$'),(3*pi/2,'$\\frac{3\\pi}{2}$')]); cm=LC.from_list('d',['#6fa8dc','#ffffff','#f3b06f']); X_,Y_=meshgrid(linspace(-1.9,5.05,260),linspace(-1.9,5.05,260))
p.op(lambda ax:ax.imshow(cos(X_)+cos(Y_),extent=(-1.9,5.05,-1.9,5.05),origin='lower',cmap=cm,vmin=-2,vmax=2,aspect='equal',zorder=.3))
vfield(p,lambda x,y:(-sin(y),sin(x)),n=14,c=K,k=1.05,lw=1.5); p.txt(0,-.62,'2',c='#b35f0d',fs=16,bg=True).txt(pi,pi-.62,'−2',c='#1f5fa8',fs=16,bg=True).txt(pi,-.62,'0',c=D,fs=16,bg=True).txt(-.0,pi-.62,'0',c=D,fs=16,bg=True)
for x,y in((0,0),(pi,pi),(pi,0),(0,pi)): p.pt(x,y,None,ms=7)
fig(0,'whirls','The ground is colored by the curl $\\cos x+\\cos y$: orange plus, blue minus.',[p],w=6.6,h=6.2)
def disk(sg,t):
    s=S3((-1.35,1.35),(-1.35,1.35),(-1.9,2.0),t,box=False,view=(-60,20),scale=(1,1,1.44)); n=array([.35,-.25,1]);n=n/linalg.norm(n); e1=cross(n,[0,1,0]);e1=e1/linalg.norm(e1); e2=cross(n,e1)
    c=lambda t,r=1.3:tuple(r*cos(t)*e1+r*sin(t)*e2); s.face3([c(t) for t in linspace(0,2*pi,61)],fc='#dbe8f4',ec=B,lw=2,al=.9)
    for k in range(3): a=k*2*pi/3+.3; s.cur(lambda t:c(t,1),a,a+1.1,O,3,lift=8).arr3(c(a+1.05,1),c(a+1.4,1),O,3,lift=8) if sg>0 else s.cur(lambda t:c(t,1),a+.3,a+1.4,O,3,lift=8).arr3(c(a+.35,1),c(a,1),O,3,lift=8)
    s.cur(lambda t:tuple(n*t),-1.9,1.9,D,1.4,'--',lift=(1 if sg>0 else .2))
    if sg>0: s.arr3((0,0,0),tuple(n*1.8),R,3.8,lift=9)
    else: s.arr3(tuple(-n*.62),tuple(-n*1.8),R,3.8,lift=9)
    return s.pt(0,0,0,None,lift=10)
fig(0,'hand','Thumb along the arrow, fingers in the direction of the turning.',[disk(1,'counterclockwise from above'),disk(-1,'clockwise from above')],w=10,h=5.4)
s=S3((-1.7,4.8),(-1.7,4.8),(0,4.9),None,box=False,view=(-68,27),scale=(1,1,.75)); s.face3([(-1.7,-1.7,0),(4.8,-1.7,0),(4.8,4.8,0),(-1.7,4.8,0)],fc='#f3f6f9',ec='#c5ced8',lw=1,al=1)
for x in linspace(-1.35,4.45,11):
    for y in linspace(-1.35,4.45,11):
        u,v=-sin(y)*.42,sin(x)*.42
        if hypot(u,v)>.05: s.arr3((x,y,0),(x+u,y+v,0),'#8a97a3',1.3,lift=2,ms=7)
for X,sg,c in((0,1,O),(pi,-1,B)):
    s.cur(lambda t:(X,X,t),0,5,D,1.2,'--',lift=4)
    for z in(1.05,3.35):
        s.face3([(X+.55*cos(t),X+.55*sin(t),z) for t in linspace(0,2*pi,41)],fc='#fbe3c8' if sg>0 else '#d3e4f5',ec=c,lw=2.2,al=.95)
        q=lambda t:(X+.78*cos(sg*t),X+.78*sin(sg*t),z); s.cur(q,-2.6,-.5,c,2.4,lift=9).arr3(q(-.55),q(-.2),c,2.4,lift=9)
        s.arr3((X,X,z),(X,X,z+sg*(1.35 if sg>0 else .95)),R,4,lift=12)
s.t3(0,0,5.25,'up').t3(pi,pi,5.25,'down')
fig(0,'room','Over each whirl stands a column. The arrow of the curl points up or down.',[s],w=7.6,h=6)
def det(col,t):
    p=P((-.3,6.3),(-.2,5.4),None,axes=False); T=(('$\\hat{\\imath}$','$\\hat{\\jmath}$','$\\hat{k}$'),('$\\frac{\\partial}{\\partial x}$','$\\frac{\\partial}{\\partial y}$','$\\frac{\\partial}{\\partial z}$'),('$P$','$Q$','$R$')); X=(1.1,3,4.9); Y=(4.6,3.05,1.5); cc=(O,G,'#8b5fbf')[col]
    p.rect(X[col]-.75,.85,1.5,3.0,fc='#e2e6eb',ec='#e2e6eb',lw=0,al=1).rect(X[col]-.6,4.05,1.2,1.1,fc='white',ec=cc,lw=2.4)
    for j in range(3):
        for i in range(3):
            on=(j==0 and i==col) or (j>0 and i!=col); p.txt(X[i],Y[j],T[j][i],c=(cc if j==0 and i==col else K if on else '#aab3bd'),fs=(25 if j==1 else 21))
    a,b=[i for i in range(3) if i!=col]; p.arr((X[a]+.35,2.72),(X[b]-.35,1.8),R,2.2).arr((X[b]-.35,2.72),(X[a]+.35,1.8),B,2.2)
    p.seg((.15,.85),(.15,5.15),K,2).seg((5.85,.85),(5.85,5.15),K,2)
    return p.txt(3,.22,t,c=cc,fs=16)
fig(0,'cover','Cover a column. Red product minus blue product. In the middle, change the sign.',[det(0,'$R_y-Q_z$'),det(1,'$-(R_x-P_z)=P_z-R_x$'),det(2,'$Q_x-P_y$')],w=13,h=4.4,ws=.08)
m=P((0,12),(0,6.4),None,axes=False)
for y,nm,a,b,c1,c2,col in((5.3,'gradient  $\\nabla$','scalar field $f$','vector field $\\nabla f$',K,K,R),(3.2,'divergence  $\\nabla\\cdot$','vector field $F$','scalar field',K,K,B),(1.1,'curl  $\\nabla\\times$','vector field $F$','vector field',K,K,G)):
    m.rect(4.3,y-.6,3.4,1.2,fc='white',ec=col,lw=2).txt(6,y,nm,c=col,fs=16).arr((3.4,y),(4.25,y),K).arr((7.75,y),(8.6,y),K).txt(1.7,y,a,fs=15).txt(10.3,y,b,fs=15)
fig(0,'chain','Check at each step whether the input fits.',[m],w=8.4,h=4)
