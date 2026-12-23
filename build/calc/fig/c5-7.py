from math import *
f=lambda x:-x**4+6*x**2-2*x+1
p=P((-3,3),(-12,17),None,step=1,ystep=5).f(f,R,-2.75,-1,lw=3.2).f(f,G,-1,1,lw=3.2).f(f,R,1,2.6,lw=3.2).pt(-1,8,'(−1, 8)',c=O,dx=-8,dy=4,ha='right').pt(1,4,'(1, 4)',c=O,dx=9,dy=-8).txt(-1.75,15.4,'cap',c=R,fs=14).txt(.62,-1.6,'cup',c=G,fs=14).txt(1.75,8.2,'cap',c=R,fs=14)
q=signs(['−1','1'],[("$f''$",'-+-','00')],'nun',shape=True)
fig(1,'idea',"$f(x)=-x^4+6x^2-2x+1$. The sign of $f''$ gives the bend.",[p,q],w=11,h=3.5,wr=[1,1.1])
g=lambda x:x**4/4-2*x**3+6*x**2
a=P((-1.6,6.6),(-10,95),"$g''=3(x-2)^2$",step=1,ystep=20).f(g,G,-1.6,6.6,lw=3).pt(2,g(2),None,c=K).txt(2.2,48,'cup before,\ncup after',c=G,fs=13)
h=lambda x:x**5-5*x**4
b=P((-2.4,6),(-300,150),"$h''=20x^2(x-3)$",step=1,ystep=100).f(h,R,-2,3,lw=3).f(h,G,3,5.25,lw=3).pt(3,-162,'inflection point',c=O,dx=-9,dy=-6,ha='right').pt(0,0,None,c=K).txt(2.55,42,'cap before and after',c=R,fs=11.5,ha='center').txt(5.45,-190,'cup',c=G,fs=13)
fig(2,'candidates',"A zero of $f''$ is only a candidate. At 2 on the left and at 0 on the right the bend stays the same.",[a,b],w=10.6,h=3.8)
import numpy as np
c=lambda x:np.cbrt(x-1)
r=P((-3,5),(-1.9,1.9),None,step=1,ystep=1).f(c,G,-3,1,lw=3,n=1500).f(c,R,1,5,lw=3,n=1500).dash((1,-1.2),(1,1.2),K).pt(1,0,'(1, 0)',c=O,dx=10,dy=-12).txt(-1.5,-.85,'cup',c=G,fs=14).txt(3.4,.9,'cap',c=R,fs=14)
fig(3,'cube','$f(x)=\\sqrt[3]{x-1}$. At 1 the slope is infinite, and the bend changes.',[r],w=6.6,h=3.5)
d=lambda x:3/(x-2)
s=P((-3,7),(-6,6),None,step=1,ystep=2).f(d,R,-3,1.5,lw=3).f(d,G,2.5,7,lw=3).dash((2,-6),(2,6),O).txt(-.6,-3,'cap',c=R,fs=14).txt(4.6,2.9,'cup',c=G,fs=14).txt(2.15,-4.6,'no point here',c=O,fs=12.5,ha='left')
fig(4,'quotient','$f(x)=\\frac{3}{x-2}$. The bend changes at the gap, but there is no inflection point.',[s],w=6.6,h=3.8)
e_=lambda x:exp(-x*x/2)
t=P((-3.6,3.6),(-.12,1.25),None,step=1,ystep=.5).f(e_,G,-3.6,-1,lw=3).f(e_,R,-1,1,lw=3).f(e_,G,1,3.6,lw=3).pt(-1,e_(1),None,c=O).pt(1,e_(1),None,c=O).dash((-1,0),(-1,e_(1))).dash((1,0),(1,e_(1))).txt(1.18,.7,'inflection point',c=O,fs=13,ha='left').txt(-.45,1.1,'cap',c=R,fs=14).txt(2.3,.27,'cup',c=G,fs=14).txt(-2.3,.27,'cup',c=G,fs=14)
fig(5,'bell','$e^{-x^2/2}$: the inflection points are at $-1$ and 1, one standard deviation from the center.',[t],w=6.8,h=3.5)
