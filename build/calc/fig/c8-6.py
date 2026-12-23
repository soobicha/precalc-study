from math import *
f=lambda x:x**3-3*x; g=lambda x:x; z=lambda x:0
p=P((-2.7,2.7),(-3.4,3.6),None,step=1,ystep=1).area(f,-2,0,B,g=g).area(g,0,2,G,g=f).f(f,B,-2.12,2.12,lw=3.2).f(g,G,-2.6,2.6,lw=3).pt(-2,-2,None).pt(0,0,None).pt(2,2,None).txt(-1.95,2.6,r'$x^3-3x$',c=B,fs=16).txt(2.35,1.45,r'$x$',c=G,fs=18).txt(-.85,.62,'4',c=B,fs=19,bg='none').txt(1.0,-1.1,'4',c=G,fs=19)
fig(1,'idea','Two pieces. At 0 the top and the bottom change places.',[p],w=6.4,h=4.2)
f2=lambda x:x**3; g2=lambda x:x*x+2*x
a=P((-1.5,2.4),(-2,8.6),'the whole picture',step=1,ystep=2).area(f2,-1,0,R,g=g2).area(g2,0,2,G,g=f2).f(f2,B,-1.2,2.04,lw=3).f(g2,G,-1.5,2.03,lw=3).pt(-1,-1,None).pt(0,0,None).pt(2,8,None).txt(.55,4.0,r'$x^2+2x$',c=G,fs=14).txt(2.0,3.0,r'$x^3$',c=B,fs=15)
b=P((-1.25,.3),(-1.25,.3),'the small piece, larger',step=1,ystep=1).area(f2,-1,0,R,g=g2).f(f2,B,-1.07,.3,lw=3).f(g2,G,-1.2,.13,lw=3).pt(-1,-1,None).pt(0,0,None).txt(-.55,-1.05,r'$\frac{5}{12}$',c=R,fs=20).arr((-.55,-.88),(-.55,-.5),R,2)
fig(2,'second','A small piece $\\frac{5}{12}$ and a large one $\\frac{8}{3}$.',[a,b],w=8.6,h=3.9)
d=lambda x:x**3-4*x
a=P((-2.6,2.6),(-3.7,3.7),'$f-g$',step=1,ystep=1).area(d,-2,0,B).area(d,0,2,R).f(d,K,-2.1,2.1,lw=3).txt(-1.1,1.2,'+4',c=B,fs=18).txt(1.1,-1.2,'−4',c=R,fs=18)
b=P((-2.6,2.6),(-3.7,3.7),'$|f-g|$',step=1,ystep=1).area(d,-2,0,B).area(lambda x:-d(x),0,2,B).f(lambda x:abs(d(x)),K,-2.1,2.1,lw=3,n=501).f(d,R,0,2,lw=1.5,ls='--').txt(-1.1,1.2,'+4',c=B,fs=18).txt(1.1,1.2,'+4',c=B,fs=18)
fig(3,'folded','0 on the left, 8 on the right.',[a,b],w=8.6,h=3.7)
f3=lambda x:x**3-4*x+1; g3=lambda x:2*cos(x); A_,B_,C_=-2.2359,-.2392,1.7886
p=P((-2.9,2.5),(-3.4,5),None,step=1,ystep=1).area(f3,A_,B_,B,g=g3).area(g3,B_,C_,G,g=f3).f(f3,B,-2.4,2.3,lw=3.2).f(g3,G,-2.8,2.4,lw=3).pt(A_,g3(A_),None).pt(B_,g3(B_),None).pt(C_,g3(C_),None).txt(-1.25,2.35,'4.534',c=B,fs=16).txt(.85,.35,'4.125',c=G,fs=16).txt(-2.66,-.75,'−2.236',fs=13).txt(.42,2.4,'−0.239',fs=13).txt(2.32,.42,'1.789',fs=13)
fig(4,'calc','$x^3-4x+1$ (blue) and $2\\cos x$ (green).',[p],w=6.6,h=4.3)
