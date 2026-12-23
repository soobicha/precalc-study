from math import *
u=lambda x:2*x; l=lambda x:x*x
a=P((0,2.9),(0,5.0),'the region',step=1,ystep=1).area(u,0,2,B,g=l).f(u,B,0,2.35,lw=3).f(l,G,0,2.2,lw=3).rect(1.46,2.25,.08,.75,'#fbe3cd',O,2.2).arr((1.42,0),(1.42,2.84),R,2.2).arr((1.6,0),(1.6,2.5),V,2.2).txt(1.3,.9,'$R$',c=R,fs=19,ha='right').txt(1.72,.9,'$r$',c=V,fs=19,ha='left').txt(.95,3.3,r'$y=2x$',c=B,fs=16).txt(2.4,2.6,r'$y=x^2$',c=G,fs=16)
b=P((0,2.9),(-4.6,5.0),'turned around the x-axis',step=1,ystep=2).sol(u,0,2,k=.075,n=4).f(l,G,0,2,lw=1.6,ls='--').f(lambda x:-x*x,G,0,2,lw=1.6,ls='--').disc(1.5,3,k=.075,d=.1,inner=2.25)
fig(1,'idea','The strip doesn\'t reach the axis. So its slice is a ring.',[a,b],w=8.8,h=4)
a=P((-5.6,5.6),(-5.6,5.6),r'ring: $\pi(5^2-3^2)=16\pi$',axes=False,eq=True).ell(0,0,5,5,'#fbe3cd',O,2.4).ell(0,0,3,3,'white',O,2.4,z=4).arr((0,0),(5*cos(.6),5*sin(.6)),R,2.4).arr((0,0),(3*cos(2.4),3*sin(2.4)),V,2.4).txt(1.7,1.95,'$5$',c=R,fs=18).txt(-1.6,.6,'$3$',c=V,fs=18)
b=P((-5.6,5.6),(-5.6,5.6),r'disc: $\pi(5-3)^2=4\pi$',axes=False,eq=True).ell(0,0,2,2,'#e6e6e6',D,2.4).arr((0,0),(2*cos(.6),2*sin(.6)),K,2.2).txt(.55,.95,'$2$',fs=18)
fig(2,'ring','The ring is 2 wide, but it is much larger than a disc with the radius 2.',[a,b],w=7.6,h=3.9)
a=P((-2.6,2.9),(0,5.0),'the region',step=1,ystep=1).area(u,0,2,B,g=l).f(u,B,0,2.25,lw=3).f(l,G,0,2.15,lw=3).rect(1.25,2.44,sqrt(2.5)-1.25,.12,'#fbe3cd',O,2.2).arr((0,2.74),(1.62,2.74),R,2.2).arr((0,2.26),(1.13,2.26),V,2.2).txt(-.75,2.78,'$R$',c=R,fs=19).txt(-.75,2.24,'$r$',c=V,fs=19).txt(.85,3.2,r'$x=\frac{y}{2}$',c=B,fs=17).txt(2.3,1.7,r'$x=\sqrt{y}$',c=G,fs=16)
b=P((-2.6,2.9),(0,5.0),'turned around the y-axis',step=1,ystep=1).sol(sqrt,0,4,k=.2,horiz=False,n=4,ec=G,fc='#dcefdc').par(lambda y:y/2,lambda y:y,0,4,B,lw=1.6,ls='--').par(lambda y:-y/2,lambda y:y,0,4,B,lw=1.6,ls='--').disc(2.5,sqrt(2.5),d=.14,k=.2,horiz=False,inner=1.25)
fig(3,'yaxis','Now the parabola is the far curve.',[a,b],w=8.6,h=4.2)
