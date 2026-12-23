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
