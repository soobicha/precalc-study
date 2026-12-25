from math import *
q=P((0,12),(0,5),axes=False).rect(4.4,3.5,3.2,1.1,'#dcefdc',G,1.8).txt(6,4.05,r'$\frac{x^5}{5}+C$',c=G,fs=19).rect(4.4,.4,3.2,1.1,'#cfe2f5',B,1.8).txt(6,.95,'$x^4$',c=B,fs=20).arr((5.2,3.4),(5.2,1.6),R,2.6).txt(4.9,2.5,'differentiate:\n1. times the power\n2. power down by 1',c=R,fs=13,ha='right').arr((6.8,1.6),(6.8,3.4),O,2.6).txt(7.1,2.5,'integrate:\n1. power up by 1\n2. divide by the new power',c=O,fs=13,ha='left')
fig(1,'machine','Backwards means: the opposite steps in the opposite order.',[q],w=7.6,h=3.4)
ps=[]
for n,c,t in ((1,B,r'$\frac{1}{2}$'),(2,G,r'$\frac{1}{3}$'),(3,O,r'$\frac{1}{4}$')): ps.append(P((0,1.15),(0,1.15),'$x$' if n==1 else f'$x^{n}$',xt=[(1,'1')],yt=[(1,'1')],eq=1).area(lambda x,n=n:x**n,0,1,c).f(lambda x,n=n:x**n,c,0,1,lw=3).dash((0,1),(1,1),K).dash((1,0),(1,1),K).txt(.74,.2,t,c=c,fs=20))
fig(2,'square','The areas in the unit square: one half, one third, one fourth.',ps,w=9,h=3.3)
q=P((-5.8,5),(-1.5,1.6),axes=False).seg((-5.6,0),(4.7,0),K,2)
for a in range(-5,5): q.seg((a,-.1),(a,.1),K,2).txt(a,-.45,f'${a}$',fs=15)
for a in (-5,-4,-3,-2,0,1,2,3): q.arr((a,.25),(a+.94,.25),G,2.4)
q.arr((-1,.25),(-.06,.25),R,2.4).txt(-.5,.75,'not allowed',c=R,fs=14).seg((-.75,.05),(-.3,.45),R,2.4).txt(-4,1.05,'$x^{-4}$ goes to $x^{-3}$',c=G,fs=14).txt(2.4,1.05,'$x^2$ goes to $x^3$',c=G,fs=14)
fig(3,'line','Integrating moves the power one step to the right.',[q.txt(-.4,-1.1,'power of $x$',fs=14)],w=7.8,h=2.7)
q=P((0,12),(0,5),axes=False).txt(2,2.5,r'$\frac{5x^4+2x-3}{x^3}$',c=K,fs=24)
for y,a,b,c in ((4,r'$\frac{5x^4}{x^3}$','$5x$',B),(2.5,r'$\frac{2x}{x^3}$','$2x^{-2}$',G),(1,r'$\frac{-3}{x^3}$','$-3x^{-3}$',O)): q.arr((3.8,2.5+(y-2.5)*.25),(5.5,y),c,2.2).txt(6.6,y,a,c=c,fs=22).arr((7.6,y),(9,y),c,2.2).txt(10.3,y,b,c=c,fs=20)
fig(4,'divide','One fraction becomes three. Each term gets its own $x^3$ below.',[q],w=7.6,h=3.2)
import numpy as np
A_=lambda n: (2**(n+1)-1)/(n+1) if abs(n+1)>1e-6 else log(2)
fig(0,'gap','The rule has a gap at $n=-1$. The area itself has none.',[P((-3.3,1.5),(0,1.75),'area from 1 to 2 under $x^n$',step=1,yt=[(.5,'0.5'),(1,'1'),(1.5,'1.5')],xl='n',yl='').f(A_,B,-3,1,lw=3).dash((-1,0),(-1,log(2)),O).hole(-1,log(2)).txt(-1.12,.86,'0.693',c=O,fs=15,ha='right')] if 0 else [P((-3.3,1.6),(0,1.75),'area from 1 to 2 under $x^n$',step=1,yt=[(.5,'0.5'),(1.5,'1.5')],xl='n').f(A_,B,-3,1,lw=3).dash((-1,0),(-1,log(2)),O).hole(-1,log(2)).txt(-1.12,.86,'0.693',c=O,fs=15,ha='right')],w=6.6,h=3.5)
_q=P((0,13),(0,3.6),axes=False)
for x_,t_,c_ in ((1.3,r'$\sqrt[4]{x^3}$',K),(4.6,r'$x^{3/4}$',B),(7.9,r'$x^{7/4}$',G),(11.4,r'$\frac{4}{7}\,x^{7/4}$',O)): _q=_q.txt(x_,2.1,t_,c=c_,fs=25)
for a_,b_,t_ in ((2.2,3.7,'root goes down'),(5.5,7.0,'up by 1'),(8.8,10.3,'flip it,\nput it in front')): _q=_q.arr((a_,2.1),(b_,2.1),R,2.4).txt((a_+b_)/2,.75,t_,c=R,fs=13)
fig(0,'flip','A root becomes a power. The new power stands upside down in front.',[_q],w=8.6,h=2.5)
_e=lambda x:exp(-x*x); _p=lambda x:1-x*x+x**4/2
fig(0,'approx','Up to 0.5 the polynomial and the bell curve look the same.',[P((0,1.42),(0,1.2),None,step=.2,yt=[(.5,'0.5'),(1,'1')]).area(_e,0,.5,B).f(_e,B,0,1.3,lw=3.4).f(_p,O,0,1.3,lw=2.6,ls='--').txt(1.16,.12,'$e^{-x^2}$',c=B,fs=16).txt(1.1,.72,r'$1-x^2+\frac{x^4}{2}$',c=O,fs=16).txt(.25,.45,'0.4613',c=B,fs=16)],w=6.8,h=3.8)
