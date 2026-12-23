from math import *
q=P((0,12),(0,6),axes=False).txt(1.3,4.7,r'$\int$',fs=34).rect(2.1,4.05,2.7,1.3,'#fbe3cd',O,1.8).txt(3.45,4.7,'$3x^2\\,dx$',c=O,fs=20).txt(5.2,4.7,'$($',fs=24).rect(5.5,4.05,2.5,1.3,'#cfe2f5',B,1.8).txt(6.75,4.7,'$x^3+4$',c=B,fs=20).txt(8.5,4.8,'$)^5$',fs=24)
q.arr((3.45,3.9),(5.3,2),O,2.4).arr((6.75,3.9),(3.6,2),B,2.4).txt(2,3,'derivative of\nthe inside',c=O,fs=13).txt(7.6,3,'the inside',c=B,fs=13).txt(2.2,1.2,r'$\int$',fs=34).txt(3.6,1.2,'$u^5$',c=B,fs=24).txt(5.3,1.2,'$du$',c=O,fs=22).txt(6.3,1.2,'$=$',fs=20).txt(8,1.2,r'$\frac{u^6}{6}+C$',c=G,fs=24)
fig(1,'trace','The inside becomes $u$. Its derivative with $dx$ becomes $du$.',[q],w=7.6,h=3.8)
g=lambda u:.55+.25*sin(1.2*u)
C5=['#cfe2f5','#dcefdc','#fbe3cd','#e6d8f0','#f9dcd8']; E5=[B,G,O,V,R]
a=P((0,2.6),(0,2.9),r'over $x$: $\;f(x^2)\cdot2x$',step=1,ystep=1); b=P((0,4.7),(0,1.35),r'over $u=x^2$: $\;f(u)$',step=1,ystep=.5,xl='u')
for i in range(5):
    x0,x1=1+.2*i,1.2+.2*i; m=(x0+x1)/2
    a.rect(x0,0,.2,2*m*g(m*m),C5[i],E5[i],1.3); b.rect(x0*x0,0,x1*x1-x0*x0,g(m*m),C5[i],E5[i],1.3)
a.f(lambda x:2*x*g(x*x),K,.6,2.3,lw=2.6); b.f(g,K,.3,4.5,lw=2.6)
fig(2,'stretch','Five strips. On the right they are wider and lower, but equally large.',[a,b],w=9,h=3.6,wr=[1,1.35])
h=pi/2
fig(3,'squeeze','One third of the width: one third of the area.',[P((-2,2.2),(-.35,1.35),'$\\cos x$',xt=[(-h,r'$-\frac{\pi}{2}$'),(h,r'$\frac{\pi}{2}$')],yt=[(1,'1')]).area(cos,-h,h,B).f(cos,B,-h,h,lw=3).txt(.35,.4,'2',c=B,fs=22),P((-2,2.2),(-.35,1.35),'$\\cos(3x)$',xt=[(-h/3,r'$-\frac{\pi}{6}$'),(h/3,r'$\frac{\pi}{6}$')],yt=[(1,'1')]).area(lambda x:cos(3*x),-h/3,h/3,G).f(lambda x:cos(3*x),G,-h/3,h/3,lw=3).txt(1.05,.5,r'$\frac{2}{3}$',c=G,fs=22)],w=8,h=3.1)
q=P((-.8,6.2),(-.6,3.4),axes=False).seg((-.4,2.6),(6,2.6),B,2).seg((-.4,.4),(6,.4),G,2).txt(-.65,2.6,'$x$',c=B,fs=18).txt(-.65,.4,'$u$',c=G,fs=18)
for a_ in range(0,6): q.seg((a_,2.5),(a_,2.7),B,2).seg((a_,.3),(a_,.5),G,2).txt(a_,3.05,str(a_),c=B,fs=15).txt(a_,-.05,str(a_),c=G,fs=15)
q.seg((0,2.6),(2,2.6),B,6).seg((1,.4),(5,.4),G,6).arr((0,2.4),(1,.6),O,2.4).arr((2,2.4),(5,.6),O,2.4).txt(4.7,1.7,'$u=x^2+1$',c=O,fs=17)
fig(4,'bounds','The bounds are translated with the same formula.',[q],w=7,h=3)
