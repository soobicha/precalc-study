import numpy as np
c,s,pi=np.cos,np.sin,np.pi
a=P((-1.2,4),(-.7,3.4),eq=True,xt=[],yt=[]).pgrid([1,2,3]).seg((0,0),(1.5,0),O,3.4).seg((1.5,0),(1.5,2.598),G,3.4).seg((0,0),(1.5,2.598),R,3.4).pt(1.5,2.598,'$r=3,\\ \\theta=60^\\circ$',c=K,dx=8,dy=8,fs=15).txt(.5,1.5,'3',c=R,fs=17).txt(1.15,-.33,'$x=3\\cos60^\\circ=1.5$',c=O,fs=14,bg=True).txt(1.62,1.25,'$y=3\\sin60^\\circ\\approx2.60$',c=G,fs=14,ha='left',bg=True).par(lambda t:.55*c(t),lambda t:.55*s(t),0,pi/3,K,1.6).txt(.78,.33,'$60^\\circ$',fs=13)
fig(1,'point','$x$ is next to the angle: cosine. $y$ is opposite: sine.',[a],w=6.6,h=4.6)
Q=[P((-1.7,2.1),(-1.1,2.5),title='$r=2\\sin\\theta$',eq=True,axes=False).pgrid([1,2]).pol(lambda t:2*s(t),0,pi,B,3).pt(0,2,None,c=K).seg((0,0),(3**.5/2,.5),R,2).pt(3**.5/2,.5,'$\\theta=\\frac{\\pi}{6},\\ r=1$',c=R,dx=5,dy=-15,fs=12.5),
 P((-1.5,2.4),(-1.9,1.9),title='$r=1+\\cos\\theta$',eq=True,axes=False).pgrid([1,2]).pol(lambda t:1+c(t),0,2*pi,O,3).pt(2,0,None,c=K).pt(0,1,None,c=K),
 P((-3.2,3.4),(-3.2,3.2),title='$r=3\\sin2\\theta$',eq=True,axes=False).pgrid([1,2,3]).pol(lambda t:3*s(2*t),0,2*pi,G,3)]
fig(2,'curves','A circle, a heart curve and a rose. The gray circles show the distance $r$.',Q,w=11.5,h=4)
b=P((-14,24),(-13,6.5),eq=True,xt=[],yt=[]).pol(lambda t:t*t/2,0,2*pi,B,3).pt(-pi**2/2,0,'$P,\\ \\theta=\\pi$',c=R,dx=-6,dy=10,ha='right',fs=15).pt(0,-(1.5*pi)**2/2,'$\\theta=\\frac{3\\pi}{2}$',c=K,dx=8,dy=-18,fs=15).pt(2*pi**2,0,'$\\theta=2\\pi$',c=K,dx=-4,dy=10,ha='center',fs=15).arr((-pi**2/2,0),(-pi**2/2-pi*1.2,-pi**2/2*1.2),G,3)
fig(3,'spiral','At $P$ the pen moves to the left and down. So $x$ falls.',[b],w=6.8,h=4)
d=P((-1.1,2.9),(-1.9,1.9),eq=True,step=1,ystep=1).pol(lambda t:1+c(t),0,2*pi,B,3); h=3*3**.5/4
for t,l,dy in((pi/3,'$\\frac{\\pi}{3}$',14),(5*pi/3,'$\\frac{5\\pi}{3}$',-27)): X,Y=(1+c(t))*c(t),(1+c(t))*s(t); d.seg((X-.6,Y),(X+.6,Y),G,2.6).pt(X,Y,l,c=G,dx=0,dy=dy,ha='center',fs=17)
for t,l in((2*pi/3,'$\\frac{2\\pi}{3}$'),(4*pi/3,'$\\frac{4\\pi}{3}$')): X,Y=(1+c(t))*c(t),(1+c(t))*s(t); d.seg((X,Y-.35),(X,Y+.35),O,2.6).pt(X,Y,l,c=O,dx=-9,dy=2,ha='right',fs=17)
d.seg((2,-.5),(2,.5),O,2.6).pt(2,0,'0',c=O,dx=9,dy=9,fs=15).pt(0,0,None,c=R)
fig(5,'tangents','Green: horizontal. Orange: vertical. The red tip is at $\\theta=\\pi$.',[d],w=5.8,h=4.9)
p=P((-6.8,6.8),(-1,10.6),eq=True,xt=[],yt=[]).pol(lambda t:2*t*np.sin(t),0,np.pi,R,3).pol(lambda t:2*t*np.sin(t),np.pi,2*np.pi,B,3).pt(0,np.pi,'$P=(0,\\pi)$',c=R,dx=8,dy=9,ha='left',fs=14).pt(0,3*np.pi,'$Q=(0,3\\pi)$',c=B,dx=10,dy=10,ha='left',fs=14).arr((0,np.pi),(-1.7,np.pi+1.1),G,3)
fig(4,'loops','Red: $0$ to $\\pi$. Blue: $\\pi$ to $2\\pi$, with negative $r$, so above the axis again.',[p],w=6,h=5)
p=P((-2.3,2.6),(-2.2,2.4),eq=True,xt=[],yt=[]).pol(lambda t:2*np.sin(5*t),0,np.pi,B,2.6).seg((-1.6,.5+3**.5/4*(-1.6-3**.5/2)),(2.5,.5+3**.5/4*(2.5-3**.5/2)),R,2.2).pt(3**.5/2,.5,'$\\left(\\frac{\\sqrt{3}}{2},\\frac{1}{2}\\right)$',c=K,dx=8,dy=-22,ha='left',fs=14)
fig(6,'tangent5','$r=2\\sin5\\theta$ and the tangent at $\\theta=\\frac{\\pi}{6}$.',[p],w=5.4,h=4.8)
a=P((-.3,6.8),(-.4,4.7),xt=[],step=1,ystep=1,xl='θ',yl='r',title='$r$ over $\\theta$').f(lambda t:2+2*np.sin(t),B,0,2*np.pi,lw=3)
for t,l in((0,'0'),(np.pi/2,'$\\frac{\\pi}{2}$'),(np.pi,'$\\pi$'),(3*np.pi/2,'$\\frac{3\\pi}{2}$')): a.pt(t,2+2*np.sin(t),None,c=R).txt(t+(.12 if t==0 else 0),-.33,l,fs=14)
b=P((-3.4,3.6),(-1.2,4.8),eq=True,xt=[-2,2],yt=[2,4],title='the same in polar coordinates').pol(lambda t:2+2*np.sin(t),0,2*np.pi,B,3).pt(2,0,'0',c=R,dx=7,dy=-18,ha='left').pt(0,4,'$\\frac{\\pi}{2}$',c=R,dx=9,dy=6,ha='left',fs=17).pt(-2,0,'$\\pi$',c=R,dx=-7,dy=-18,ha='right').pt(0,0,'$\\frac{3\\pi}{2}$',c=R,dx=9,dy=9,ha='left',fs=17)
fig(7,'twoviews','A wave on the left, a heart on the right. The same function, the same four points.',[a,b],w=10,h=4.2)
p=P((-2.1,2.1),(-.6,2.5),step=1,ystep=1,eq=True)
_h=np.linspace(0,2*np.pi,400)
p.par(lambda t:(1+np.sin(t))*np.cos(t),lambda t:(1+np.sin(t))*np.sin(t),0,2*np.pi,B,2.6)
for t,dx,dy,lab,ox,oy in [(0,1,1,'1',12,-4),(np.pi/6,0,1,'vertical',10,0),(np.pi/2,1,0,'horizontal',0,10),(5*np.pi/6,0,1,'',0,0),(np.pi,1,-1,'$-1$',-24,-4),(7*np.pi/6,1,0,'',0,0)]:
    r=1+np.sin(t);X=r*np.cos(t);Y=r*np.sin(t);n=.38/np.hypot(dx,dy)
    p.seg((X-dx*n,Y-dy*n),(X+dx*n,Y+dy*n),R,2.6).pt(X,Y,lab or None,R,ox,oy)
fig(8,'seven','Tangent pieces from the table. Compare each one with its row.',[p],w=5.6,h=4.2)
