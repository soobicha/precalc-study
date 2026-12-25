from math import *
f=lambda x:6*x-x*x
p=P((0,7),(0,10),None,step=1,ystep=3).area(f,0,6,B).f(f,B,0,6,lw=3.2).rect(0,0,6,6,'none',O,3).dash((0,6),(6,6),O).txt(6.15,6,'average 6',c=O,fs=15,ha='left').txt(3,8.0,'too much',c=B,fs=14).txt(.62,5.2,'gap',c=O,fs=14).txt(5.4,5.2,'gap',c=O,fs=14)
fig(1,'idea','What sticks out above fills the two gaps. Both areas are 36.',[p],w=6.6,h=3.9)
a=P((-2.2,2.2),(-1.4,1.4),r'sine: $\sin(-1)=-\sin1$',step=1,ystep=1).f(sin,B,-2.1,2.1,lw=3).dash((1,0),(1,sin(1)),O).dash((-1,0),(-1,-sin(1)),R).pt(1,sin(1),None,c=O).pt(-1,-sin(1),None,c=R)
b=P((-2.2,2.2),(-1.4,1.4),r'cosine: $\cos(-1)=\cos1$',step=1,ystep=1).f(cos,G,-2.1,2.1,lw=3).dash((1,0),(1,cos(1)),O).dash((-1,0),(-1,cos(1)),O).pt(1,cos(1),None,c=O).pt(-1,cos(1),None,c=O)
fig(2,'odd','Sine changes its sign, cosine does not.',[a,b],w=8.6,h=3.1)
s=sqrt(3)
p=P((0,7),(0,10),None,step=1,ystep=3).f(f,B,0,6,lw=3.2).seg((0,6),(6.3,6),O,2.6).dash((3-s,0),(3-s,6),R).dash((3+s,0),(3+s,6),R).pt(3-s,6,None,c=R).pt(3+s,6,None,c=R).txt(3-s+.12,.9,'1.27',c=R,fs=14,ha='left').txt(3+s+.12,.9,'4.73',c=R,fs=14,ha='left').txt(6.4,6.7,'average',c=O,fs=14)
fig(3,'reach','A continuous curve reaches its average value. Here twice.',[p],w=6.2,h=3.5)
g=lambda x:1.2+.32*x*x
A_=1.2+.32*16/3
a=P((0,4.8),(0,7),'average value: a height',step=1,ystep=2).area(g,0,4,B).f(g,B,0,4.15,lw=3).rect(0,0,4,A_,'none',O,3)
b=P((0,4.8),(0,7),'average rate of change: a slope',step=1,ystep=2).f(g,B,0,4.15,lw=3).seg((0,g(0)),(4,g(4)),R,3).pt(0,g(0),None).pt(4,g(4),None)
fig(4,'two','The same curve, two different questions.',[a,b],w=8.6,h=3.4)
_pt=[(0,'0'),(pi,r'$\pi$'),(2*pi,r'$2\pi$')]
fig(0,'neg','Left the average is 0.64. Right hill and valley cancel: average 0.',[P((-.4,7),(-1.3,1.5),'from 0 to $\\pi$',xt=_pt[1:],ystep=1).area(sin,0,pi,B).f(sin,B,0,2*pi,lw=2.6).seg((0,2/pi),(pi,2/pi),O,3).txt(4.6,.75,'0.64',c=O,fs=15),P((-.4,7),(-1.3,1.5),'from 0 to $2\\pi$',xt=_pt[1:],ystep=1).area(sin,0,pi,B).area(sin,pi,2*pi,R).f(sin,B,0,2*pi,lw=2.6).seg((0,0),(2*pi,0),O,3).txt(1.55,.35,'+2',c=B,fs=15).txt(4.7,-.42,'−2',c=R,fs=15)],w=9,h=3.1)
fig(0,'jump','The average 3 is never reached: the function jumps over it.',[P((0,4.8),(0,6),None,step=1,ystep=1).seg((0,1),(2,1),B,4).seg((2,5),(4,5),B,4).hole(2,1).pt(2,5,None,c=B,ms=8).seg((0,3),(4.4,3),O,2.6,'--').txt(1,3.4,'average 3',c=O,fs=15)],w=5.8,h=3.4)
fig(0,'mvt','Slope 6 on the left, height 6 on the right. Both at $c=3$.',[P((0,6),(-2,29),'$F(x)=x^2$: slopes',step=1,ystep=10).f(lambda x:x*x,B,0,5.25,lw=3).seg((1,1),(5,25),R,3).seg((1.4,-.6),(4.6,18.6),O,3).pt(1,1,None).pt(5,25,None).pt(3,9,None,c=O,ms=9).txt(4.75,8.2,'$c=3$',c=O,fs=15),P((0,6),(-.7,12),'$f(x)=2x$: heights',step=1,ystep=2).area(lambda x:2*x,1,5,B).f(lambda x:2*x,B,0,5.6,lw=3).rect(1,0,4,6,'none',O,3).pt(3,6,None,c=O,ms=9).txt(3.35,5.0,'$c=3$',c=O,fs=15,ha='left')],w=9,h=3.8)
fig(0,'join','The wide piece counts more: the common average is 8.5, not 7.',[P((0,9.6),(0,12),None,step=2,ystep=2).rect(0,0,2,4,'#cfe2f5',B,2).rect(2,0,6,10,'#d9efd9',G,2).seg((0,8.5),(8.4,8.5),O,3).txt(1,2,'area 8',c=B,fs=15).txt(5,4.6,'area 60',c=G,fs=16).txt(9,8.5,'8.5',c=O,fs=16)],w=6.2,h=3.6)
