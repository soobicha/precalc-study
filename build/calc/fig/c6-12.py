from math import *
f=lambda x:6*x*x-4*x
a=P((0,3.6),(0,46),None,step=1,ystep=10).area(f,1,3,B).f(f,B,0,3.05,lw=3).txt(2.35,8,'36',c=B,fs=20)
b=P((0,10),(0,6),axes=False)
for i,(t,c) in enumerate((('1. find $F$:  $2x^3-2x^2$',B),('2. put in:  $F(3)=36$,  $F(1)=0$',G),('3. subtract:  $36-0=36$',O))): b.rect(.2,4.2-1.75*i,9.6,1.3,'white',c,1.8).txt(.6,4.85-1.75*i,t,c=c,fs=16,ha='left')
fig(1,'steps','Three steps, the same for every function.',[a,b],w=9,h=3.5,wr=[1,1.35])
g=lambda x:1/x**2 if abs(x)>.05 else 400
fig(2,'gap','The function shoots up at 0. The theorem is not allowed here.',[P((-2.4,2.4),(-.6,9),None,xt=[(-1,'$-1$'),(1,'1')],ystep=2).area(g,-1,-.34,R).area(g,.34,1,R).f(g,B,-2.2,-.34,lw=3).f(g,B,.34,2.2,lw=3).dash((0,0),(0,8.8),R).txt(1.55,6,'no value\nat 0',c=R,fs=15)],w=5.6,h=3.7)
s=lambda x:3*sin(x)
fig(3,'sine','One arch of $3\\sin x$ has the area 6.',[P((0,3.9),(0,3.5),None,xt=[(pi/2,r'$\frac{\pi}{2}$'),(pi,r'$\pi$')],ystep=1).area(s,0,pi,B).f(s,B,0,pi,lw=3).txt(pi/2,1.2,'6',c=B,fs=24)],w=5.8,h=3.4)
p1=lambda x:x*x; p2=lambda x:12-x
fig(4,'pieces','Two formulas, two areas: $9+22.5=31.5$.',[P((0,6.8),(0,10.4),None,step=1,ystep=3).area(p1,0,3,B).area(p2,3,6,G).f(p1,B,0,3,lw=3).f(p2,G,3,6,lw=3).dash((3,0),(3,10),O).txt(2.2,1.3,'9',c=B,fs=20).txt(4.5,3.4,'22.5',c=G,fs=20).txt(1.15,3.6,'$x^2$',c=B,fs=17).txt(5.2,8,'$12-x$',c=G,fs=17)],w=6.6,h=3.9)
fig(5,'abs','Two triangles: $9+4=13$.',[P((0,5.8),(0,7),None,step=1,ystep=2).poly([(0,0),(0,6),(3,0)],'#cfe2f5',B,0).poly([(3,0),(5,0),(5,4)],'#dcefdc',G,0).seg((0,6),(3,0),B,3).seg((3,0),(5,4),G,3).txt(.95,1.6,'9',c=B,fs=20).txt(4.4,1.1,'4',c=G,fs=20).txt(1.9,4.2,'$6-2x$',c=B,fs=16).txt(3.75,3.4,'$2x-6$',c=G,fs=16)],w=6,h=3.6)
