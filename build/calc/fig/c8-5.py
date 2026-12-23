from math import *
r=sqrt; l=lambda x:6-x
a=P((0,6.9),(0,3.6),'upright: two integrals',step=1,ystep=1).area(r,0,4,G).area(l,4,6,O).f(r,G,0,6.4,lw=3).f(l,B,2.5,6,lw=3).dash((4,0),(4,2),K).pt(4,2,None)
for x in(1,2,3): a.rect(x-.09,0,.18,r(x),'#fff',G,1.8)
for x in(4.6,5.3): a.rect(x-.09,0,.18,l(x),'#fff',O,1.8)
b=P((0,6.9),(0,3.6),'lying: one integral',step=1,ystep=1).area(r,0,4,B).area(l,4,6,B).f(r,G,0,6.4,lw=3).f(l,B,2.5,6,lw=3).pt(4,2,None)
for y in(.35,.8,1.25,1.7): b.rect(y*y,y-.07,6-y-y*y,.14,'#fff',V,1.8)
fig(1,'idea','Left: the top changes at 4. Right: from the root to the line at every height.',[a,b],w=9,h=3)
b=P((-.7,6.9),(0,2.9),None,step=1,ystep=1).area(r,0,4,B).area(l,4,6,B).f(r,G,0,6.4,lw=3).f(l,B,3.4,6,lw=3).rect(1,.92,4,.16,'#fbe3cd',O,2.4).arr((.9,2.25),(1.0,1.14),G,2.2).txt(.95,2.5,r'left: $y^2$',c=G,fs=15).arr((5.75,1.75),(5.05,1.12),B,2.2).txt(5.95,2.0,r'right: $6-y$',c=B,fs=15).txt(3,.55,r'thickness $dy$, height $y$',c=O,fs=15)
fig(2,'map','Length: right minus left, $(6-y)-y^2$.',[b],w=6.8,h=3.3)
X=lambda y:6*y-y*y
pts=[(0,1)]+[(X(1+3*i/40),1+3*i/40) for i in range(41)]+[(0,4)]
p=P((0,10.4),(0,6.6),None,step=2,ystep=1).poly(pts,'#cfe2f5',None,0,al=.8).par(X,lambda y:y,0,6,B,lw=3.2).dash((0,1),(5,1),K).dash((0,4),(8,4),K).rect(0,2.4,X(2.5),.2,'#fbe3cd',O,2.2).txt(8.3,5.2,r'$x=6y-y^2$',c=B,fs=16).txt(3.6,3.2,'24',c=B,fs=20)
fig(3,'yaxis','From the y-axis to the curve, at every height from 1 to 4.',[p],w=6.6,h=3.9)
L_=lambda y:y*y-3; R_=lambda y:2*y
pts=[(L_(-1+4*i/40),-1+4*i/40) for i in range(41)]+[(6,3)]
p=P((-4,7.4),(-2.3,3.8),None,step=2,ystep=1).poly(pts,'#cfe2f5',None,0,al=.8).par(L_,lambda y:y,-2,3.25,G,lw=3.2).par(R_,lambda y:y,-1.7,3.5,B,lw=3).pt(-2,-1,None).pt(6,3,None).rect(-2,.92,4,.16,'#fbe3cd',O,2.4).txt(-2.6,2.35,r'$x=y^2-3$',c=G,fs=15).txt(4.6,1.4,r'$x=2y$',c=B,fs=15)
fig(4,'two','The line is on the right. Area $\\frac{32}{3}$.',[p],w=6.6,h=3.9)
