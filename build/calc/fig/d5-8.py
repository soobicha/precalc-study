import numpy as np
c,s,pi=np.cos,np.sin,np.pi; f=lambda t:4*c(t); g=lambda t:2+0*t
def base(t): return P((-2.4,4.6),(-2.4,2.6),title=t,eq=True,xt=[],yt=[]).pol(f,0,pi,B,2.8).pol(g,0,2*pi,O,2.8)
a=base('subtract: 7.65').sec(f,-pi/3,pi/3,G,.3,g=g).seg((0,0),(2*c(.35),2*s(.35)),D,1.8,(0,(4,3))).arr((2*c(.35),2*s(.35)),(4*c(.35)**2,4*c(.35)*s(.35)),R,3).pt(1,3**.5,'$\\theta=\\frac{\\pi}{3}$',c=K,dx=-5,dy=11,fs=16,ha='center')
b=base('add: 4.91').sec(g,-pi/3,pi/3,O,.35).sec(f,pi/3,pi/2,B,.4).sec(f,-pi/2,-pi/3,B,.4).arr((0,0),(2*c(.35),2*s(.35)),R,3).arr((0,0),(4*c(1.25)**2,4*c(1.25)*s(1.25)),R,3).pt(1,3**.5,None,c=K)
fig(1,'cases','Blue $r=4\\cos\\theta$, orange $r=2$. The red arrows show the part of the ray that counts.',[a,b],w=10.4,h=4.2)
h=lambda t:1+c(t)
d=P((-.9,2.4),(-1.5,1.6),eq=True,step=1,ystep=1).pol(h,0,2*pi,B,2.8).pol(s,0,pi,O,2.8).sec(s,0,pi/2,O,.4).sec(h,pi/2,pi,B,.4).pt(0,1,'$\\theta=\\frac{\\pi}{2}$',c=K,dx=-9,dy=9,ha='right',fs=16).arr((.9,1.45),(.22,.6),O,1.6).txt(.95,1.5,'$\\sin\\theta$',c=O,fs=15,ha='left').arr((-.55,.2),(-.06,.4),B,1.6).txt(-.68,-.14,'$1+\\cos\\theta$',c=B,fs=13.5,ha='center',va='top')
fig(2,'heart','Up to $\\frac{\\pi}{2}$ the circle is the edge, after it the heart curve.',[d],w=6.2,h=4.6)
