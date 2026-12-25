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
_u=lambda x:2*x; _l=lambda x:x*x-x
_a=P((0,3.7),(-1,9.2),'the region and $y=7$',step=1,ystep=2).area(_u,0,3,B,g=_l).f(_u,B,0,3.3,lw=3).f(_l,G,0,3.3,lw=3).seg((0,7),(3.6,7),R,2.8).arr((1.62,7),(1.62,1.62**2-1.5),R,2.3).arr((1.8,7),(1.8,3.75),V,2.3).txt(1.38,5.6,'$R$',c=R,fs=18).txt(2.02,5.6,'$r$',c=V,fs=18).txt(.62,2.55,'$2x$',c=B,fs=16).txt(2.75,2.4,'$x^2-x$',c=G,fs=16)
_b=P((-.5,3.7),(-1,15.4),'the solid',step=1,ystep=4).sol(lambda x:7-_l(x),0,3,axis=7,k=.05,n=5,ec=G,fc='#dcefdc').f(_u,B,0,3,lw=1.6,ls='--').f(lambda x:14-2*x,B,0,3,lw=1.6,ls='--').seg((-.4,7),(3.6,7),R,2,(0,(6,4))).disc(1.7,7-_l(1.7),axis=7,d=.1,k=.05,inner=7-3.4)
fig(0,'three','The arrows start at the red line. The parabola is far, the straight line is near.',[_a,_b],w=8.8,h=4.2)
_p=P((-.7,3.1),(-.1,3.7),'',axes=False); _e=['7','x','-x^2']; _t=[['49','7x','-7x^2'],['7x','x^2','-x^3'],['-7x^2','-x^3','x^4']]; _cc={'49':'#eeeeee','7x':'#cfe2f5','-7x^2':'#fbe3cd','x^2':'#fbe3cd','-x^3':'#dcefdc','x^4':'#e6d8f0'}
for _i in range(3):
    _p.txt(_i+.5,3.3,f'${_e[_i]}$',fs=18).txt(-.36,2.5-_i,f'${_e[_i]}$',fs=18)
    for _j in range(3): _p.rect(_j,2-_i,1,1,_cc[_t[_i][_j]],K,1.6).txt(_j+.5,2.5-_i,f'${_t[_i][_j]}$',fs=18)
fig(0,'table','Boxes with the same color are added.',[_p],w=4.6,h=4.1)
_a=P((0,5.9),(0,2.6),'the region and $x=5$',step=1,ystep=1).area(sqrt,0,4,B,g=lambda x:x/2).f(sqrt,B,0,4.6,lw=3).f(lambda x:x/2,G,0,4.6,lw=3).seg((5,0),(5,2.4),R,2.8).arr((5,1.08),(1.2,1.08),R,2.3).arr((5,.9),(1.84,.9),V,2.3).txt(3.4,1.27,'$R$',c=R,fs=17).txt(3.4,.66,'$r$',c=V,fs=17).txt(1.0,1.5,r'$\sqrt{x}$',c=B,fs=16).txt(1.6,.4,r'$\frac{x}{2}$',c=G,fs=17)
_b=P((-.6,10.9),(-.5,2.6),'the solid',step=5,ystep=1).sol(lambda y:5-y*y,0,2,axis=5,k=.05,horiz=False,n=3).par(lambda y:2*y,lambda y:y,0,2,G,lw=1.7,ls='--').par(lambda y:10-2*y,lambda y:y,0,2,G,lw=1.7,ls='--').seg((5,-.3),(5,2.4),R,2,(0,(6,4))).disc(1,4,axis=5,d=.09,k=.05,horiz=False,inner=3)
fig(0,'right','At the height 1 the ring has $R=4$ and $r=3$.',[_a,_b],w=9.6,h=3.4)
_c=lambda x:2*cos(x)
_p=P((-2.6,2.4),(0,2.7),'',step=1,ystep=1,eq=True).poly([(-2,0),(0,2)]+[(i*pi/80,2*cos(i*pi/80)) for i in range(41)],'#cfe2f5',None,0,al=.8).f(lambda x:x+2,B,-2,.35,lw=3).f(_c,G,-.4,pi/2,lw=3).seg((-2,0),(-2,2.5),R,2.8).rect(-1,.93,1+acos(.5),.14,'#fbe3cd',O,2.2).txt(-1.35,1.55,'$y=x+2$',c=B,fs=14).txt(1.55,1.45,r'$y=2\cos x$',c=G,fs=14).txt(-1.95,2.62,'$x=-2$',c=R,fs=14)
fig(0,'arc','At the height $y$ the strip begins at $x=y-2$ and ends at the cosine curve.',[_p],w=6.8,h=3.8)
_p=P((-1.6,3.8),(-1.6,4.9),'',step=1,ystep=1,eq=True).area(u,0,2,B,g=l).f(u,B,0,2.2,lw=2.4).f(l,G,0,2.12,lw=2.4)
_p.seg((-1.5,4),(3.6,4),R,2.4).seg((-1.5,-1),(3.6,-1),R,2.4).seg((-1,-1.5),(-1,4.6),V,2.4).seg((3,-1.5),(3,4.6),V,2.4).seg((1,1.6),(1,4),R,2,(0,(4,3))).seg((1,1.6),(1,-1),R,2,(0,(4,3))).seg((-1,1.6),(3,1.6),V,2,(0,(4,3))).pt(1,1.6,None).txt(.72,3.2,'2.4',c=R,fs=14).txt(1.3,-.55,'2.6',c=R,fs=14).txt(-.5,1.85,'2',c=V,fs=14).txt(2.4,1.85,'2',c=V,fs=14)
fig(0,'center','The black point is the balance point. Its distance to the axis decides the volume.',[_p],w=5.6,h=5.4)
