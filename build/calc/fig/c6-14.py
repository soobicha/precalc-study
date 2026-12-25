from math import *
q=P((0,12),(0,7.4),axes=False)
for i,(a,b,c,fc) in enumerate((('top at least as high as the bottom','divide',B,'#cfe2f5'),('top is the derivative of the bottom','$u$ = bottom:  $\\ln|u|$',G,'#dcefdc'),('a number over a quadratic','complete the square:  $\\arctan$',O,'#fbe3cd'),(r'a number over  $\sqrt{\ldots-x^2}$','complete the square:  $\\arcsin$',V,'#e6d8f0'))):
    y=5.9-1.75*i; q.rect(.2,y,5.2,1.25,'white',c,1.8).txt(2.8,y+.62,a,fs=14).arr((5.5,y+.62),(6.5,y+.62),c,2.4).rect(6.6,y,5.2,1.25,fc,c,1.8).txt(9.2,y+.62,b,c=c,fs=14.5)
fig(1,'choose','Look at the fraction first, then choose.',[q],w=8.4,h=4)
f=lambda x:(4*x+11)/(x+2)
fig(2,'parts','The curve is the line 4 plus a small rest.',[P((0,7.4),(0,6.4),None,step=1,ystep=1).rect(0,0,6,4,'#cfe2f5',B,0).area(f,0,6,O,g=lambda x:4).f(f,B,0,7,lw=3).seg((0,4),(7,4),K,1.8).txt(3,2,'4',c=B,fs=22).txt(3.1,5.35,r'$\frac{3}{x+2}$',c=O,fs=20).arr((2.5,5.15),(1.5,4.5),O,1.8)],w=6.6,h=3.9)
a=lambda u:1/(1+u*u); b=lambda u:1/(9+u*u)
fig(3,'wide','One ninth of the height, three times the width: one third of the area.',[P((-6.5,6.7),(0,1.2),r'$\frac{1}{1+u^2}$',step=2,yt=[(1,'1')],xl='u').area(a,-6.2,6.2,B).f(a,B,-6.2,6.2,lw=3).txt(3.9,.55,r'whole area $\pi$',c=B,fs=14,ha='center'),P((-6.5,6.7),(0,1.2),r'$\frac{1}{9+u^2}$',step=2,yt=[(1/9,r'$\frac{1}{9}$'),(1,'1')],xl='u').area(b,-6.2,6.2,O).f(b,O,-6.2,6.2,lw=3).txt(2.9,.55,r'whole area $\frac{\pi}{3}$',c=O,fs=14)],w=8.8,h=3.1)
r=lambda x:1/sqrt(16-(x-3)**2) if abs(x-3)<3.99 else 9
fig(4,'root','Below the root there must be a positive number: only between $-1$ and 7.',[P((-2.2,8.4),(0,1.15),None,xt=[(-1,'$-1$'),(3,'3'),(7,'7')],yt=[(.25,r'$\frac{1}{4}$'),(1,'1')]).f(r,V,-.9,6.9,lw=3).dash((-1,0),(-1,1.1),R).dash((7,0),(7,1.1),R).txt(3,.6,r'$\frac{1}{\sqrt{16-(x-3)^2}}$',c=V,fs=19)],w=6.6,h=3.4)
g=lambda c: (lambda x:x*x+10*x+c)
fig(0,'three','Behind the square: 9, 0 or $-9$.',[P((-10.2,1.6),(-11,25),None,xt=[(-8,'$-8$'),(-5,'$-5$'),(-2,'$-2$')],yt=[(-9,'$-9$'),(9,'9'),(20,'20')]).f(g(34),G,-8.9,-1.1,lw=3).f(g(25),O,-9.8,-.2,lw=3).f(g(16),R,-10.1,.45,lw=3).pt(-5,9,None,c=G,ms=7).pt(-5,0,None,c=O,ms=7).pt(-5,-9,None,c=R,ms=7).pt(-8,0,None,c=R,ms=6).pt(-2,0,None,c=R,ms=6).txt(-5,12.8,'$(x+5)^2+9$',c=G,fs=15).txt(-5,3.4,'$(x+5)^2$',c=O,fs=15).txt(-5,-5.2,'$(x+5)^2-9$',c=R,fs=15)],w=6.6,h=4.6)
v=lambda x:12*x/(x+3)
fig(0,'sat','Saturation: the curve approaches 12 and never reaches it.',[P((0,13.2),(0,13.9),None,step=3,ystep=3,yl='V').f(v,B,0,12.6,lw=3).dash((0,12),(12.8,12),R).txt(2,12.8,'maximum 12',c=R,fs=14).dash((3,0),(3,6),G).dash((0,6),(3,6),G).pt(3,6,None,c=G,ms=8).txt(5.4,5.1,'half at $x=3$',c=G,fs=14)],w=6.8,h=3.6)
