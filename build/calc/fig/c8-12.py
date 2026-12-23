from math import *
u=lambda x:2*x; l=lambda x:x*x; X0=1.2
a=P((0,2.9),(-.3,4.9),'the region and the line $y=4$',step=1,ystep=1).area(u,0,2,B,g=l).f(u,B,0,2.3,lw=3).f(l,G,0,2.15,lw=3).seg((0,4),(2.7,4),R,2.8).arr((X0-.08,4),(X0-.08,(X0-.08)**2+.04),R,2.3).arr((X0+.08,4),(X0+.08,2*X0+.2),V,2.3).txt(X0-.2,3.1,'$R$',c=R,fs=19,ha='right').txt(X0+.2,3.3,'$r$',c=V,fs=19,ha='left').txt(2.35,2.9,r'$y=x^2$',c=G,fs=16).txt(.42,1.75,r'$y=2x$',c=B,fs=16)
b=P((-.55,2.9),(-.3,8.8),'turned around $y=4$',step=1,ystep=2).sol(lambda x:4-x*x,0,2,axis=4,k=.075,n=4,ec=G,fc='#dcefdc').f(u,B,0,2,lw=1.6,ls='--').f(lambda x:8-2*x,B,0,2,lw=1.6,ls='--').seg((-.5,4),(2.7,4),R,2,(0,(6,4))).disc(X0,4-X0**2,axis=4,k=.075,d=.09,inner=4-2*X0)
fig(1,'idea','From above, the parabola is the far curve.',[a,b],w=8.8,h=4.2)
a=P((0,2.9),(-1.6,4.9),'the region and the line $y=-1$',step=1,ystep=1).area(u,0,2,B,g=l).f(u,B,0,2.3,lw=3).f(l,G,0,2.15,lw=3).seg((0,-1),(2.7,-1),R,2.8).arr((X0-.08,-1),(X0-.08,2*X0-.2),R,2.3).arr((X0+.08,-1),(X0+.08,(X0+.08)**2-.04),V,2.3).txt(X0-.2,.45,'$R$',c=R,fs=19,ha='right').txt(X0+.2,.6,'$r$',c=V,fs=19,ha='left')
b=P((-.55,2.9),(-6.8,4.9),'turned around $y=-1$',step=1,ystep=2).sol(lambda x:2*x+1,0,2,axis=-1,k=.075,n=4).f(l,G,0,2,lw=1.6,ls='--').f(lambda x:-2-x*x,G,0,2,lw=1.6,ls='--').seg((-.5,-1),(2.7,-1),R,2,(0,(6,4))).disc(X0,2*X0+1,axis=-1,k=.075,d=.09,inner=X0**2+1)
fig(2,'below','From below, the straight line is the far curve.',[a,b],w=8.8,h=4.2)
Y0=1.6
a=P((-1.8,3.6),(0,4.9),'axis $x=-1$',step=1,ystep=1).area(u,0,2,B,g=l).f(u,B,0,2.3,lw=3).f(l,G,0,2.15,lw=3).seg((-1,0),(-1,4.6),R,2.8).arr((-1,Y0+.12),(sqrt(Y0)-.02,Y0+.12),R,2.3).arr((-1,Y0-.12),(Y0/2-.1,Y0-.12),V,2.3).txt(.32,2.08,'$R$',c=R,fs=18).txt(.28,1.12,'$r$',c=V,fs=18)
b=P((-.6,3.6),(0,4.9),'axis $x=3$',step=1,ystep=1).area(u,0,2,B,g=l).f(u,B,0,2.3,lw=3).f(l,G,0,2.15,lw=3).seg((3,0),(3,4.6),R,2.8).arr((3,Y0+.12),(Y0/2+.08,Y0+.12),R,2.3).arr((3,Y0-.12),(sqrt(Y0)+.02,Y0-.12),V,2.3).txt(2.4,2.12,'$R$',c=R,fs=18).txt(2.4,1.05,'$r$',c=V,fs=18)
fig(3,'vertical','Left axis: the parabola is far. Right axis: the straight line is far.',[a,b],w=8.8,h=4)
