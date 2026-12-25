from math import *
f=lambda x:-x**4+2*x**3+12*x**2+4
p=P((-3.6,5.6),(-50,112),None,step=1,ystep=25).f(f,R,-3.1,-1,lw=3.2).f(f,G,-1,2,lw=3.2).f(f,R,2,4.85,lw=3.2).pt(-1,13,None,c=O).txt(-1.8,38,'(−1, 13)',c=O,fs=13.5).pt(2,52,'(2, 52)',c=O,dx=-9,dy=6,ha='right').txt(-2.05,-24,'cap',c=R,fs=14).txt(.75,28,'cup',c=G,fs=14).txt(3.35,100,'cap',c=R,fs=14)
q=signs(['−1','2'],[("$f''$",'-+-','00')],'nun',shape=True)
fig(1,'idea',"$f(x)=-x^4+2x^3+12x^2+4$. The sign of $f''$ gives the bend.",[p,q],w=11,h=3.5,wr=[1,1.1])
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

dg=lambda x:1.6*sin(pi*x/2)+.5
a=P((-.3,6.3),(-1.7,2.9),"the derivative $f'$",step=1,ystep=1).f(dg,B,0,6,lw=3).pt(1,2.1,'hilltop',c=O,dx=0,dy=10,ha='center').pt(3,-1.1,'valley',c=O,dx=0,dy=-22,ha='center').pt(5,2.1,'hilltop',c=O,dx=0,dy=10,ha='center')
F=lambda x:3.2/pi*(1-cos(pi*x/2))+.5*x+.3
b=P((-.3,6.3),(-.6,5.6),'the function $f$',step=1,ystep=1)
for u,v,c in((0,1,G),(1,3,R),(3,5,G),(5,6,R)): b.f(F,c,u,v,lw=3)
for x0 in(1,3,5): b.pt(x0,F(x0),None,c=O)
b.txt(2.2,3.75,'cap',c=R,fs=14).txt(3.8,1.55,'cup',c=G,fs=14).txt(.75,.55,'cup',c=G,fs=14,ha='left').txt(5.35,5.3,'cap',c=R,fs=14)
fig(0,'dgraph',"Each hilltop and each valley of $f'$ is an inflection point of $f$.",[a,b],w=10.6,h=3.6,cols=2)
E_=lambda d:100*d*d/(d*d+48)
c=P((0,26),(0,112),None,step=4,ystep=25,xl='d',yl='E').f(E_,G,0,4,lw=3.2).f(E_,R,4,24,lw=3.2).tan(E_,4,K,half=3.4,lw=1.5).pt(4,25,'(4, 25)',c=O,dx=10,dy=-8).dash((0,100),(25,100),K).txt(2.1,17,'cup',c=G,fs=14).txt(13,68,'cap',c=R,fs=14)
fig(0,'dose','Up to 4 mg each milligram brings more than the one before, after that less.',[c],w=7,h=3.7)
