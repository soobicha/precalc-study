from numpy import *
F=lambda x:1.3*sin(.9*x)+.5*sin(2.1*x-.4)
d1=lambda x:1.3*.9*cos(.9*x)+.5*2.1*cos(2.1*x-.4); d2=lambda x:-1.3*.81*sin(.9*x)-.5*4.41*sin(2.1*x-.4)
def osc(x): k=d2(x)/(1+d1(x)**2)**1.5; r=1/k; n=sqrt(1+d1(x)**2); return (x-d1(x)/n*r,F(x)+r/n,abs(r))
p=P((-.4,7.6),(-2.6,2.9),None,eq=True,axes=False).f(F,'#9aa4ad',-.3,7.4,lw=9).f(F,'white',-.3,7.4,lw=1.4,ls='--')
best=[(abs(osc(x)[2]),x) for x in linspace(.6,1.6,200)]; r1,x1=sorted(best)[0]; far=[(abs(osc(x)[2]-1.7),x) for x in linspace(4.3,6.9,300)]; r2,x2=sorted(far)[0]
for x,c in((x1,R),(x2,B)):
    a,b,r=osc(x); p.ell(a,b,r,r,ec=c,lw=2.4).pt(x,F(x),None,c=c).seg((a,b),(x,F(x)),c,1.6,'--').pt(a,b,None,c=c,ms=4).txt(a+(.72 if c==B else 1.0),b+(.42 if c==B else .62),'$R=%.1f$'%r,c=c,fs=15)
fig(0,'road','Sharp bend: small circle, large curvature. Gentle bend: large circle, small curvature.',[p],w=8.4,h=4.8)
X=linspace(.25,3.3,7); cs=[tuple(heat(i/6)*.85) for i in range(7)]
a=P((-.2,4.4),(-1.2,2.6),'along the curve',eq=True,axes=False).f(F,K,0,4,lw=2); b=P((-1.35,1.35),(-1.3,1.3),'moved to one point',eq=True,axes=False).ell(0,0,1,1,ec='#cccccc',lw=1.2)
for x,c in zip(X,cs): n=hypot(1,d1(x)); u=(1/n,d1(x)/n); a.arr((x,F(x)),(x+u[0]*.75,F(x)+u[1]*.75),c,2.6).pt(x,F(x),None,c=c,ms=5); b.arr((0,0),u,c,2.6)
fig(0,'tangents','All arrows have length 1. Where neighbors differ much, the curve bends much.',[a,b],w=10,h=4)
t0=.9; rr=25/3; pt0=array((3*cos(t0),3*sin(t0),4*t0)); N_=array((-cos(t0),-sin(t0),0)); T_=array((-.6*sin(t0),.6*cos(t0),.8)); ce=pt0+rr*N_
hx=S3((-9.5,4.5),(-10.5,5.5),(-7,19),None,view=(-62,20),scale=(1,1,1),box=False).cur(lambda t:(3*cos(t),3*sin(t),4*t),-2.2,5.2,B,3.4).cur(lambda a:tuple(ce-rr*N_*cos(a)+rr*T_*sin(a)),0,2*pi,O,2.4)
hx.seg3(tuple(ce),tuple(pt0),O,1.4,'--').pt(*pt0,None).pt(*ce,None,c=O,ms=4).t3(*(ce+rr*N_*-.45+array((0,0,1.2))),'$R=8.3$',c=O,fs=15).arr3(tuple(pt0),tuple(pt0+5*T_),R,3,lift=9).t3(*(pt0+5*T_+array((1.3,.6,.4))),'$\\vec T$',c=R,fs=16)
fig(0,'helix','The best circle at one point of the helix. It is much larger than the helix is wide.',[hx],w=6.4,h=6.2)
v=array((2.6,.6)); ac=array((.35,2.0)); al=v*(v@ac)/(v@v); pe=ac-al
fig(0,'split','Only the perpendicular part turns the point.',[P((-.6,3.4),(-.5,2.6),None,eq=True,axes=False).arr((0,0),tuple(v),B,3,t="$\\vec r^{\\,\\prime}$",at=1,dx=12,dy=0).arr((0,0),tuple(ac),K,3,t="$\\vec r^{\\,\\prime\\prime}$",at=1,dx=0,dy=13).arr((0,0),tuple(al),G,3.6).arr(tuple(al),tuple(ac),R,3).txt(1.05,-.02,'faster',c=G,fs=14).txt(1.0,1.2,'turning',c=R,fs=14).pt(0,0,None)],w=6,h=4.6)

e=P((-3.6,4.0),(-2.9,2.5),None,eq=True,step=1).par(lambda t:3*cos(t),lambda t:2*sin(t),0,2*pi,B,3.4)
e.ell(3-4/3,0,4/3,4/3,ec=R,lw=2.4).pt(3,0,None,c=R).seg((3-4/3,0),(3,0),R,1.6,'--').pt(3-4/3,0,None,c=R,ms=4).txt(2.1,.32,'$R=1.33$',c=R,fs=14).par(lambda t:4.5*sin(t),lambda t:-2.5+4.5*cos(t),-.93,.93,O,2.4).pt(0,2,None,c=O).seg((0,-2.5),(0,2),O,1.6,'--').txt(-1.05,-1.42,'$R=4.5$',c=O,fs=14)
fig(0,'ellipse','Sharp bends at the narrow ends, flat bends at the top and at the bottom.',[e],w=7.2,h=5)
b=P((-3.6,3.4),(-.6,5.6),None,eq=True,step=1).f(lambda x:x*x/2,B,-3.3,3.3,lw=3.2); q2=2*sqrt(2)
b.ell(-1,2.5,q2,q2,ec=O,lw=2.4).seg((-1,2.5),(1,.5),O,1.8,'--').pt(-1,2.5,'(-1, 2.5)',c=O,dx=-8,dy=8,ha='right').pt(1,.5,None).arr((1,.5),(1.707,1.207),R,3).arr((1,.5),(.293,1.207),G,3).txt(1.98,1.12,'$\\vec T$',c=R,fs=16).txt(.62,1.42,'$\\vec N$',c=G,fs=16).txt(1.62,.3,'(1, 0.5)',c=K,fs=14)
fig(0,'center','From the point, go the distance $R$ in the direction of $\\vec N$. There is the center.',[b],w=6.6,h=5.8)
a2=2; y_=P((-.8,13.6),(-4.6,4.9),None,eq=True,axes=False).seg((-.6,0),(13.4,0),D,1.4).par(lambda t:a2*(t-sin(t)),lambda t:a2*(1-cos(t)),0,2*pi,B,3.4)
y_.ell(2*pi,2,2,2,ec=D,lw=1.8).pt(2*pi,2,None,c=D,ms=4).pt(2*pi,4,None,c=R).par(lambda t:2*pi+8*sin(t),lambda t:-4+8*cos(t),-.72,.72,O,2.6).seg((2*pi,-4),(2*pi,4),O,1.6,'--').pt(2*pi,-4,None,c=O,ms=4).txt(2*pi+1.0,-2.4,'$R=8$',c=O,fs=15).txt(2*pi+1.05,1.55,'radius 2',c=D,fs=13)
fig(0,'wheel','The way of a point on a wheel. At the top the best circle is four times as large as the wheel.',[y_],w=8.6,h=5.4)
V_=[]
for a,R_,ti,c in((.1,5,'$y=0.1x^2$, $R=5$',B),(4,.125,'$y=4x^2$, $R=0.125$',R)): V_.append(P((-3.2,3.2),(-.4,3.4),ti,eq=True,xt=[],yt=[]).f(lambda x,a=a:a*x*x,c,-3.1 if a<1 else -.9,3.1 if a<1 else .9,lw=3.2).par(lambda t,R_=R_:R_*sin(t),lambda t,R_=R_:R_-R_*cos(t),-.68 if a<1 else -pi,.68 if a<1 else pi,O,2.2))
fig(0,'valley','Wide valley: small curvature. Narrow valley: large curvature.',V_,w=9.6,h=3.6)

