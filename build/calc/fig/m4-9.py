from numpy import *
A=lambda t,r:(r*cos(t),r*sin(t)); T=linspace(pi/6,3*pi/4,60)
p=P((-3.6,4.4),(-.7,4.6),None,eq=True,xt=[],yt=[]).poly([A(t,2) for t in T]+[A(t,4) for t in T[::-1]],fc='#cfe2f3',ec=B,lw=2.4).seg((0,0),A(pi/6,4),D,1.4,'--').seg((0,0),A(3*pi/4,4),D,1.4,'--').arr((0,0),A(1.35,2),D,2).arr(A(1.35,2),A(1.35,4),O,3.4).txt(3.85,2.2,'$\\pi/6$',fs=15).txt(-3.05,3.2,'$3\\pi/4$',fs=15).txt(.72,1.72,'2',fs=15).txt(1.2,4.2,'4',fs=15)
T=linspace(pi/6,5*pi/6,80); q=P((-1.7,1.8),(-1.2,2.35),None,eq=True,xt=[],yt=[]).par(lambda t:cos(t),lambda t:sin(t),0,2*pi,B,2.6).poly([A(t,1) for t in T]+[A(t,2*sin(t)) for t in T[::-1]],fc='#f6d7b6',ec=None).par(lambda t:cos(t),lambda t:sin(t),0,2*pi,B,2.6).par(lambda t:sin(2*t),lambda t:2*sin(t)**2,0,pi,R,2.6); t=1.15; q.seg((0,0),A(t,1),D,1.8).arr(A(t,1),A(t,2*sin(t)),O,3.4).txt(1.05,-.82,'$r=1$',c=B,fs=16).txt(1.33,1.72,'$r=2\\sin\\theta$',c=R,fs=16)
fig(0,'regions','The arrow from the origin shows the bounds of $r$.',[p,q],w=10.8,h=4.8)
V_=dict(box='axes',ticks=False)
th=.95; x,y=1.7*cos(th),1.7*sin(th); s=S3((-.2,2.1),(-.2,2.1),(0,2.1),'the address',view=(-48,20),scale=(1,1,1),**V_).seg3((0,0,0),(x,y,0),B,3.4,lift=9).seg3((x,y,0),(x,y,1.45),G,3.4).cur(lambda t:(.7*cos(t),.7*sin(t),0),0,th,O,2.8,lift=9).pt(x,y,1.45,None,c=K,lift=10).t3(.8*x-.27,.8*y+.27,.02,'$r$',c=B,fs=20).t3(x+.14,y+.14,.75,'$z$',c=G,fs=20).t3(.98*cos(th/2),.98*sin(th/2),0,'$\\theta$',c=O,fs=20)
s2=S3((-1.6,1.6),(-1.6,1.6),(0,2.2),'one coordinate fixed',view=(-40,24),scale=(1,1,.85),**V_).psurf(lambda t,z:(cos(t),sin(t),z),(0,2*pi),(0,2),c='#9cc3e6',n=30,al=.5,mesh=0).face3([(0,0,0),(1.6*cos(1.05),1.6*sin(1.05),0),(1.6*cos(1.05),1.6*sin(1.05),2),(0,0,2)],fc='#8fcf93',ec=G,lw=1.4,al=.6).face3([(1.55*cos(t),1.55*sin(t),1) for t in linspace(0,2*pi,50)],fc='#f3b873',ec=O,lw=1.4,al=.5).t3(-1.25,-.95,1.75,'$r$ fixed',c=B,fs=15).t3(1.35,1.6,1.75,'$\\theta$ fixed',c=G,fs=15).t3(.6,-1.65,.82,'$z$ fixed',c='#a85708',fs=15)
fig(1,'cyl','Cylindrical coordinates: polar on the floor, plus the height.',[s,s2],w=11.4,h=5.2)
def blk(s,F,a,b,c,cols,ec='#5b3a10',n=10,al=1):  # a curved block F(u,v,w), all six sides
    g=lambda q:[F(*e) for e in q]; L=lambda f,n=n:[f(t) for t in linspace(0,1,n+1)]
    I=lambda r,t:r[0]+(r[1]-r[0])*t
    for w in c:
        for i in range(n): u0,u1=I(b,i/n),I(b,(i+1)/n); s.face3(g([(a[0],u0,w),(a[1],u0,w),(a[1],u1,w),(a[0],u1,w)]),fc=cols[0],ec=None,al=al)
    for u in a:
        for i in range(n):
            for j in range(n): v0,v1=I(b,i/n),I(b,(i+1)/n); w0,w1=I(c,j/n),I(c,(j+1)/n); s.face3(g([(u,v0,w0),(u,v1,w0),(u,v1,w1),(u,v0,w1)]),fc=cols[1],ec=None,al=al)
    for v in b:
        for j in range(n): w0,w1=I(c,j/n),I(c,(j+1)/n); s.face3(g([(a[0],v,w0),(a[1],v,w0),(a[1],v,w1),(a[0],v,w1)]),fc=cols[2],ec=None,al=al)
    for v in b:
        for w in c: s.cur(lambda t,v=v,w=w:F(I(a,t),v,w),0,1,ec,1.5,n=12)
    for u in a:
        for w in c: s.cur(lambda t,u=u,w=w:F(u,I(b,t),w),0,1,ec,1.5,n=24)
        for v in b: s.cur(lambda t,u=u,v=v:F(u,v,I(c,t)),0,1,ec,1.5,n=24)
    return s
F=lambda r,t,z:(r*cos(t),r*sin(t),z); s=S3((0,3),(0,3),(0,1.9),None,view=(-150,28),scale=(1.1,1.1,.7),**V_)
for r in(2,2.8): s.cur(lambda t,r=r:F(r,t,0),0,pi/2,D,1.2,'--')
for t in(.4,.8): s.seg3((0,0,0),F(2.8,t,0),D,1.2,'--')
blk(s,F,(2,2.8),(.4,.8),(.7,1.4),('#f3c48f','#e09a4c','#c97a22')); s.t3(*F(3.05,.6,.42),'$r\\,d\\theta$',fs=19).t3(*F(2.45,.2,1.56),'$dr$',fs=19).t3(*F(2.85,.93,1.02),'$dz$',fs=19)
fig(2,'block','A block that hugs a pipe.',[s],w=7,h=5)
s=S3((-5,5),(-5,5),(-4.2,4.2),None,view=(-55,20),scale=(1.1,1.1,.92),box=False,ticks=False); t0,t1=-.15,1.62*pi
s.psurf(lambda t,z:(sqrt(25-z*z)*cos(t),sqrt(25-z*z)*sin(t),z),(t0,t1),(-4,4),c='#5b9bd5',n=36,al=.95,mesh=6).psurf(lambda t,z:(3*cos(t),3*sin(t),z),(t0,t1),(-4,4),c='#a9cbe9',n=36,al=1,mesh=0)
for t in(t0,t1): s.face3([(3*cos(t),3*sin(t),-4),(3*cos(t),3*sin(t),4)]+[(sqrt(25-z*z)*cos(t),sqrt(25-z*z)*sin(t),z) for z in linspace(4,-4,24)],fc='#f3b873',ec='#a85708',lw=1.6,al=1)
q=P((-.6,8.2),(-5.4,5.6),'cross-section',eq=True,xt=[],yt=[],xl='r',yl='z').par(lambda t:5*cos(t),lambda t:5*sin(t),-pi/2,pi/2,'#b7c4cf',1.8).poly([(3,-4),(3,4)]+[(sqrt(25-z*z),z) for z in linspace(4,-4,40)],fc='#f6d7b6',ec='#a85708',lw=2).seg((3.9,-sqrt(25-3.9**2)),(3.9,sqrt(25-3.9**2)),O,6).txt(2.6,-.55,'3',fs=15).txt(5.35,-.55,'5',fs=15).txt(6.1,3.6,'$z=\\sqrt{25-r^2}$',fs=15).txt(6.2,-3.7,'$z=-\\sqrt{25-r^2}$',fs=15).seg((3,-.15),(3,.15),K,1.6)
fig(3,'ring','For each $r$ between 3 and 5: a stick from the lower to the upper edge.',[s,q],w=11,h=5.6,wr=[1.35,1])
s=S3((0,3.6),(0,4.1),(0,3.3),None,view=(-70,26),scale=(1.05,1.05,.95),**V_); U=linspace(0,pi/2,31)
s.face3([(0,0,0)]+[(3*cos(t),3*sin(t),0) for t in U],fc='#dfe6ec',ec=D,lw=1.2,al=.9)
for a,b in zip(U[:-1],U[1:]): s.face3([(3*cos(a),3*sin(a),0),(3*cos(b),3*sin(b),0),(3*cos(b),3*sin(b),3*sin(b)),(3*cos(a),3*sin(a),3*sin(a))],fc='#e8b84e',ec=None,al=1)
s.face3([(0,0,0),(0,3,0),(0,3,3)],fc='#f0cd7a',ec='#8a6410',lw=1.6,al=.9).face3([(0,0,0)]+[(3*cos(t),3*sin(t),3*sin(t)) for t in U],fc='#f7e0a3',ec='#8a6410',lw=2,al=.95).cur(lambda t:(3*cos(t),3*sin(t),0),0,pi/2,'#8a6410',2).t3(1.0,1.75,1.55,'roof $z=y$',c='#6b4d0c',fs=16,bg=False).pt(3,0,0,'3',dx=-4,dy=-16).t3(2.55,2.0,.72,'side',c='#5a3f08',fs=14,bg=False)
fig(4,'cheese','The higher $y$, the higher the cheese.',[s],w=6.6,h=5)
th=.85; ph=.8; R_=1.95; u=lambda r,p,t=th:(r*sin(p)*cos(t),r*sin(p)*sin(t),r*cos(p)); e=u(R_,ph)
s2=S3((-.2,2.1),(-.2,2.1),(0,2.1),'the address',view=(-48,20),scale=(1,1,1),**V_).seg3((0,0,0),e,B,3.4,lift=9).seg3((0,0,0),(e[0],e[1],0),D,1.8,'--').seg3((e[0],e[1],0),e,D,1.8,'--').cur(lambda t:u(.85,t),0,ph,R,3,lift=9).cur(lambda t:(.6*cos(t),.6*sin(t),0),0,th,O,2.8,lift=9).pt(*e,None,lift=10).t3(*[k*.68 for k in (e[0]+.32,e[1]+.32,e[2]-.02)],'$\\rho$',c=B,fs=21).t3(*u(1.12,ph/2),'$\\varphi$',c=R,fs=21).t3(.86*cos(th/2),.86*sin(th/2),0,'$\\theta$',c=O,fs=20)
q=P((-.5,2.3),(-.45,2.5),'the upright triangle',eq=True,xt=[],yt=[],xl='r',yl='z').poly([(0,0),(0,1.6),(1.5,1.6)],fc='#eef3f7',ec=None).seg((0,0),(1.5,1.6),B,3.6).seg((0,1.6),(1.5,1.6),G,3.2).seg((0,0),(0,1.6),K,3.2).par(lambda t:.55*sin(t),lambda t:.55*cos(t),0,arctan2(1.5,1.6),R,3).txt(.95,.8,'$\\rho$',c=B,fs=20).txt(.2,.75,'$\\varphi$',c=R,fs=19).txt(.75,1.82,'$\\rho\\,\\sin\\varphi$',c=G,fs=18).txt(-.12,1.05,'$\\rho\\,\\cos\\varphi$',fs=18,ha='right').pt(1.5,1.6,None,ms=9)
q.x=(-1.1,2.3)
fig(5,'sph','$\\varphi$ is measured down from the $z$-axis.',[s2,q],w=11,h=5.2)
F=lambda r,p,t:(r*sin(p)*cos(t),r*sin(p)*sin(t),r*cos(p)); s=S3((0,2.7),(0,2.7),(0,2.7),None,view=(160,20),scale=(1,1,1),**V_)
for r in(2.0,2.75): s.cur(lambda p,r=r:F(r,p,.62),0,.8,D,1,'--')
for t in(.62,.95):
    for p_ in(.8,1.1): s.seg3((0,0,0),F(2.0,p_,t),D,1.1,'--')
s.cur(lambda t:F(2.75,1.1,t),0,pi/2,D,1,'--'); blk(s,F,(2.0,2.75),(.8,1.1),(.62,.95),('#c97a22','#f3c48f','#e09a4c')); s.t3(*F(2.38,1.24,1.0),'$d\\rho$',fs=19).t3(*F(3.02,.95,.5),'$\\rho\\,d\\varphi$',fs=19).t3(*F(3.05,1.22,.7),'$\\rho\\,\\sin\\varphi\\,d\\theta$',fs=19)
fig(6,'sblock','A block that hugs a sphere.',[s],w=7,h=5.6)
s=S3((0,2.4),(0,2.4),(0,2.4),None,view=(-128,22),scale=(1,1,1),**V_).psurf(lambda p,t:F(2,p,t),(0,pi/2),(0,pi/2),c='#9cc3e6',n=28,al=.5,mesh=4)
for g in(lambda t:F(2,t,0),lambda t:F(2,t,pi/2),lambda t:F(2,pi/2,t)): s.cur(g,0,pi/2,B,2.6)
e=F(2,.75,.95); s.face3([(0,0,0)]+[F(2,pi/2,t) for t in linspace(0,pi/2,30)],fc='#dfe6ec',ec=D,lw=1,al=.8).seg3((0,0,0),e,O,5,lift=9).cur(lambda t:F(.8,t,.95),0,.75,R,2.8,lift=9).pt(*e,None,lift=10,ms=6).t3(*F(1.05,.36,.95),'$\\varphi$',c=R,fs=19).t3(*F(1.45,.98,.95),'$\\rho$',c='#a85708',fs=19).pt(2,0,0,'2',dx=-4,dy=-16).pt(0,2,0,'2',dx=4,dy=-16)
fig(7,'octant','Both angles go from 0 to $\\pi/2$.',[s],w=6.4,h=5.2)
q=P((-3,63),(-.08,1.12),None,xt=[10,20,30,40,50,60],yt=[.5,1],xl='n',yl='share').f(lambda n:1-.9**n,B,1,60,3.2)
for n in(2,3,10,50): q.pt(n,1-.9**n,None,c=O,ms=8)
q.txt(8.2,.2,'19% for $n=2$',fs=14).txt(10.6,.3,'27% for $n=3$',fs=14).txt(17,.62,'65% for $n=10$',fs=14).txt(49,.9,'99.5% for $n=50$',fs=14)
fig(8,'skin','The part of a ball in its outer 10%, in $n$ dimensions.',[q],w=8.4,h=4.4)
