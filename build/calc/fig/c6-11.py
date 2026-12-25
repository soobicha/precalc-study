from math import *
q=P((0,12),(0,7.4),axes=False)
R1=[(r'$\frac{x^4}{4}$','$x^3$'),(r'$\ln|x|$',r'$\frac{1}{x}$'),('$e^x$','$e^x$'),(r'$\sin x$',r'$\cos x$'),(r'$-\cos x$',r'$\sin x$')]
q.rect(2.2,6.2,2.8,1,'#dcefdc',G,1.6).txt(3.6,6.7,'$F$',c=G,fs=18).rect(7,6.2,2.8,1,'#cfe2f5',B,1.6).txt(8.4,6.7,'$f$',c=B,fs=18)
for i,(a,b) in enumerate(R1): y=5.45-1.12*i; q.rect(2.2,y-.45,2.8,1.05,'white',G,1).txt(3.6,y+.05,a,fs=17).rect(7,y-.45,2.8,1.05,'white',B,1).txt(8.4,y+.05,b,fs=17)
q.arr((5.2,4.3),(6.8,4.3),R,2.6).txt(6,4.75,'differentiate',c=R,fs=12.5).arr((6.8,2.4),(5.2,2.4),O,2.6).txt(6,2.85,'integrate',c=O,fs=12.5)
fig(1,'table','One table, two directions.',[q],w=7,h=4.4)
ln=lambda x:log(abs(x)) if x else -9
a=P((-4.6,4.6),(-2.6,2),r'$\ln|x|$',step=2,ystep=1).f(ln,B,-4.4,-.06,lw=3).f(ln,B,.06,4.4,lw=3).tan(ln,-2,R,half=1.1,lw=2.6).tan(ln,2,G,half=1.1,lw=2.6).pt(-2,log(2),None,c=R,ms=7).pt(2,log(2),None,c=G,ms=7).txt(-2.3,1.55,r'slope $-\frac{1}{2}$',c=R,fs=15).txt(2.4,1.65,r'slope $\frac{1}{2}$',c=G,fs=15)
b=P((-4.6,4.6),(-2.6,2.6),r'$\frac{1}{x}$',step=2,ystep=1).f(lambda x:1/x if x else 9,V,-4.4,-.2,lw=3).f(lambda x:1/x if x else 9,V,.2,4.4,lw=3).pt(-2,-.5,r'$-\frac{1}{2}$',c=R,dx=-4,dy=-22,ms=7).pt(2,.5,r'$\frac{1}{2}$',c=G,dx=4,dy=18,ms=7)
fig(2,'ln','The slope of $\\ln|x|$ is $\\frac{1}{x}$ on both sides.',[a,b],w=8.6,h=3.7)
q=P((-5.6,5.6),(-3.4,3.4),axes=False)
for x,y,t,c in ((0,2.5,r'$\sin x$',B),(3.6,0,r'$\cos x$',G),(0,-2.5,r'$-\sin x$',O),(-3.6,0,r'$-\cos x$',V)): q.rect(x-1.1,y-.5,2.2,1,'white',c,1.8).txt(x,y,t,c=c,fs=17)
for p1,p2 in (((1.3,2.3),(3.2,.7)),((3.2,-.7),(1.3,-2.3)),((-1.3,-2.3),(-3.2,-.7)),((-3.2,.7),(-1.3,2.3))): q.arr(p1,p2,R,2.4)
q.txt(0,.35,'with the arrows: differentiate',c=R,fs=13).txt(0,-.35,'against them: integrate',c=O,fs=13)
fig(3,'circle','Against the arrows: from $\\sin x$ you come to $-\\cos x$.',[q],w=7,h=4)
fig(4,'pairs','The two on the right need a minus.',[table([['$f$','$\\int f\\,dx$','$f$','$\\int f\\,dx$'],['$\\sec^2x$','$\\tan x+C$','$\\csc^2x$','$-\\cot x+C$'],['$\\sec x\\tan x$','$\\sec x+C$','$\\csc x\\cot x$','$-\\csc x+C$']],hl={(1,1):G,(2,1):G,(1,3):R,(2,3):R},fs=16)],w=7.6,h=2.3)
_h=lambda x:1/x
fig(0,'ratio','Twice as wide, half as high: the same area 0.693.',[P((0,5.7),(0,1.65),r'$\frac{1}{x}$',step=1,yt=[(.25,'0.25'),(.5,'0.5'),(1,'1')]).area(_h,1,2,B).area(_h,2,4,G).f(_h,K,.62,5.3,lw=3).txt(1.45,.33,'0.693',c=B,fs=15).txt(2.85,.16,'0.693',c=G,fs=15)],w=6.8,h=3.5)
fig(0,'arch','One arch has the area 2. The next one counts $-2$.',[P((0,7.1),(-1.4,1.5),None,xt=[(pi/2,r'$\frac{\pi}{2}$'),(pi,r'$\pi$'),(3*pi/2,r'$\frac{3\pi}{2}$'),(2*pi,r'$2\pi$')],yt=[(-1,'−1'),(1,'1')]).area(sin,0,pi,B).area(sin,pi,2*pi,R).f(sin,B,0,2*pi,lw=3).txt(pi/2,.42,'2',c=B,fs=20).txt(3*pi/2,-.45,'$-2$',c=R,fs=20)],w=7,h=3.3)
fig(0,'bell','No circle in sight, but the area is $\\frac{\\pi}{4}$.',[P((-3.4,3.5),(0,1.25),r'$\frac{1}{1+x^2}$',step=1,yt=[(1,'1')]).area(lambda x:1/(1+x*x),0,1,G).f(lambda x:1/(1+x*x),B,-3.1,3.1,lw=3).txt(.47,.33,r'$\frac{\pi}{4}$',c=G,fs=20)],w=6.8,h=3)
