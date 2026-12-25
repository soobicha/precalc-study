from numpy import *
from matplotlib.colors import LinearSegmentedColormap as LC
p=P((0,8.4),(0,5.2),None,axes=False)
for a,b,t,c,s in((1.8,2.6,'$P_x$',B,'stretch'),(4.8,2.6,'$P_y$',O,'turn, shear'),(1.8,.5,'$Q_x$',O,'turn, shear'),(4.8,.5,'$Q_y$',B,'stretch')): p.rect(a,b,2.8,1.9,fc='#eaf1f8' if c==B else '#fdf0e2',ec='white',lw=2).txt(a+1.4,b+1.15,t,c=c,fs=22).txt(a+1.4,b+.42,s,c=c,fs=13)
p.txt(3.2,4.85,'by $x$',fs=15).txt(6.2,4.85,'by $y$',fs=15).txt(.9,3.55,'$P$',fs=18).txt(.9,1.45,'$Q$',fs=18)
fig(0,'table','Divergence: $P_x+Q_y$ (blue). Curl: $Q_x-P_y$ (orange).',[p],w=6.6,h=4.3)
H=lambda x,y:(x,y*y/2)
q=lambda t:P((-3.3,3.3),(-3,3.9),t,eq=True,axes=False); G8=[-2.45,-1.75,-1.05,-.35,.35,1.05,1.75,2.45]
fig(0,'color','The same field $(x,\\,\\frac{1}{2}y^2)$, drawn in two ways.',[vfield(q('length shows the speed'),H,xs=G8,ys=G8,c=B,k=1.2),vfield(q('color shows the speed'),H,xs=G8,ys=G8,k=.68,same=True,color=True,lw=2)],w=9.6,h=5.2)
d=P((-3,3),(-3,3),None,eq=True,step=1,ystep=1); cm=LC.from_list('d',['#7fb0dc','#ffffff','#f3b57a']); X_,Y_=meshgrid(linspace(-3,3,200),linspace(-3,3,200)); Z_=1+Y_; Z_=where(Z_<0,Z_/2,Z_/4)
d.op(lambda ax:ax.imshow(Z_,extent=(-3,3,-3,3),origin='lower',cmap=cm,vmin=-1,vmax=1,aspect='equal',zorder=.3))
vfield(d,H,n=8,c=K,k=1.15,lw=1.6).seg((-3,-1),(3,-1),K,1.8,'--').txt(1.75,1.35,'thinner',c='#b35f0d',fs=15,bg=True).txt(1.75,-2.05,'denser',c='#1f5fa8',fs=15,bg=True)
fig(0,'density','Ground colored by the divergence $1+y$. It is 0 on the dashed line.',[d],w=6.2,h=5.9)
s=P((-2.6,5.6),(-2.6,2.6),None,eq=True,axes=False)
for r,o_ in((.6,0),(1,1),(1.5,0),(2,1)):
    for k in range(10): t=2*pi*k/10+o_*pi/10; l=.42/r; s.arr((r*cos(t),r*sin(t)),((r+l)*cos(t),(r+l)*sin(t)),'#5f7f9f',2.2)
s.ell(0,0,1,1,ec=O,lw=2.4,ls='--').ell(0,0,2,2,ec=G,lw=2.4,ls='--').ell(0,0,.15,.15,fc=B,ec=B)
s.txt(2.75,1.15,'radius 2: length $4\\pi$, speed $\\frac{1}{2}$',c=G,fs=15,ha='left').txt(2.75,.1,'radius 1: length $2\\pi$, speed 1',c=O,fs=15,ha='left').txt(2.75,-1.1,'both times $2\\pi$',c=K,fs=15,ha='left')
fig(0,'spring','The same amount of water flows through both circles.',[s],w=8.8,h=4.9)
h=P((.62,4.35),(-1.62,1.62),None,axes=False)
h.op(lambda ax:ax.fill_between(linspace(.68,4.2,120),-1/linspace(.68,4.2,120),1/linspace(.68,4.2,120),color='#e3edf7',zorder=.4))
h.f(lambda x:1/x,K,.68,4.2,3).f(lambda x:-1/x,K,.68,4.2,3)
for x in(.72,1.05,1.5,2.05,2.8):
    for u in(-.66,-.22,.22,.66):
        y=u/x; k=.24; h.arr((x,y),(x+k*x,u/(x+k*x)),B,2.2)
for x,t,d in((1,'2',.36),(2,'1',.12),(4,'0.5',0)): h.arr((x,0),(x,1/x),O,1.8).arr((x,0),(x,-1/x),O,1.8).txt(x+d,1/x+.22,'width '+t,c=O,fs=14)
fig(0,'hose','Narrower means faster: width times speed is 2 everywhere.',[h],w=8.6,h=4.4)
def five(t,V,c0):
    p=P((-2.3,2.7),(-2.15,2.25),t,axes=False,eq=True)
    for (x,y),(u,v) in V:
        p.pt(x,y,None,ms=6,c=(O if (x,y)==(0,0) else K))
        if hypot(u,v)>0: p.arr((x,y),(x+.44*u,y+.44*v),c0 if (x,y)!=(0,0) else O,3.6,ms=17)
    return p
W0=[(2,0),(1,1),(3,-1),(2,-1),(2,1)]; X0=[(0,0),(1.7,0),(-1.7,0),(0,1.7),(0,-1.7)]; V0=list(zip(X0,W0)); V1=[(a,(u-2,v)) for a,(u,v) in V0]
fig(0,'five','Left: seen from the shore. Right: seen from the boat.',[five('the five arrows',V0,B),five('after subtracting (2, 0)',V1,G)],w=10,h=4.3)
a=P((-9.2,1.2),(-.7,5.2),'$P=-2y$',eq=True,axes=False).seg((0,0),(0,4),B,6)
for y in(1,2,3,4): a.arr((0,y),(-2*y,y),R,2.8)
a.pt(0,0,None,ms=7).txt(-4.6,4.5,'speed 8',c=R,fs=15).txt(-4.9,.9,'turns with $\\frac{8}{4}=2$',c=B,fs=16)
b=P((-.9,8.2),(-.9,12.9),'$Q=3x$',eq=True,axes=False).seg((0,0),(4,0),G,6)
for x in(1,2,3,4): b.arr((x,0),(x,3*x),R,2.8)
b.pt(0,0,None,ms=7).txt(5.75,10.9,'speed 12',c=R,fs=15).txt(6.3,4.2,'turns with\n$\\frac{12}{4}=3$',c=G,fs=16)
fig(0,'sticks','Speed at the end divided by the length gives the angular speed.',[a,b],w=10,h=5.2,wr=[1.25,1])
f=lambda t,F,c:vfield(P((-2.2,2.2),(-2.2,2.2),t,eq=True,axes=False),F,n=7,c=c,k=.88)
fig(0,'split','A straight stream is half a whirl plus half a shearing field.',[f('$(y,\\,0)$',lambda x,y:(y,0),K),f('$=\\;\\frac{1}{2}(y,\\,-x)$',lambda x,y:(y/2,-x/2),O),f('$+\\;\\frac{1}{2}(y,\\,x)$',lambda x,y:(y/2,x/2),G)],w=12,h=4.3)
s=S3((-1.9,1.9),(-1.9,1.9),(-1.9,2.6),None,box=False,view=(2,16),scale=(1,1,1.18)); n=array([1,2,2])/3; e1=cross(n,[0,0,1]); e1=e1/linalg.norm(e1); e2=cross(n,e1)
s.cur(lambda t:tuple(n*t),-1.9,2.75,D,1.5,'--',lift=.2)
for z,r in((-1.05,1.0),(0,1.45),(1.05,1.0)):
    c=lambda t:tuple(n*z+r*(cos(t)*e1+sin(t)*e2)); s.cur(c,0,2*pi,'#c5ced8',1.4,lift=.05)
    m=8 if r<1.2 else 11
    for k in range(m): t=2*pi*k/m; s.arr3(c(t),tuple(array(c(t))+.42*cross(n,array(c(t)))),B,2.2,lift=.3,ms=10)
s.arr3((0,0,0),tuple(n*2.45),R,3.8,lift=6).pt(0,0,0,None,lift=7); s.t3(*(n*2.45+array([.1,.25,.28])),'(1, 2, 2)')
fig(0,'axis','Everything turns around one tilted axis. The curl points along it.',[s],w=6.4,h=6)
s=S3((-.9,3.3),(-.9,3.3),(-.6,3.6),None,box=False,view=(-34,18),scale=(1,1,1)); w=array([2,3,6])/7
for e,t in(((3.1,0,0),'$x$'),((0,3.1,0),'$y$'),((0,0,3.3),'$z$')): s.arr3((0,0,0),e,D,1.6,lift=.1,ms=11); s.t3(*(array(e)*1.07),t)
s.arr3((0,0,0),tuple(w*3.55),R,3.8,lift=5)
def prop(n,at,c,t,dx):
    n=array(n,float); at=array(at,float); g=cross(n,[.31,.57,.21]); g=g/linalg.norm(g); q=cross(n,g); o=lambda u,r=.5:tuple(at+r*(cos(u)*g+sin(u)*q))
    s.face3([o(u) for u in linspace(0,2*pi,41)],fc='#fdf3e6' if c==O else '#e6f1e8',ec=c,lw=2.2,al=.93)
    for k in range(4): s.cur(lambda u:tuple(at+(array(o(k*pi/2))-at)*u),0,1,c,2.4,lift=2)
    s.t3(*(at+array(dx)),t)
prop((1,0,0),(1.9,0,0),O,'1',(0,0,-.75)); prop((0,1,0),(0,1.9,0),O,'1.5',(0,.1,.72)); prop((0,0,1),(0,0,2.1),O,'3',(-.65,-.45,.1)); prop(w,w*2.45,G,'3.5',(.6,.55,-.25))
fig(0,'propeller','The speeds of four propellers for the curl (2, 3, 6), in radians per second.',[s],w=6.6,h=6)
q=P((-.45,4.3),(-.35,2.35),None,axes=False,eq=True)
for h_,c,t,y in((2,B,'side 2:  4',1.75),(1,O,'side 1:  3.25',1.2),(.2,R,'side 0.2:  3.01',.65)):
    q.rect(1-h_/2,1-h_/2,h_,h_,fc='none' if h_<2 else '#f3f7fb',ec=c,lw=2.6).txt(2.45,y,t,c=c,fs=16,ha='left')
q.pt(1,1,None,ms=4).txt(2.45,.14,'limit:  3',c=K,fs=16,ha='left').txt(1,.17,'$(1,1)$',c=D,fs=13)
fig(0,'shrink','The lap around the box, divided by its area, for smaller and smaller boxes.',[q],w=8,h=4.6)
