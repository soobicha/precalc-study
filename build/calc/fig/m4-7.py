from numpy import *
from c3d import heat
def box(s,a,b,c,A,B_,C,fc,ec,al,lw=1.2,hide=True):
    v=lambda i,j,k:((a,A)[i],(b,B_)[j],(c,C)[k])
    F=[((0,0,0),(1,0,0),(1,0,1),(0,0,1)),((0,0,0),(0,1,0),(0,1,1),(0,0,1)),((0,0,1),(1,0,1),(1,1,1),(0,1,1))]
    if not hide: F+=[((0,0,0),(1,0,0),(1,1,0),(0,1,0)),((0,1,0),(1,1,0),(1,1,1),(0,1,1)),((1,0,0),(1,1,0),(1,1,1),(1,0,1))]
    for f in F: s.face3([v(*q) for q in f],fc=fc,ec=ec,lw=lw,al=al)
    return s
V=(30,22)
def tank(t=None,k=1): return S3((0,5),(0,2),(0,4),t,view=V,scale=(1.3,.52,1.04),box=False,ticks=False)
def glass(s,al=.1): return box(s,0,0,0,5,2,4,'#9cc3e6',B,al,1.8,False)
s=glass(tank()); box(s,2.6,.7,2.1,3.05,1.15,2.55,O,'#7a4a12',.95,1.4); s.t3(2.8,.7,1.72,'$dx$',fs=16,bg=False).t3(3.5,.7,2.3,'$dz$',fs=16,bg=False).t3(2.12,1.1,2.88,'$dy$',fs=16,bg=False).t3(2.5,-.45,0,'5',fs=16).t3(-.35,1,0,'2',fs=16).t3(5.3,0,2,'4',fs=16)
fig(0,'tank','One tiny cube: $dV=dx\\,dy\\,dz$.',[s],w=6.8,h=5.2)
def st(k):
    s=glass(tank(['a column','a sheet','the tank'][k]),.06); n=5
    if k==2:
        for i in range(10)[::-1]: box(s,i*.5,0,0,i*.5+.44,2,4,'#a9cbe9' if i!=5 else O,'#1f4e79' if i!=5 else '#7a4a12',1,.9)
    if k==1:
        for j in range(5)[::-1]: box(s,2.5,j*.4,0,2.94,j*.4+.36,4,O,'#7a4a12',1,.9)
    if k==0:
        for h in range(8): box(s,2.5,.8,h*.5,2.94,1.16,h*.5+.47,O,'#7a4a12',1,.9)
    return s.t3(2.5,-1.0,-.5,['along $z$: $4\\,dy\\,dx$','along $y$: $8\\,dx$','along $x$: 40'][k],fs=15)
fig(1,'stages','The three rounds of $\\int_0^5\\int_0^2\\int_0^4dz\\,dy\\,dx$.',[st(0),st(1),st(2)],w=13,h=4.8)
r=lambda x,y,z:(6-z+x*y-2)/14
s=S3((0,5),(0,2),(0,4),None,view=(-38,24),scale=(1.3,.62,1.04),box=False,ticks=False)
for i in range(20):
    for k in range(16): x,z=i/4,k/4; s.face3([(x,0,z),(x+.25,0,z),(x+.25,0,z+.25),(x,0,z+.25)],fc=tuple(heat(r(x+.125,0,z+.125))),ec=None,al=1)
    for j in range(8): x,y=i/4,j/4; s.face3([(x,y,4),(x+.25,y,4),(x+.25,y+.25,4),(x,y+.25,4)],fc=tuple(heat(r(x+.125,y+.125,4))),ec=None,al=1)
for j in range(8):
    for k in range(16): y,z=j/4,k/4; s.face3([(5,y,z),(5,y+.25,z),(5,y+.25,z+.25),(5,y,z+.25)],fc=tuple(heat(r(5,y+.125,z+.125))),ec=None,al=1)
box(s,0,0,0,5,2,4,'#ffffff',K,0,1.6,False); s.pt(5,2,0,'16 grams per liter',dx=12,dy=-4).pt(0,0,4,'2',dx=-12,dy=2).t3(2.5,-.5,0,'$x$',fs=17).t3(5.35,.95,0,'$y$',fs=17)
fig(2,'salt','Blue: little salt. Orange: a lot of salt.',[s],w=7.6,h=5.2)
h=lambda x,y:3-.75*x-.5*y
def corner(t=None,view=(-128,24)): return S3((0,4.6),(0,6.8),(0,3.5),t,view=view,scale=(.95,1.2,.75),box='axes',ticks=False)
def pyr(s,al=.4): return s.face3([(0,0,0),(4,0,0),(0,6,0)],fc='#cfd8df',ec=D,lw=1.4,al=.9).face3([(4,0,0),(0,6,0),(0,0,3)],fc='#9cc3e6',ec=B,lw=2,al=al)
def pil(s,x,y,a,b,z0,z1,fc=O,ec='#7a4a12'):
    q=[(x,y),(x+a,y),(x+a,y+b),(x,y+b)]; z0=z0 if callable(z0) else (lambda x,y,k=z0:k); z1=z1 if callable(z1) else (lambda x,y,k=z1:k)
    for i in range(4): u,w=q[i],q[(i+1)%4]; s.face3([(*u,z0(*u)),(*w,z0(*w)),(*w,z1(*w)),(*u,z1(*u))],fc=fc,ec=ec,lw=1,al=.85)
    return s.face3([(*u,z1(*u)) for u in q],fc='#f3b873',ec=ec,lw=1,al=.95)
s=pil(pyr(corner()),1.0,1.6,.3,.4,0,h); s.pt(4,0,0,'4',dx=-4,dy=-18).pt(0,6,0,'6',dx=4,dy=-18).pt(0,0,3,'3',dx=-14,dy=4)
p=P((-.5,4.8),(-.6,6.8),'from straight above',eq=True,step=1,ystep=1).poly([(0,0),(4,0),(0,6)],fc='#dfe6ec',ec=K,al=1).seg((1.15,0),(1.15,4.27),O,7).pt(1.15,1.8,None,c='#7a4a12',ms=9).txt(2.95,3.6,'$3x+2y=12$',fs=16)
fig(3,'pyramid','Left: a column from the floor to the board. Right: the shadow.',[s,p],w=11,h=5.4,wr=[1.35,1])
def bod(k):
    s=corner(['below the board','between board and lid'][k])
    if k==0: pil(pyr(s),1.0,1.6,.3,.4,0,h)
    else:
        s.face3([(0,0,0),(4,0,0),(0,6,0)],fc='#e8ecef',ec=D,lw=1,al=.6).face3([(4,0,0),(0,6,0),(0,0,3)],fc='#9cc3e6',ec=B,lw=2,al=.5).face3([(4,0,0),(4,0,3),(0,6,3),(0,6,0)],fc='#cfe6cf',ec=G,lw=1.4,al=.22); pil(s,1.0,1.6,.3,.4,h,3); s.face3([(0,0,3),(4,0,3),(0,6,3)],fc='#8fcf93',ec=G,lw=2,al=.35).pt(0,0,3,'lid $z=3$',dx=-26,dy=10)
    return s
fig(4,'lid','The stick enters at the lower surface and leaves at the upper one.',[bod(0),bod(1)],w=11.4,h=5)
def sh(a,b,x,y,t,c,e): return P((-.5,6.9),(-.6,6.8),t,eq=True,step=1,ystep=1,xl=x,yl=y).poly([(0,0),(a,0),(0,b)],fc=c,ec=K,al=1).txt(a/2+1.35,b/2+.75,e,fs=15)
fig(5,'shadows','Each inner letter has its own shadow.',[sh(4,6,'x','y','inner letter $z$: floor','#dfe6ec','$3x+2y=12$'),sh(4,3,'x','z','inner letter $y$: wall','#d8ebd8','$3x+4z=12$'),sh(6,3,'y','z','inner letter $x$: wall','#fbe3cf','$2y+4z=12$')],w=12.6,h=4.6,cols=3)
s=S3((-2.6,2.6),(-1.8,3.4),(0,9.6),None,view=(-68,16),scale=(1,1,1.15),box=False,ticks=False); C=lambda t:(2*cos(t),1+2*sin(t),3+2*(1+2*sin(t)))
s.psurf(lambda r,t:(r*2*cos(t),1+r*2*sin(t),(r*2*cos(t))**2+(1+r*2*sin(t))**2),(0,1),(0,2*pi),c=B,n=26,al=.45).psurf(lambda r,t:(r*2*cos(t),1+r*2*sin(t),3+2*(1+r*2*sin(t))),(0,1),(0,2*pi),c=G,n=20,al=.38).cur(C,0,2*pi,R,3.6,lift=9)
s.face3([(2*cos(t),1+2*sin(t),0) for t in linspace(0,2*pi,60)],fc='#cfd8df',ec=D,lw=1.4,al=.8).seg3((0,1,1),(0,1,5),O,6,lift=9).seg3((0,1,0),(0,1,1),O,1.4,'--',lift=9).t3(0,-.5,8.2,'lid $z=3+2y$',c='#1e5c22',fs=14).t3(0,2.9,2.2,'bowl',c=B,fs=14).t3(0,1,-1.75,'shadow',fs=13)
p=P((-2.9,2.9),(-1.7,3.7),'the shadow',eq=True,step=1,ystep=1).poly([(2*cos(t),1+2*sin(t)) for t in linspace(0,2*pi,90)],fc='#dfe6ec',ec=R,lw=3,al=1)
for y in(-.5,0,.5,1,1.5,2,2.5): w=sqrt(4-(y-1)**2); p.seg((-w,y),(w,y),O if y==2 else '#9fb0bd',5 if y==2 else 2)
p.pt(0,1,None,ms=9).txt(.62,1.24,'$(0,1)$',fs=15,bg=True)
fig(6,'bowl','They meet where $x^2+(y-1)^2=4$.',[s,p],w=11.4,h=5.6,wr=[1.2,1])
s=S3((-.3,3.6),(-3.3,3.3),(-3.3,3.3),None,view=(-34,20),scale=(.95,1.1,1.1),box=False,ticks=False)
s.face3([(0,3*cos(t),3*sin(t)) for t in linspace(0,2*pi,60)],fc='#fbe3cf',ec='#a85708',lw=2,al=.9).psurf(lambda r,t:(3-3*r,3*r*cos(t),3*r*sin(t)),(0,1),(0,2*pi),c=B,n=26,al=.5).seg3((0,-1.2,.8),(3-sqrt(1.2**2+.64),-1.2,.8),O,6,lift=9).arr3((3,0,0),(4.1,0,0),K,1.8).pt(3,0,0,None,lift=9).t3(4.4,0,0,'$x$',fs=17).t3(3.05,0,-.75,'3',fs=15)
p=P((-3.8,3.8),(-3.7,3.7),'shadow on the wall',eq=True,xt=[-3,3],yt=[-3,3],xl='y',yl='z').poly([(3*cos(t),3*sin(t)) for t in linspace(0,2*pi,90)],fc='#fbe3cf',ec='#a85708',lw=2.4,al=1).seg((-sqrt(9-1.44),1.2),(sqrt(9-1.44),1.2),O,7).txt(1.1,1.72,'stripe at $z$',fs=15)
fig(7,'cone','The stick runs along $x$, from the wall to the cone.',[s,p],w=11,h=5.2,wr=[1.15,1])
s=S3((-2.2,2.2),(0,4.3),(0,4.3),None,view=(-118,24),scale=(1.05,1.05,.95),box=False,ticks=False); X=linspace(-2,2,41)
s.face3([(x,x*x,0) for x in X],fc='#cfd8df',ec=D,lw=1.4,al=.9)
for a,b in zip(X[:-1],X[1:]): s.face3([(a,a*a,0),(b,b*b,0),(b,b*b,4-b*b),(a,a*a,4-a*a)],fc='#9cc3e6',ec=None,al=.7)
s.face3([(x,x*x,4-x*x) for x in X],fc='#8fcf93',ec=G,lw=2,al=.45).seg3((-sqrt(2),2,.9),(sqrt(2),2,.9),O,5.5,lift=9).t3(-.6,3.0,3.1,'roof $z=4-y$',c='#1e5c22',fs=14).t3(0,4.6,-.35,'$y=4$',fs=14).t3(1.6,.2,-.75,'stick along $x$',c='#a85708',fs=14)
p=P((-2.8,2.8),(-.5,4.9),'the floor',step=1,ystep=1).poly([(x,x*x) for x in X],fc='#dfe6ec',ec=None).f(lambda x:x*x,B,-2.15,2.15,3).seg((-2,4),(2,4),K,2.6).seg((-1.41,2),(1.41,2),O,6).txt(0,2.5,'$-\\sqrt{y}$ to $\\sqrt{y}$',fs=14,bg=True).txt(-1.5,.55,'$y=x^2$',c=B,fs=15)
q=P((-.5,4.9),(-.5,4.9),'side view',step=1,ystep=1,xl='y',yl='z').poly([(0,0),(4,0),(0,4)],fc='#d8ebd8',ec=K,al=1).txt(2.9,2.3,'$z=4-y$',fs=15).pt(2,.9,None,c=O,ms=10)
fig(8,'tent','Two ways to describe one body.',[s,p,q],w=13.4,h=4.7,wr=[1.3,1,1])
p=P((-.4,9.6),(-.08,1.08),None,xt=[1,3,6,9],yt=[.5,1],xl='t',yl='P').f(lambda t:1-exp(-t)*(1+t+t*t/2),B,0,9.4,3.2).f(lambda t:1-exp(-t/3),O,0,9.4,3.2).txt(2.9,.9,'three stages',c=B,fs=15).txt(7.4,.79,'one stage',c='#a85708',fs=15).pt(1,.0803,None,c=B).pt(1,.2835,None,c=O).txt(1.55,.09,'8%',c=B,fs=14).txt(.62,.36,'28%',c='#a85708',fs=14)
fig(9,'stagesinf','Both have the mean of 3 days.',[p],w=8,h=4.4)
