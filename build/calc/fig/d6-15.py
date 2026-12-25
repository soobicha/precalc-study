import numpy as np
from math import factorial as F
S_=lambda m:(lambda x:sum((-1)**k*x**(2*k+1)/F(2*k+1) for k in range(m)))
p=P((-7.2,7.2),(-2.9,2.9),step=2,ystep=1).f(np.sin,K,-7.1,7.1,3.2).f(S_(1),O,-2.8,2.8,2).f(S_(2),G,-3.5,3.5,2).f(S_(3),V,-4.4,4.4,2).f(S_(5),B,-5.75,5.75,2.2).txt(2.1,2.65,'1',c=O,fs=16).txt(3.55,-2.2,'3',c=G,fs=16).txt(3.75,2.4,'5',c=V,fs=16).txt(5.95,2.2,'9',c=B,fs=16).txt(-6.7,.9,'$\\sin x$',fs=15)
fig(1,'sines','Degree 1, 3, 5 and 9. Black: $\\sin x$.',[p],w=9,h=4.4)
q=P((0,12),(-.2,4.6),axes=False).txt(6,3.9,'$\\frac{x^{3}}{1!}\\;-\\;\\frac{x^{5}}{3!}\\;+\\;\\frac{x^{7}}{5!}\\;-\\;\\dots$',fs=30)
for x,t,u,cl in((1.9,'factorials 1, 3, 5','sine',B),(6,'powers in steps of 2','plain $x$ inside',G),(10.1,'first power 3, not 1','$x^2$ in front',O)): q.rect(x-1.85,1.05,3.7,1.4,'white',cl,2).txt(x,2.05,t,fs=14).txt(x,1.45,u,c=cl,fs=16)
q.txt(6,.35,'$=x^2\\,\\sin x$',c=R,fs=22)
fig(5,'detect','Three clues, one function.',[q],w=9.6,h=3.9)
p=P((-3.4,3.4),(-2.1,2.1),axes=False)
for x_,y_,t,v,cl in((0,1.5,'$\\cos x$','at 0:  1',B),(2.3,0,'$-\\sin x$','at 0:  0',D),(0,-1.5,'$-\\cos x$','at 0:  -1',R),(-2.3,0,'$\\sin x$','at 0:  0',D)): p.rect(x_-.95,y_-.42,1.9,.84,'white',cl,2).txt(x_,y_+.14,t,fs=17,bg=False).txt(x_,y_-.23,v,c=cl,fs=12,bg=False)
p.arr((1.0,1.4),(2.2,.48),K,2).arr((2.2,-.48),(1.0,-1.4),K,2).arr((-1.0,-1.4),(-2.2,-.48),K,2).arr((-2.2,.48),(-1.0,1.4),K,2).txt(0,0,'derivative',fs=14)
fig(2,'cycle','Four derivatives, then the same again.',[p],w=6.2,h=3.9)
import math as _m
ps=[]
for X,ym,st in((1.,1.15,.2),(6.,75,20)):
    p=P((-.5,7.6),(0,ym),title='$x=%d$'%X,xl='term',yl='size',step=1,ystep=st)
    for k in range(7): p.rect(k+.7,0,.6,X**(2*k+1)/_m.factorial(2*k+1),B,B,1)
    ps.append(p)
fig(4,'order','The size of the terms of $\\sin x$: at 6 they first grow.',ps,w=9,h=3.3)
th=np.linspace(0,2*np.pi,200)
p=P((-1.9,2.1),(-1.45,1.45),xl='real',yl='imaginary',step=1,ystep=1,eq=True).op(lambda ax: ax.plot(np.cos(th),np.sin(th),color=B,lw=2.2)).seg((0,0),(.5,.866),K,2).dash((.5,0),(.5,.866),O).pt(1,0,'$e^{0}=1$',K,34,12).pt(.5,.866,'$e^{i\\pi/3}$',R,26,8).pt(0,1,'$e^{i\\pi/2}=i$',K,-44,9).pt(-1,0,'$e^{i\\pi}=-1$',K,-40,12).pt(0,-1,'$e^{3i\\pi/2}=-i$',K,54,-13).txt(.27,-.14,'$\\cos$',c=O,fs=13).txt(.66,.42,'$\\sin$',c=O,fs=13)
fig(7,'euler','$e^{ix}$ runs around the unit circle.',[p],w=6.2,h=4.6)
p=P((-1.8,8),(0,4.1),axes=False)
for j in range(8): p.txt(j+.5,3.6,'$x^%d$'%j if j else '1',fs=16,bg=False)
for i,(t_,sg_) in enumerate((('$e^x$','++++++++'),('$\\cos x$','+ - + - '),('$\\sin x$',' + - + -'))):
    p.txt(-.9,2.7-1.05*i,t_,fs=17,bg=False)
    for j,s_ in enumerate(sg_): p.rect(j+.06,2.22-1.05*i,.88,.93,'#d6efdc' if s_=='+' else '#f6d5d1' if s_=='-' else 'white','#cccccc',1).txt(j+.5,2.68-1.05*i,s_.replace('-','$-$'),c=G if s_=='+' else R,fs=20,bg=False)
fig(3,'three','Below each power stands its factorial. Cosine and sine share the terms of $e^x$.',[p],w=7.8,h=3.4)
a=lambda x:(np.exp(x)-1-x)/x**2
b=lambda x:(x-np.sin(x))/x**3
p=P((-3.2,3.2),(0,1.15),step=1,ystep=.5).f(a,B,-3,-.03,2.6).f(a,B,.03,1.75,2.6).f(b,G,-3,-.05,2.6).f(b,G,.05,3,2.6).hole(0,.5,None,B).hole(0,1/6,None,G).txt(-1.9,.62,'$\\frac{e^x-1-x}{x^2}$',c=B,fs=17).txt(2.2,.32,'$\\frac{x-\\sin x}{x^3}$',c=G,fs=17).txt(-.42,.62,'$\\frac{1}{2}$',c=B,fs=16).txt(-.42,.26,'$\\frac{1}{6}$',c=G,fs=16)
fig(6,'cancel','At 0 there is a hole, and the series tells you its height.',[p],w=6.8,h=3.8)
