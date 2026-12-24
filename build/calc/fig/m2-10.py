from numpy import *
def V(t,F,c='#8a97a3',R_=2.4,n=8): return vfield(P((-R_,R_),(-R_,R_),t,eq=True,axes=False),F,n=n,c=c)
def wheel(p,d,r=.62,a=.3):
    p.ell(0,0,r,r,fc='white',ec=O,lw=2.4)
    for k in range(4): p.seg((0,0),(r*cos(a+k*pi/2),r*sin(a+k*pi/2)),O,3)
    if d:
        T=linspace(.5,2.6,40) if d>0 else linspace(2.6,.5,40); q=.95; p.par(lambda s:q*cos(s),lambda s:q*sin(s),T[0],T[-4],R,2.6).arr((q*cos(T[-5]),q*sin(T[-5])),(q*cos(T[-1]),q*sin(T[-1])),R,2.6)
    return p.pt(0,0,None,ms=5)
fig(1,'wheel','Curl 2, curl −2, curl 0.',[wheel(V('$(-y,\\,x)$',lambda x,y:(-y,x)),1),wheel(V('$(y,\\,-x)$',lambda x,y:(y,-x)),-1),wheel(V('$(x,\\,y)$',lambda x,y:(x,y)),0)],w=12,h=4)
p=wheel(P((-2.6,2.6),(-2.1,2.1),None,eq=True,axes=False),0,.95).arr((1.15,-.7),(1.15,.7),G,3.4).arr((-1.15,.7),(-1.15,-.7),G,3.4).arr((.7,1.15),(-.7,1.15),B,3.4).arr((-.7,-1.15),(.7,-1.15),B,3.4).txt(1.85,0,'$Q_x>0$',c=G,fs=17).txt(0,1.6,'$P_y<0$',c=B,fs=17)
fig(2,'pairs','Two pairs of arrows. Each pair pushes the wheel counterclockwise.',[p],w=6,h=5)
s=S3((-1.6,1.6),(-1.6,1.6),(-.6,2),None,box=False,view=(-60,24)); n=array([.35,-.25,1]);n=n/linalg.norm(n); e1=cross(n,[0,1,0]);e1=e1/linalg.norm(e1); e2=cross(n,e1)
c=lambda t,r=1.3:tuple(r*cos(t)*e1+r*sin(t)*e2); s.face3([c(t) for t in linspace(0,2*pi,61)],fc='#dbe8f4',ec=B,lw=2,al=.9)
for k in range(3): a=k*2*pi/3+.3; s.cur(lambda t:c(t,1),a,a+1.1,O,3,lift=8).arr3(c(a+1.05,1),c(a+1.4,1),O,3,lift=8)
s.arr3((0,0,0),tuple(n*1.8),R,3.6,t='$\\nabla\\times F$',lift=9,dx=16,dy=6).pt(0,0,0,None,lift=10)
fig(3,'hand','Thumb along the arrow, fingers in the direction of turning.',[s],w=6,h=5)
m=P((0,12),(0,6.4),None,axes=False)
for y,nm,a,b,c1,c2,col in((5.3,'gradient  $\\nabla$','scalar field $f$','vector field $\\nabla f$',K,K,R),(3.2,'divergence  $\\nabla\\cdot$','vector field $F$','scalar field',K,K,B),(1.1,'curl  $\\nabla\\times$','vector field $F$','vector field',K,K,G)):
    m.rect(4.3,y-.6,3.4,1.2,fc='white',ec=col,lw=2).txt(6,y,nm,c=col,fs=16).arr((3.4,y),(4.25,y),K).arr((7.75,y),(8.6,y),K).txt(1.7,y,a,fs=15).txt(10.3,y,b,fs=15)
fig(4,'chain','Check at each step whether the input fits.',[m],w=8.4,h=4)
