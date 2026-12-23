from math import *
two=lambda x:2
a=P((0,4.9),(-.3,4.5),'the region',step=1,ystep=1).area(two,0,4,B,g=sqrt).f(sqrt,B,0,4.5,lw=3).seg((0,2),(4.7,2),R,2.6).rect(.92,1,.16,1,'#fbe3cd',O,2.2).txt(1.38,1.62,'$r$',c=O,fs=20).txt(3.9,2.35,'axis $y=2$',c=R,fs=15).txt(3.4,1.35,r'$y=\sqrt{x}$',c=B,fs=16)
b=P((-.55,4.9),(-.3,4.5),'turned around $y=2$',step=1,ystep=1).sol(lambda x:2-sqrt(x),0,4,axis=2,n=7).seg((-.5,2),(4.7,2),R,2,(0,(6,4))).disc(1,1,axis=2)
fig(1,'idea','The strip hangs on the line $y=2$. Its length is the radius $2-\\sqrt{x}$.',[a,b],w=8.8,h=3.8)
f=lambda x:1.6+.35*sin(1.5*x)
a=P((0,4.6),(0,4.4),'axis above',axes=False).f(f,B,.2,4.3,lw=3.2).seg((.1,3.6),(4.4,3.6),R,2.8).arr((2,3.6),(2,f(2)),O,3).txt(2.15,2.7,'$r=k-f(x)$',c=O,fs=17,ha='left').txt(.75,3.95,'$y=k$',c=R,fs=16).txt(.8,1.4,'$f(x)$',c=B,fs=16)
b=P((0,4.6),(0,4.4),'axis below',axes=False).f(lambda x:f(x)+1.5,B,.2,4.3,lw=3.2).seg((.1,.7),(4.4,.7),R,2.8).arr((2,.7),(2,f(2)+1.5),O,3).txt(2.15,1.7,'$r=f(x)-k$',c=O,fs=17,ha='left').txt(.75,.35,'$y=k$',c=R,fs=16).txt(.8,3.95,'$f(x)$',c=B,fs=16)
fig(2,'sides','The arrow starts at the axis. Larger value minus smaller value.',[a,b],w=8,h=3.4)
a=P((-3.6,5.7),(0,2.9),'the region',step=1,ystep=1).poly([(1+(2*i/60)**2,2*i/60) for i in range(61)]+[(1,2)],'#cfe2f5',None,0,al=.8).par(lambda y:y*y+1,lambda y:y,0,2.1,B,lw=3).seg((1,0),(1,2.6),R,2.6).rect(1,1.35,1.42**2,.14,'#fbe3cd',O,2.2).txt(1.9,1.75,'$r=y^2$',c=O,fs=15).txt(4.4,1.15,r'$x=y^2+1$',c=B,fs=15).txt(2.7,2.5,'axis $x=1$',c=R,fs=15)
b=P((-3.6,5.7),(0,2.9),'turned around $x=1$',step=1,ystep=1).sol(lambda y:y*y,0,2,axis=1,k=.07,horiz=False,n=5).seg((1,0),(1,2.6),R,2,(0,(6,4))).disc(1.42,1.42**2,axis=1,d=.12,k=.07,horiz=False)
fig(3,'vertical','A vertical axis: the strip lies, the thickness is $dy$.',[a,b],w=9.4,h=3.5)
