import numpy as np
c,s,pi=np.cos,np.sin,np.pi
r=lambda t:3.2+1.9*(t-.45); u,v=.45,.85
p=P((-.3,5.1),(-.3,3.7),axes=False,eq=True).pol(r,.1,1.15,B,3).seg((0,0),(r(v)*c(v),r(v)*s(v)),D,1.6).seg((0,0),(r(u)*c(u),r(u)*s(u)),D,1.6).pol(lambda t:r(u),u,v,O,3).seg((r(u)*c(v),r(u)*s(v)),(r(v)*c(v),r(v)*s(v)),G,3.6).seg((r(u)*c(u),r(u)*s(u)),(r(v)*c(v),r(v)*s(v)),R,2.6).pol(lambda t:1,u,v,K,1.5).txt(1.02,.77,'$d\\theta$',fs=15).txt(2.28,1.6,'$r\\,d\\theta$',c=O,fs=17).txt(1.98,2.72,'$dr$',c=G,fs=17).txt(3.05,2.2,'$ds$',c=R,fs=17).txt(1.75,.6,'$r$',fs=17)
fig(1,'tiny','Sideways $r\\,d\\theta$, outward $dr$. The angle between them is a right angle.',[p],w=6.2,h=4.3)
a=P((-4,1.8),(-.6,4.2),eq=True,xt=[],yt=[]).pol(lambda t:t*t,0,5**.5,B,3).seg((0,0),(5*c(5**.5),5*s(5**.5)),D,1.4,(0,(5,4))).pt(5*c(5**.5),5*s(5**.5),'$\\theta=\\sqrt{5}$',c=K,dx=6,dy=8,fs=15).txt(.75,2.6,'$L=\\frac{19}{3}$',c=B,fs=18,ha='left')
b=P((-.95,1.2),(-.8,.9),eq=True,xt=[1],yt=[]).pol(lambda t:np.exp(-t/5),0,40,O,2.6).txt(.72,-.55,'$r=e^{-\\theta/5}$',c=O,fs=16)
fig(4,'spirals','Left $r=\\theta^2$. Right a spiral that never ends but has a finite length.',[a,b],w=9.6,h=4.2)
q=3**.5
d=P((-1.4,3.9),(-1.9,2.3),eq=True,step=1,ystep=1).pol(lambda t:2*s(t),0,pi,B,1.6).pol(lambda t:2*q*c(t),0,pi,O,1.6).sec(lambda t:2*s(t),0,pi/3,'#8a8a8a',.25).sec(lambda t:2*q*c(t),pi/3,pi/2,'#8a8a8a',.25).pol(lambda t:2*s(t),0,pi/3,B,4.4).pol(lambda t:2*q*c(t),pi/3,pi/2,O,4.4).pt(q*c(pi/3),q*s(pi/3),'$\\theta=\\frac{\\pi}{3}$',c=K,dx=0,dy=17,ha='center',fs=16)
fig(5,'border','Blue arc $\\frac{2\\pi}{3}$, orange arc $\\frac{\\pi}{\\sqrt{3}}$.',[d],w=6.4,h=4.6)
a=P((-3.9,7),(-5.4,2.4),eq=True,xt=[],yt=[]).pol(lambda t:t,0,2*pi,B,3); Z=[(0,0),(0,pi/2),(-pi,0),(0,-1.5*pi),(2*pi,0)]
for i in range(4): a.seg(Z[i],Z[i+1],R,2.4,(0,(5,3)))
for (X,Y),l,dx,dy in zip(Z[1:],('1.571','3.142','4.712','6.283'),(8,-7,8,0),(8,8,-14,10)): a.pt(X,Y,l,c=K,dx=dx,dy=dy,ha=('right' if dx<0 else 'center' if dx==0 else 'left'),fs=13.5)
fig(2,'quarter','Four shortcuts: 18.60. The spiral itself: 21.26.',[a],w=6,h=4.6)
p=P((0,4),(0,3.5),step=1,ystep=1,eq=True)
for a in np.linspace(0,np.pi/4,6): p.seg((0,0),(3,3*np.tan(a)),D,1.1)
p.seg((3,0),(3,3),B,3.6).pt(3,0,None,B).pt(3,3,None,B).txt(3.5,1.5,'length 3',c=B,fs=15).txt(1.15,1.75,'4.24',c=D,fs=14)
fig(3,'line','A straight line in polar form. Equal angles give longer and longer pieces.',[p],w=5.4,h=4)
