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
_c=lambda x:x**3-2*x*x-5*x+6
fig(0,'cubic','Zeros at −2, 1 and 3. Areas $\\frac{63}{4}$ above and $\\frac{16}{3}$ below.',[P((-2.9,4),(-6,10),None,step=1,ystep=2).area(_c,-2,1,B).area(_c,1,3,R).f(_c,K,-2.35,3.55,lw=3).pt(-2,0,None).pt(1,0,None).pt(3,0,None).txt(-.65,3.2,r'$\frac{63}{4}$',c=B,fs=22).txt(2.12,-2.75,r'$\frac{16}{3}$',c=R,fs=19)],w=6.4,h=3.9)
_a=P((-1.45,1.5),(-.35,1.7),'touch',step=1,ystep=1).area(lambda x:x*x,-1,1,B,g=lambda x:x**4).f(lambda x:x*x,B,-1.28,1.28,lw=3).f(lambda x:x**4,G,-1.13,1.13,lw=3).pt(0,0,None,c=O,ms=9).txt(-.55,-.24,'$x^2$ on top',c=B,fs=13).txt(.55,-.24,'$x^2$ on top',c=B,fs=13)
_b=P((-1.45,1.5),(-1.4,1.7),'cross',step=1,ystep=1).area(lambda x:x**3,-1,0,B,g=lambda x:x).area(lambda x:x,0,1,G,g=lambda x:x**3).f(lambda x:x**3,B,-1.12,1.17,lw=3).f(lambda x:x,G,-1.3,1.4,lw=3).pt(0,0,None,c=O,ms=9).txt(-.85,.4,'$x^3$ on top',c=B,fs=13).txt(1.0,-.55,'$x$ on top',c=G,fs=13)
fig(0,'touch','Left the same curve stays on top. Right the top changes at 0.',[_a,_b],w=9,h=3.6)
_f=lambda x:x**3-x; _g=lambda x:3*x
fig(0,'ends','Three pieces: $1.75+4+6.25=12$.',[P((-1.6,3.7),(-6,25),None,step=1,ystep=5).area(_f,-1,0,B,g=_g).area(_g,0,2,G,g=_f).area(_f,2,3,O,g=_g).f(_f,B,-1.4,3.05,lw=3).f(_g,G,-1.5,3.4,lw=3).pt(0,0,None).pt(2,6,None).dash((-1,0),(-1,-3),K).dash((3,0),(3,24),K).txt(-.75,3,'1.75',c=B,fs=15).txt(1.2,1.65,'4',c=G,fs=17).txt(3.35,15.5,'6.25',c=O,fs=15).txt(2.2,17.5,'$x^3-x$',c=B,fs=15).txt(3.45,7.6,'$3x$',c=G,fs=15)],w=6.6,h=4.2)
_h=P((-2.6,3.3),(0,11),'usual window',step=1,ystep=2).f(lambda x:exp(x),B,-2.5,2.38,lw=3).f(lambda x:x**4,G,-1.8,1.8,lw=3).pt(-.8156,exp(-.8156),None).pt(1.4296,exp(1.4296),None).txt(2.75,7.6,'$e^x$',c=B,fs=16).txt(1.25,9.6,'$x^4$',c=G,fs=16)
_i=P((0,10.4),(0,9900),'wide window',step=2,ystep=3000).f(lambda x:exp(x),B,0,9.1,lw=3).f(lambda x:x**4,G,0,9.6,lw=3).pt(8.6132,5503.6,None,c=O,ms=9).txt(7.0,6600,'$x\\approx8.613$',c=O,fs=15)
fig(0,'window','Two crossings on the left. The third one is far away.',[_h,_i],w=9,h=3.7)
