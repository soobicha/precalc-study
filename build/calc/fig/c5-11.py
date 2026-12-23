from math import *
p=P((0,20),(0,5),axes=False)
for i,(t,u) in enumerate((('text and\ndrawing',''),('objective\n$S=x+4y$','constraint\n$xy=36$'),('one variable\n$S=x+\\frac{144}{x}$',''),("$S'=0$,\ncheck",''))):
    x=.2+i*5; p.rect(x,1.9,4.0,2.4,'#e3edf8' if i in(1,2) else '#f3f3f3',B if i in(1,2) else K).txt(x+2,3.1,t,fs=14.5)
    if u: p.txt(x+2,.85,u,c=O,fs=13.5)
    if i<3: p.arr((x+4.1,3.1),(x+4.9,3.1),K,2.4)
p.arr((8.6,.85),(12.2,1.8),O,2,t='put it in',at=.6,dx=8,dy=-12)
fig(1,'idea','The first three boxes are the new part. The last one you know.',[p],w=9.4,h=2.6)
a=P((-4,50),(-6,31),axes=False,eq=True).rect(0,0,45,24,'#f6efe2',K,1.8)
for x,y in((0,0),(40,0),(0,19),(40,19)): a.rect(x,y,5,5,'white',R,1.6)
a.seg((5,5),(40,5),B,1.6,'--').seg((5,19),(40,19),B,1.6,'--').seg((5,5),(5,19),B,1.6,'--').seg((40,5),(40,19),B,1.6,'--').txt(22.5,12,'bottom',c=B,fs=14).txt(22.5,20.9,'$45-2x$',c=B,fs=13).txt(7,12,'$24-2x$',c=B,fs=13,rot=90).txt(2.5,2.5,'$x$',c=R,fs=15).txt(42.5,21.5,'$x$',c=R,fs=15).txt(22.5,-2.6,'45',fs=14).txt(47.6,12,'24',fs=14)
V=lambda x:x*(24-2*x)*(45-2*x)
b=P((0,13),(0,2900),None,step=2,ystep=500,yl='V').f(V,B,0,12,lw=3).pt(5,2450,'(5, 2450)',c=R,dx=10,dy=9).dash((5,0),(5,2450))
fig(2,'box','Every side loses $2x$. The best cut is $x=5$ cm.',[a,b],w=10.6,h=3.6,wr=[1.25,1])
Rv=lambda x:50*x; C=lambda x:x**3-9*x**2+29*x+20
c=P((0,11.6),(0,580),None,step=1,ystep=100,yl='dollars').f(Rv,G,0,11,lw=3).f(C,R,0,11,lw=3).area(Rv,.86,10.77,G,g=C).arr((7,C(7)+4),(7,Rv(7)-4),K,2,both=True).txt(7.15,235,'225',fs=14,ha='left').tan(C,7,K,half=1.6,lw=1.5,ls='--').txt(3.4,262,'revenue',c=G,fs=14).txt(9.3,190,'cost',c=R,fs=14).dash((7,0),(7,C(7)))
fig(3,'profit','In thousand dollars. The gap is largest at 7: there both slopes are 50.',[c],w=6.6,h=3.9)
import numpy as np
d=P((-1,7),(-1.4,7),axes=False,eq=True)
o=(1.2,.7)
q=lambda x,y,z:(.5+x*2.6+y*1.25,.1+y*.8+z*4.2)
F=[q(0,0,0),q(1,0,0),q(1,1,0),q(0,1,0)]; T=[q(0,0,1),q(1,0,1),q(1,1,1),q(0,1,1)]
d.poly(F,'#f6e3cf',O,1.6).poly([F[0],F[1],T[1],T[0]],'#dce8f5',B,1.8,al=.55).poly([F[1],F[2],T[2],T[1]],'#c9dbef',B,1.8,al=.55).seg(F[3],T[3],B,1.2,'--').seg(T[0],T[3],B,1.8).seg(T[3],T[2],B,1.8).seg(F[0],F[3],O,1.2,'--').seg(F[3],F[2],O,1.2,'--').txt(1.8,-.35,'$x$',fs=16).txt(3.95,.2,'$x$',fs=16).txt(4.75,2.9,'$h$',fs=16).txt(2.4,6.2,'open',c=D,fs=13).txt(2.6,-.95,'bottom: 10 per m$^2$',c=O,fs=12).txt(-.15,2.4,'sides: 2 per m$^2$',c=B,fs=12,rot=90)
K_=lambda x:10*x*x+160/x
e_=P((0,5),(0,330),None,step=1,ystep=50,yl='C').f(K_,B,.5,5,lw=3).pt(2,120,'(2, 120)',c=G,dx=0,dy=-15,ha='center')
fig(4,'tank','Bottom 10 dollars, sides 2 dollars per square meter, volume 20 cubic meters.',[d,e_],w=9.2,h=3.7)
s=P((0,5.4),(-.4,2.9),None,step=1,ystep=1,eq=True).f(sqrt,B,0,5.2,lw=3,n=900).pt(3,0,'(3, 0)',c=K,dx=8,dy=11).seg((3,0),(2.5,sqrt(2.5)),R,2.6).pt(2.5,sqrt(2.5),'$x=2.5$',c=R,dx=-4,dy=14,ha='right').tan(sqrt,2.5,D,half=1.1,lw=1.4,ls='--').seg((3,0),(1,1),'#bbbbbb',1.4).seg((3,0),(4,2),'#bbbbbb',1.4)
fig(5,'distance','The shortest way is perpendicular to the tangent line.',[s],w=6.8,h=4)
