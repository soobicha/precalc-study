from numpy import *
F=lambda x:1.3*sin(.9*x)+.5*sin(2.1*x-.4)
d1=lambda x:1.3*.9*cos(.9*x)+.5*2.1*cos(2.1*x-.4); d2=lambda x:-1.3*.81*sin(.9*x)-.5*4.41*sin(2.1*x-.4)
def osc(x): k=d2(x)/(1+d1(x)**2)**1.5; r=1/k; n=sqrt(1+d1(x)**2); return (x-d1(x)/n*r,F(x)+r/n,abs(r))
p=P((-.4,7.6),(-2.6,2.9),None,eq=True,axes=False).f(F,'#9aa4ad',-.3,7.4,lw=9).f(F,'white',-.3,7.4,lw=1.4,ls='--')
best=[(abs(osc(x)[2]),x) for x in linspace(.6,1.6,200)]; r1,x1=sorted(best)[0]; far=[(abs(osc(x)[2]-1.7),x) for x in linspace(4.3,6.9,300)]; r2,x2=sorted(far)[0]
for x,c in((x1,R),(x2,B)):
    a,b,r=osc(x); p.ell(a,b,r,r,ec=c,lw=2.4).pt(x,F(x),None,c=c).seg((a,b),(x,F(x)),c,1.6,'--').pt(a,b,None,c=c,ms=4).txt(a+(-.55 if c==B else 1.0),b+(.35 if c==B else .1),'$R=%.1f$'%r,c=c,fs=15)
fig(1,'road','Sharp bend: small circle, large curvature. Gentle bend: large circle, small curvature.',[p],w=8.4,h=4.8)
X=linspace(.25,3.3,7); cs=[tuple(heat(i/6)*.85) for i in range(7)]
a=P((-.2,4.4),(-1.2,2.6),'along the curve',eq=True,axes=False).f(F,K,0,4,lw=2); b=P((-1.35,1.35),(-1.3,1.3),'moved to one point',eq=True,axes=False).ell(0,0,1,1,ec='#cccccc',lw=1.2)
for x,c in zip(X,cs): n=hypot(1,d1(x)); u=(1/n,d1(x)/n); a.arr((x,F(x)),(x+u[0]*.75,F(x)+u[1]*.75),c,2.6).pt(x,F(x),None,c=c,ms=5); b.arr((0,0),u,c,2.6)
fig(2,'tangents','All arrows have length 1. Where neighbors differ much, the curve bends much.',[a,b],w=10,h=4)
v=array((2.6,.6)); ac=array((.35,2.0)); al=v*(v@ac)/(v@v); pe=ac-al
fig(3,'split','Only the perpendicular part turns the point.',[P((-.6,3.4),(-.5,2.6),None,eq=True,axes=False).arr((0,0),tuple(v),B,3,t="$\\vec r^{\\,\\prime}$",at=1,dx=12,dy=0).arr((0,0),tuple(ac),K,3,t="$\\vec r^{\\,\\prime\\prime}$",at=1,dx=0,dy=13).arr((0,0),tuple(al),G,3.6).arr(tuple(al),tuple(ac),R,3).txt(1.05,-.02,'faster',c=G,fs=14).txt(1.0,1.2,'turning',c=R,fs=14).pt(0,0,None)],w=6,h=4.6)
