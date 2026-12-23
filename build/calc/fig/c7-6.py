from math import *
p=P((-1.2,2.4),(-6,8),None,step=1,ystep=2)
g=lambda x,C_:3*x**3-2*x*x+C_
for C_ in(-5,-3,4,6):
    p.f(lambda x,C_=C_:max(-9,min(12,g(x,C_))),'#a9b2bb',-1.15,1.95,lw=2)
p.f(lambda x:max(-9,min(12,g(x,1))),B,-1.15,1.75,lw=3.6).pt(1,2,None,c=R,ms=9).txt(1.12,1.55,'$(1,2)$',c=R,fs=15,ha='left',bg='white').txt(.42,2.0,'$C=1$',c=B,fs=15)
fig(1,'pick','$y=3x^3-2x^2+C$. Only one curve goes through the point.',[p],w=6,h=4.1)
f=lambda x:-1/(3*x+1)
p=P((-2.4,3.4),(-3.2,3.2),None,step=1,ystep=1).f(f,'#a9b2bb',-2.3,-.44,lw=2.4,n=600).f(f,B,-.228,3.2,lw=3.4,n=600).dash((-1/3,-3.2),(-1/3,3.2),O).pt(0,-1,'$(0,-1)$',c=R,dx=10,dy=-12,ms=9).pt(2,-1/7,'$y(2)$',c=G,dx=0,dy=12,ha='center').txt(-.45,-2.6,'gap',c=O,fs=14,ha='right').txt(-1.5,1.05,'other branch',c=D,fs=13)
fig(2,'gap','The solution is only the branch through the point.',[p],w=6.4,h=3.9)
p=P((-4,4),(-5,5),None,step=1,ystep=1).par(lambda t:3*cos(t),lambda t:sqrt(18)*sin(t),0,pi,'#a9b2bb',lw=2.6).par(lambda t:3*cos(t),lambda t:sqrt(18)*sin(t),pi,2*pi,B,lw=3.6).pt(1,-4,'$(1,-4)$',c=R,dx=9,dy=-13,ms=9).txt(3.1,3.2,'plus',c=D,fs=16).txt(3.1,-3.0,'minus',c=B,fs=16)
fig(3,'branch','$y^2=18-2x^2$. The point lies on the lower half.',[p],w=5.4,h=4.6)
xs=lambda y:sqrt((y**3+y+2)/2)
p=P((-3.6,3.6),(-1.4,3),None,step=1,ystep=1).par(xs,lambda y:y,-1,2.55,B,lw=3).par(lambda y:-xs(y),lambda y:y,-1,2.55,B,lw=3).dash((-3.4,2),(3.4,2),O).pt(1,0,'$(1,0)$',c=R,dx=10,dy=9,ms=9).pt(sqrt(6),2,r'$\sqrt{6}$',c=G,dx=10,dy=-14).pt(-sqrt(6),2,r'$-\sqrt{6}$',c=G,dx=-10,dy=-14,ha='right').txt(.12,2.22,'$y=2$',c=O,fs=14,ha='left')
fig(4,'implicit','$y^3+y=2x^2-2$. You can use the curve without solving for $y$.',[p],w=6.4,h=3.6)
