f=lambda t:2*t+4 if t<0 else 4 if t<2 else 8-2*t
g=lambda x:(x+2)**2 if x<0 else 4+4*x if x<2 else 16-(4-x)**2
a=P((-2.6,5.8),(-2.6,5),'$f$',step=1,ystep=2).area(f,-2,4,B).area(f,4,5,R).seg((-2,0),(0,4),B,3).seg((0,4),(2,4),B,3).seg((2,4),(5,-2),B,3).txt(-.55,1,'4',c=B,fs=16).txt(1,1.6,'8',c=B,fs=16).txt(2.6,1,'4',c=B,fs=16).txt(5.2,-1,'$-1$',c=R,fs=15)
b=P((-2.6,5.8),(-2,18.5),'$g(x)=\\int_{-2}^{x}f(t)\\,dt$',step=1,ystep=4).f(g,G,-2,5,lw=3)
for x_,y_,dx,dy in((-2,0,4,9),(0,4,8,-6),(2,12,8,-8),(4,16,0,9),(5,15,8,-6)): b.pt(x_,y_,str(y_),c=G,dx=dx,dy=dy,fs=13)
fig(1,'pair','Heights above, collected areas below.',[a,b],cols=1,w=7,h=6.4)
q=lambda x:1+.35*x+.35*sin(1.3*x)
fig(3,'strip','The new area is almost a rectangle: $f(x)\\cdot h$.',[P((0,6),(0,3.7),xt=[(1,'$a$'),(3.6,'$x$'),(4.15,'$x+h$')],yt=[]).area(q,1,3.6,B).area(q,3.6,4.15,O,al=.5).f(q,B,.3,5.6,lw=3).txt(2.3,.7,'$g(x)$',c=B,fs=18).arr((5.1,1.1),(4,1.1),O,1.8).txt(5.15,1.1,'strip',c=O,ha='left',fs=14).dash((0,q(3.6)),(3.6,q(3.6)),D).txt(-.12,q(3.6),'$f(x)$',ha='right',fs=14)],w=6.6,h=3.6)
import math
ph=lambda x:exp(-x*x/2)/sqrt(2*pi); Ph=lambda x:.5*(1+math.erf(x/sqrt(2)))
fig(5,'bell','The bell curve $\\varphi$ and its area function $\\Phi$.',[P((-3.4,3.6),(0,.48),'$\\varphi$',step=1,yt=[.1,.2,.3,.4]).area(ph,-3.3,1,B).f(ph,B,-3.3,3.3,lw=2.8).txt(.5,.06,'0.84',c=B,fs=15).pt(1,ph(1),'0.24',c=R),P((-3.4,3.6),(0,1.2),'$\\Phi$',step=1,yt=[.5,1]).f(Ph,G,-3.3,3.3,lw=2.8).tan(Ph,1,R,1,2).pt(1,Ph(1),None,c=R).txt(1.15,.7,'height 0.84\nslope 0.24',c=R,ha='left')],w=9,h=3.3)
q=P((0,4.4),(-2.6,7),title='$f(t)=6-2t$',xl='t',step=1,ystep=2).area(lambda x:6-2*x,0,1,B).f(lambda x:6-2*x,B,0,4.2,2.8).pt(1,4,'height 4',O,44,10)
r=P((0,4.6),(0,10.5),title='$g(x)=6x-x^2$',step=1,ystep=2).f(lambda x:6*x-x*x,B,0,4.5,2.8).seg((.1,1.4),(2.2,9.8),O,2.2).pt(1,5,'slope 4',O,40,-10)
fig(2,'both','The height of $f$ at 1 is the slope of $g$ at 1.',[q,r],w=8.8,h=3.6)
q=P((-.2,3.4),(-6.6,12),step=1,ystep=3)
for c_,cl,a_ in((0,B,0),(2,G,1),(6,O,2)): q.f(lambda x,c_=c_:x*x+x-c_,cl,0,3.05,2.6).pt(a_,0,None,cl).txt({0:2.05,1:2.78,2:3.06}[a_],{0:7.9,1:6.6,2:3.0}[a_],'from %d'%a_,c=cl,fs=13,bg=False)
fig(4,'lower','Another lower bound moves the curve up or down. The slope stays.',[q],w=6.4,h=3.8)
