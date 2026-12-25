from math import *
f=lambda x:.9+.28*x+.05*x*x
p=P((0,6.4),(-.6,4.6),None,xt=[(2.4,'$x$'),(4.4,'$x+h$')],yt=[(f(2.4),'$m$'),(f(4.4),'$M$')]).rect(2.4,0,2,f(4.4),'#f9dcd8',R,1.8).area(f,2.4,4.4,B).rect(2.4,0,2,f(2.4),'#cfe2f5',B,1.8).f(f,K,.3,5.9,lw=3).dash((0,f(2.4)),(2.4,f(2.4)),B).dash((0,f(4.4)),(2.4,f(4.4)),R).txt(3.4,.8,r'$m\cdot h$',c=B,fs=18).txt(5.2,2.2,'the strip is\nin between',c=K,fs=13.5)
fig(1,'sandwich','More than the low rectangle, less than the high one.',[p],w=6.6,h=3.9)
g=lambda t:t*t; c=sqrt(3)
fig(2,'mean','The red piece fills the empty corner. Both areas are 9.',[P((0,3.6),(0,9.8),None,xt=[(1,'1'),(c,'$c$'),(3,'3')],yt=[(3,'$f(c)=3$'),(9,'9')]).rect(0,0,3,3,'#cfe2f5',B,2).area(g,c,3,R,g=lambda x:3).area(lambda x:3,0,c,O,g=g).f(g,K,0,3,lw=3).pt(c,3,None,c=G,ms=9).txt(.62,1.9,'gap',c=O,fs=15).txt(2.62,4.4,'too\nmuch',c=R,fs=14)],w=6,h=4)
G1=lambda x:.35*x*x-.02*x**3-.3; 
h1=lambda x:G1(x)-G1(1); h2=lambda x:h1(x)+2
fig(3,'shift','$F$ is $g$, moved up by $C$. The climb is the same.',[P((0,6.6),(-.8,9.9),None,xt=[(1,'$a$'),(5,'$b$')],yt=[]).f(h1,B,.4,5.5,lw=3).f(h2,G,.4,5.4,lw=3).pt(1,0,None,c=B,ms=7).pt(1,2,None,c=G,ms=7).arr((5,0),(5,h1(5)),B,2.6,both=1).dash((1,2),(5.25,2),G).arr((5.25,2),(5.25,h2(5.25)),G,2.6,both=1).arr((1,.1),(1,1.9),O,2.2,both=1).txt(.72,1,'$C$',c=O,fs=16).txt(3.9,2.4,'$g$',c=B,fs=18).txt(2.7,5,'$F$',c=G,fs=18)],w=6.4,h=4)
_f=lambda x:1.5+.9*sin(.75*x)+.12*x
def _pp(t): return P((0,6.5),(0,3.9),t,xt=[(.6,'$a$'),(3.4,'$x$'),(4.5,'$x+h$')],yt=[],xl='t')
fig(0,'diff','Large area minus small area: the strip is left.',[_pp('$g(x+h)$').area(_f,.6,4.5,G).f(_f,K,.2,6,lw=2.8).dash((3.4,0),(3.4,_f(3.4)),G),_pp('minus $\\;g(x)$').area(_f,.6,3.4,B).f(_f,K,.2,6,lw=2.8),_pp('equals the strip').area(_f,3.4,4.5,O).f(_f,K,.2,6,lw=2.8)],w=9.6,h=2.9)
fig(0,'corner','A jump of $f$ becomes a corner of $g$.',[P((0,4.8),(0,3.9),'$f(t)$',step=1,ystep=1,xl='t').rect(0,0,2,1,'#cfe2f5',B,0).rect(2,0,2.2,3,'#dcefdc',G,0).seg((0,1),(2,1),B,3.2).seg((2,3),(4.4,3),G,3.2).hole(2,1).pt(2,3,None,c=G,ms=7),P((0,4.8),(0,9.75),'$g(x)=\\int_0^xf(t)\\,dt$',step=1,ystep=2).seg((0,0),(2,2),B,3.2).seg((2,2),(4.35,9.05),G,3.2).pt(2,2,None,c=O,ms=9).txt(3.05,1.3,'corner at (2, 2)',c=O,fs=14).txt(.85,2.2,'slope 1',c=B,fs=14).txt(2.4,6.6,'slope 3',c=G,fs=14)],w=8.6,h=3.4)
_q=P((0,4.9),(0,27.5),'speed $v=6t$',step=1,ystep=6,xl='t')
for _i,_v in ((1,6),(2,12),(3,18)): _q.rect(_i,0,1,_v,'#cfe2f5',B,1.6).txt(_i+.5,_v/2,str(_v),c=B,fs=17)
_q.f(lambda t:6*t,K,0,4.4,lw=3)
_s=P((0,4.9),(0,55),'position $s=3t^2$',step=1,yt=[(3,'3'),(12,'12'),(27,'27'),(48,'48')],xl='t').f(lambda t:3*t*t,G,0,4.2,lw=3)
for _t in (1,2,3,4): _s.pt(_t,3*_t*_t,None,c=G,ms=7)
_s.dash((1,3),(4.4,3),O).arr((4.4,3),(4.4,48),O,2.4,both=1).dash((4,48),(4.4,48),O).txt(3.7,16,'climb 45',c=O,fs=15)
fig(0,'sums','Three rectangles: 36, still too little. The climb is 45.',[_q,_s],w=8.8,h=3.6)
