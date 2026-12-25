from numpy import *
u=lambda t:t/pi
sp=P((-3.5,2.9),(-2,2.8),'curve: only the outputs',eq=True,step=1,xt=[-2,1],yt=[1,2,-1]).par(lambda t:u(t)*cos(t),lambda t:u(t)*sin(t),0,3*pi,R,2.8)
for t,n,x,y in((0,'$t=0$',.42,-.27),(pi,'$t=\\pi$',-1.45,-.3),(2*pi,'$t=2\\pi$',2.45,.32),(3*pi,'$t=3\\pi$',-3.0,-.32)): sp.pt(u(t)*cos(t),u(t)*sin(t),None,c=R).txt(x,y,n,c=R,fs=12.5,bg=True)
fig(0,'two','Two pictures for functions whose output is a pair of numbers.',[sp,vfield(P((-3,3),(-3,3),'field: an arrow at each input',eq=True,step=1),lambda x,y:(-y,x),n=7)],w=10.6,h=4.4)
def ci(k,t):
    p=P((-1.6,1.6),(-1.45,1.45),t,eq=True,xt=[],yt=[]).par(cos,sin,0,2*pi,B,2.6)
    for i in range(4): p.pt(cos(k*i),sin(k*i),'$t=%d$'%i,c=R,dx=14*cos(k*i)*1.2,dy=15*sin(k*i) if i else 13,ha='center' if abs(cos(k*i))<.5 else None)
    return p
fig(0,'speed','The same circle, walked at two speeds.',[ci(1,'$(\\cos t,\\sin t)$'),ci(2,'$(\\cos 2t,\\sin 2t)$')],w=9.6,h=4.3)
sg=P((-.4,4.8),(-.6,3),'segment',step=1,ystep=1,grid=True,eq=True).arr((1,2),(4,0),R,2.8).pt(1,2,'$t=0$',c=R,dx=4,dy=13).pt(2.5,1,'$t=\\frac{1}{2}$',c=R,dx=10,dy=9).pt(4,0,'$t=1$',c=R,dx=6,dy=14)
el=P((-3.6,3.8),(-2.6,2.7),'ellipse $(3\\cos t,\\,2\\sin t)$',step=1,ystep=1,eq=True).par(lambda t:3*cos(t),lambda t:2*sin(t),0,2*pi,B,2.8).pt(3,0,'$t=0$',c=B,dx=6,dy=12).pt(0,2,'$t=\\frac{\\pi}{2}$',c=B,dx=10,dy=12)
hx=S3((-1.3,1.3),(-1.3,1.3),(0,4.2),'helix $(\\cos t,\\,\\sin t,\\,\\frac{t}{4})$',view=(-50,20),scale=(1,1,1.15)).cur(lambda t:(cos(t),sin(t),t/4),0,16.5,G,3,n=260)
fig(0,'curves','Three curves as the trail of a moving point.',[sg,el,hx],w=13,h=4,ws=.16)
cone=S3((-2.2,2.2),(-2.2,2.2),(0,2.2),None,view=(-55,20)).psurf(lambda u,v:(u*cos(v),u*sin(v),u),(0,2),(0,2*pi),c='#8fbbe0',n=(16,48),al=.6)
for w in(1,2): cone.cur(lambda t,u=w:(u*cos(t),u*sin(t),u),0,2*pi,R,3,lift=.1)
cone.cur(lambda t:(t,0,t),0,2,G,4,lift=9).t3(2,0,2,'$v=0$',G,15,dx=26,dy=4).t3(-2,0,2,'$u=2$',R,15,dx=-22,dy=10).t3(-1,0,1,'$u=1$',R,15,dx=-26)
fig(0,'cone','Freeze $u$: circles. Freeze $v$: straight lines. Together they show a cone.',[cone],w=6.4,h=4.6)
To=lambda t,s:((5+2*cos(s))*cos(t),(5+2*cos(s))*sin(t),2*sin(s))
fig(0,'torus','The red circle: $s=\\pi$ is frozen. The green circle: $t=0$ is frozen.',[S3((-7.4,7.4),(-7.4,7.4),(-3,3),None,box='axes',ticks=False,view=(-55,38),scale=(1,1,.405)).psurf(To,(0,2*pi),(0,2*pi),c='#8fbbe0',n=(72,28),al=.8,mesh=4,line=.4).cur(lambda t:To(t,pi),0,2*pi,R,3.4,lift=.25).cur(lambda s:To(0,s),0,2*pi,G,4,lift=9).t3(3,0,0,'',R).t3(7,0,0,'$t=0$',G,15,dx=30,dy=-10).t3(-1.2,-2.4,0,'$s=\\pi$',R,15,dx=-2,dy=-16)],w=7.2,h=4.6)
at=lambda t:P((-1.8,3.8),(-.7,3.8),t,step=1,ystep=1,grid=True,eq=True)
fig(0,'attach','The output arrow is carried to its input.',[at('the output, from the origin').arr((0,0),(-1,2),B,3,t='(−1, 2)',at=1,dx=-4,dy=13).pt(2,1,'place (2, 1)',c=R,dx=8,dy=-12),at('attached to its place').arr((0,0),(-1,2),'#a9bfd6',2).arr((2,1),(1,3),B,3).pt(2,1,'(2, 1)',c=R,dx=8,dy=-12).pt(1,3,'(1, 3)',c=D,dx=8,dy=8,ms=4)],w=10.4,h=3.9,ws=.12)
Fl=lambda x,y:(y*y-4,x*y)
def raw(p,F,xs):
    for a in xs:
        for b in xs: q=F(a,b); (abs(q[0])+abs(q[1])>1e-9) and p.arr((a,b),(a+q[0],b+q[1]),B,1.3,ms=9)
    return p
pn=lambda t:P((-3.6,3.6),(-3.6,3.6),t,eq=True,xt=[],yt=[])
gs=[-3,-2,-1,0,1,2,3]
fig(0,'lies','The field $(y^2-4,\\,xy)$ at full length, shortened, and equally long with colors.',[raw(pn('true length'),Fl,gs),vfield(pn('all shortened'),Fl,xs=gs,ys=gs,k=1.5),vfield(pn('equally long, colors'),Fl,xs=gs,ys=gs,same=True,color=True,k=.8,lw=2)],w=12.6,h=4.3,ws=.1)
fig(0,'water','Think of water: it flows apart, turns, or flows together.',[vfield(pn('$(x,\\,y)$: apart'),lambda x,y:(x,y),n=7),vfield(pn('$(-y,\\,x)$: turning'),lambda x,y:(-y,x),n=7),vfield(pn('$(-x,\\,-y)$: together'),lambda x,y:(-x,-y),n=7)],w=12.6,h=4.3,ws=.1)
def F3(t,F,k,pts):
    s=S3((-2,2),(-2,2),(-2,2),t,box='axes',scale=(1,1,1),ticks=False)
    for q in pts:
        v=array(F(*q),float)*k; m=linalg.norm(v)
        if m>.01: s.arr3(q,tuple(array(q)+v),B if v[0]>=0 else R,1.7,ms=9,lift=.02)
    return s
g=(-1.4,0,1.4); P3_=[(a,b,c) for a in g for b in g for c in g]
fig(0,'field3','Two vector fields in space. Red arrows point toward negative $x$.',[F3('$(y,0,0)$',lambda x,y,z:(y,0,0),.6,P3_),F3('$(x,y,z)$',lambda x,y,z:(x,y,z),.42,P3_)],w=10.6,h=4.8)
qd=P((-2.4,2.4),(-2.4,2.4),None,eq=True,xt=[],yt=[]).rect(0,0,2.3,2.3,fc='#fbe3cd',ec=None).rect(-2.3,-2.3,2.3,2.3,fc='#fbe3cd',ec=None).rect(-2.3,0,2.3,2.3,fc='#cfe2f5',ec=None).rect(0,-2.3,2.3,2.3,fc='#cfe2f5',ec=None)
for x,y,t,c in((1.15,1.15,'$xy>0$\nup',O),(-1.15,1.15,'$xy<0$\ndown',B),(-1.15,-1.15,'$xy>0$\nup',O),(1.15,-1.15,'$xy<0$\ndown',B)): qd.txt(x,y,t,c=c,fs=17)
fig(0,'signs','The sign of $xy$ in the four quadrants of the floor.',[qd],w=4.6,h=4.4)
