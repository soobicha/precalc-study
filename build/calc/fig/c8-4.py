from math import *
f=lambda x:4*x-x*x; g=lambda x:x
p=P((0,4.4),(0,4.8),None,step=1,ystep=1).area(f,0,3,B,g=g).rect(1.42,1.5,.16,f(1.5)-1.5,'#fbe3cd',O,2.2).f(f,B,0,4,lw=3.2).f(g,G,0,3.7,lw=3).pt(0,0,None,c=K).pt(3,3,None,c=K).txt(2.9,4.1,r'$y=4x-x^2$',c=B,fs=16).txt(4.05,3.45,r'$y=x$',c=G,fs=16).arr((.62,3.7),(1.4,3.0),O,2).txt(.62,4.05,'top − bottom',c=O,fs=15).txt(1.52,.55,r'width $dx$',c=O,fs=15)
fig(1,'idea','One strip: height top minus bottom, width $dx$.',[p],w=6.4,h=4.2)
h=lambda x:x*x-4*x
p=P((0,6.6),(-7.4,13),None,step=1,ystep=4).area(h,0,4,R).area(h,4,6,G).f(h,B,0,6,lw=3.2).txt(2,-6,r'$-\frac{32}{3}$',c=R,fs=22).txt(5.72,1.6,r'$+\frac{32}{3}$',c=G,fs=16,ha='right').txt(4.2,8,r'$y=x^2-4x$',c=B,fs=16)
fig(2,'below','The integral from 0 to 6 is 0. The area is $\\frac{64}{3}$.',[p],w=6.2,h=3.7)
Q=[]
for s,t in((0,'above'),(-2,'across'),(-5,'below')):
    F=lambda x,s=s:4*x-x*x+s; Gg=lambda x,s=s:x+s
    Q.append(P((0,3.9),(-5.4,4.6),t,step=1,ystep=2).area(F,0,3,B,g=Gg).rect(.92,1+s,.16,2,'#fbe3cd',O,2.2).f(F,B,0,3.6,lw=2.8).f(Gg,G,0,3.5,lw=2.6).txt(1.25,2+s-.12,'2',c=O,fs=17,ha='left'))
fig(3,'shift','$3-1=2$, $\\;1-(-1)=2$, $\\;-2-(-4)=2$. The strip keeps its height.',Q,w=9.6,h=3.7)
p=P((-.2,5),(-1.4,1.5),None,step=9,ystep=1,xt=[(pi/4,r'$\frac{\pi}{4}$'),(pi,r'$\pi$'),(5*pi/4,r'$\frac{5\pi}{4}$')]).area(sin,pi/4,5*pi/4,B,g=cos).f(sin,B,0,4.8,lw=3).f(cos,G,0,4.8,lw=3).pt(pi/4,sin(pi/4),None).pt(5*pi/4,sin(5*pi/4),None).txt(2.1,1.18,r'$\sin x$ (top)',c=B,fs=15).txt(1.35,-.85,r'$\cos x$ (bottom)',c=G,fs=15)
fig(4,'trig',r'Area $2\sqrt{2}\approx2.83$.',[p],w=6.4,h=3.2)
r=sqrt; l=lambda x:6-x
a=P((0,6.8),(0,6.8),'up to the y-axis',step=1,ystep=2).area(l,0,4,B,g=r).f(r,G,0,6.5,lw=3).f(l,B,0,6,lw=3).pt(4,2,None).txt(1.35,3,r'$\frac{32}{3}$',c=B,fs=22)
b=P((0,6.8),(0,6.8),'down to the x-axis',step=1,ystep=2).area(r,0,4,G).area(l,4,6,O).f(r,G,0,6.5,lw=3).f(l,B,0,6,lw=3).dash((4,0),(4,2),K).pt(4,2,None).txt(2.6,.72,r'$\frac{16}{3}$',c=G,fs=18).txt(4.55,.6,'2',c=O,fs=17).txt(2.6,4.5,r'$6-x$',c=B,fs=15).txt(6.0,3.0,r'$\sqrt{x}$',c=G,fs=15)
fig(5,'corner','The same two curves, two different regions.',[a,b],w=8.6,h=4)
_F=lambda x:3+.9*sin(.9*x); _G=lambda x:1+.25*x
_p=[]
for _t,_k in (('under the top curve',0),('under the bottom curve',1),('what is left',2)):
    _q=P((0,5),(0,4.8),_t,step=9,ystep=9,xt=[(.8,'a'),(4,'b')])
    if _k==0: _q.area(_F,.8,4,B)
    elif _k==1: _q.area(_G,.8,4,R)
    else: _q.area(_F,.8,4,G,g=_G)
    _q.f(_F,B,.3,4.6,lw=3).f(_G,G,.3,4.6,lw=3).txt(4.75,3.0,'$f$',c=B,fs=16).txt(4.8,2.25,'$g$',c=G,fs=16)
    _p.append(_q)
fig(0,'subtract','The area under $f$ minus the area under $g$ is the area between them.',_p,w=9.6,h=3.1)
_f4=lambda x:2-x**4; _g4=lambda x:x*x
fig(0,'fourth','Even powers only: the right half counts twice.',[P((-1.7,1.9),(-.4,2.6),None,step=1,ystep=1).area(_f4,-1,0,B,g=_g4).area(_f4,0,1,G,g=_g4).f(_f4,B,-1.22,1.22,lw=3).f(_g4,G,-1.5,1.5,lw=3).pt(-1,1,None).pt(1,1,None).txt(.42,1.05,r'$\frac{22}{15}$',c=G,fs=20).txt(1.5,.35,'$2-x^4$',c=B,fs=15).txt(1.62,1.75,'$x^2$',c=G,fs=15)],w=6,h=3.8)
fig(0,'wall','The wall $x=3$ closes the region on the right.',[P((0,4.2),(0,7.6),None,step=1,ystep=2).area(lambda x:6,1,3,B,g=lambda x:6/x).f(lambda x:6/x,G,.83,4,lw=3).seg((0,6),(3.9,6),B,3).seg((3,0),(3,7),O,2.6).pt(1,6,None).txt(2.2,4.6,r'$12-6\ln3$',c=B,fs=17).txt(3.35,6.5,'$x=3$',c=O,fs=15).txt(3.75,2.25,r'$\frac{6}{x}$',c=G,fs=20)],w=6,h=3.8)
fig(0,'corners','At $x=1$ the top changes. So there are two integrals.',[P((0,2.7),(0,2.6),None,step=1,ystep=1).area(lambda x:2*x,0,1,B,g=lambda x:x/2).area(lambda x:3-x,1,2,O,g=lambda x:x/2).f(lambda x:2*x,B,0,1.2,lw=3).f(lambda x:3-x,O,.7,2.5,lw=3).f(lambda x:x/2,G,0,2.5,lw=3).dash((1,.5),(1,2),K).pt(0,0,None).pt(1,2,None).pt(2,1,None).txt(.7,.82,r'$\frac{3}{4}$',c=B,fs=20).txt(1.33,1.12,r'$\frac{3}{4}$',c=O,fs=20).txt(.38,1.5,'$2x$',c=B,fs=16).txt(1.85,1.55,'$3-x$',c=O,fs=16).txt(2.3,.85,r'$\frac{x}{2}$',c=G,fs=19)],w=6,h=4)
