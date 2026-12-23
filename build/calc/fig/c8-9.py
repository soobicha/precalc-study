from math import *
a=P((0,4.9),(-2.7,2.9),'the region',step=1,ystep=1).area(sqrt,0,4,B).f(sqrt,B,0,4.3,lw=3).rect(2.42,0,.16,sqrt(2.5),'#fbe3cd',O,2.2).txt(2.9,.75,'$r$',c=O,fs=20).txt(1.2,1.8,r'$y=\sqrt{x}$',c=B,fs=16)
b=P((0,4.9),(-2.7,2.9),'turned around the x-axis',step=1,ystep=1).sol(sqrt,0,4,n=7).disc(2.5,sqrt(2.5)).seg((2.57,0),(2.57,sqrt(2.5)),K,2,z=7).op(lambda ax:ax.text(2.72,.7,'$r$',fontsize=17,zorder=9))
fig(1,'idea','The strip becomes a disc. Its height becomes the radius.',[a,b],w=8.8,h=3.9)
a=P((-2.6,2.6),(-2.6,2.6),'from the front',axes=False,eq=True).ell(0,0,2,2,'#fbe3cd',O,2.4).seg((0,0),(2*cos(.7),2*sin(.7)),K,2).pt(0,0,None).txt(.6,1.0,'$r$',fs=20).txt(0,-1.0,r'$\pi r^2$',c=O,fs=20)
b=P((-2.6,2.6),(-2.6,2.6),'from the side',axes=False,eq=True).seg((-2.4,0),(2.4,0),D,1.3).disc(0,2,d=.5,k=.18).txt(0,-2.45,'thickness $dx$',c=O,fs=16).seg((2.4,0),(.62,0),D,1.3,z=9)
fig(2,'disc','A flat coin: area $\\pi r^2$, thickness $dx$.',[a,b],w=7.6,h=3.3)
f=lambda x:3*x
a=P((0,2.9),(-6.8,7.2),'the line',step=1,ystep=3).area(f,0,2,B).f(f,B,0,2.2,lw=3).txt(1.05,5,r'$y=3x$',c=B,fs=16)
b=P((0,2.9),(-6.8,7.2),'the cone',step=1,ystep=3).sol(f,0,2,k=.055,n=5).arr((2,0),(2,6),R,2.2).txt(2.16,3.1,'6',c=R,fs=17).txt(1.45,.85,'2',c=G,fs=17).arr((0,0),(2,0),G,2.2)
fig(3,'cone',r'$24\pi$, the same as $\frac{1}{3}\pi\cdot6^2\cdot2$.',[a,b],w=8.2,h=3.9)
a=P((-3.6,3.9),(0,10.6),'the region',step=1,ystep=3).poly([(sqrt(9*i/60),9*i/60) for i in range(61)]+[(0,9)],'#cfe2f5',None,0,al=.8).f(lambda x:x*x,B,0,3.1,lw=3).rect(0,4.8,sqrt(5),.4,'#fbe3cd',O,2.2).txt(1.1,5.9,'$r=x$',c=O,fs=17).txt(3.0,3.2,r'$y=x^2$',c=B,fs=16)
b=P((-3.6,3.9),(0,10.6),'turned around the y-axis',step=1,ystep=3).sol(sqrt,0,9,k=.32,horiz=False,n=6).disc(5,sqrt(5),d=.4,k=.32,horiz=False)
fig(4,'yaxis','Around the y-axis the disc lies flat. The thickness is $dy$.',[a,b],w=8.6,h=4.2)
