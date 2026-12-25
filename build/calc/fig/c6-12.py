from math import *
f=lambda x:6*x*x-4*x
a=P((0,3.6),(0,46),None,step=1,ystep=10).area(f,1,3,B).f(f,B,0,3.05,lw=3).txt(2.35,8,'36',c=B,fs=20)
b=P((0,10),(0,6),axes=False)
for i,(t,c) in enumerate((('1. find $F$:  $2x^3-2x^2$',B),('2. put in:  $F(3)=36$,  $F(1)=0$',G),('3. subtract:  $36-0=36$',O))): b.rect(.2,4.2-1.75*i,9.6,1.3,'white',c,1.8).txt(.6,4.85-1.75*i,t,c=c,fs=16,ha='left')
fig(1,'steps','Three steps, the same for every function.',[a,b],w=9,h=3.5,wr=[1,1.35])
g=lambda x:1/x**2 if abs(x)>.05 else 400
fig(2,'gap','The function shoots up at 0. The theorem is not allowed here.',[P((-2.4,2.4),(-.6,9),None,xt=[(-1,'$-1$'),(1,'1')],ystep=2).area(g,-1,-.34,R).area(g,.34,1,R).f(g,B,-2.2,-.34,lw=3).f(g,B,.34,2.2,lw=3).dash((0,0),(0,8.8),R).txt(1.55,6,'no value\nat 0',c=R,fs=15)],w=5.6,h=3.7)
s=lambda x:3*sin(x)
fig(3,'sine','One arch of $3\\sin x$ has the area 6.',[P((0,3.9),(0,3.5),None,xt=[(pi/2,r'$\frac{\pi}{2}$'),(pi,r'$\pi$')],ystep=1).area(s,0,pi,B).f(s,B,0,pi,lw=3).txt(pi/2,1.2,'6',c=B,fs=24)],w=5.8,h=3.4)
p1=lambda x:x*x; p2=lambda x:12-x
fig(4,'pieces','Two formulas, two areas: $9+22.5=31.5$.',[P((0,6.8),(0,10.4),None,step=1,ystep=3).area(p1,0,3,B).area(p2,3,6,G).f(p1,B,0,3,lw=3).f(p2,G,3,6,lw=3).dash((3,0),(3,10),O).txt(2.2,1.3,'9',c=B,fs=20).txt(4.5,3.4,'22.5',c=G,fs=20).txt(1.15,3.6,'$x^2$',c=B,fs=17).txt(5.2,8,'$12-x$',c=G,fs=17)],w=6.6,h=3.9)
fig(5,'abs','Two triangles: $9+4=13$.',[P((0,5.8),(0,7),None,step=1,ystep=2).poly([(0,0),(0,6),(3,0)],'#cfe2f5',B,0).poly([(3,0),(5,0),(5,4)],'#dcefdc',G,0).seg((0,6),(3,0),B,3).seg((3,0),(5,4),G,3).txt(.95,1.6,'9',c=B,fs=20).txt(4.4,1.1,'4',c=G,fs=20).txt(1.9,4.2,'$6-2x$',c=B,fs=16).txt(3.75,3.4,'$2x-6$',c=G,fs=16)],w=6,h=3.6)
_l=lambda x:2*x+1
fig(0,'shapes','No calculus needed: $6\\cdot3=18$ and $4\\cdot\\frac{3+11}{2}=28$.',[P((-2.8,4.9),(0,4.2),r'$y=3$',step=2,yt=[(3,'3')]).rect(-2,0,6,3,'#cfe2f5',B,2.4).txt(1.2,1.4,'18',c=B,fs=20),P((0,5.9),(0,12.6),r'$y=2x+1$',step=1,yt=[(3,'3'),(11,'11')]).poly([(1,0),(1,3),(5,11),(5,0)],'#dcefdc',G,2.4).f(_l,G,0,5.4,lw=3).txt(3.4,3,'28',c=G,fs=20)],w=8.6,h=3.3)
def _sp(ax):
    import numpy as np
    t=np.linspace(0,4.5*np.pi,500); r=.3+.36*t/(4.5*np.pi)
    ax.plot(r*np.cos(t),r*np.sin(t),color=O,lw=2.6)
    ax.annotate('',xy=(r[-1]*np.cos(t[-1]),r[-1]*np.sin(t[-1])),xytext=(r[-9]*np.cos(t[-9]),r[-9]*np.sin(t[-9])),arrowprops=dict(arrowstyle='-|>',color=O,lw=2.4,mutation_scale=18))
    u=np.linspace(0,2*np.pi,300); ax.plot(np.cos(u),np.sin(u),color=B,lw=2.8)
fig(0,'turns','$\\frac{9\\pi}{2}$: two full turns, then a quarter turn. The end is at the top.',[P((-1.55,1.85),(-1.4,1.55),None,xt=[],yt=[],eq=True).op(_sp).seg((0,0),(0,1),R,3).pt(0,1,None,c=R,ms=9).txt(.58,1.22,'end: (0, 1)',c=R,fs=15).pt(1,0,None,c=G,ms=8).txt(1.38,-.2,'start',c=G,fs=15)],w=4.8,h=4.3)
fig(0,'jump','Three pieces, two cuts: $4-2+2=4$.',[P((-1.7,5.7),(-1.8,3),None,step=1,ystep=1).rect(-1,0,2,2,'#cfe2f5',B,0).rect(1,-1,2,1,'#f8d9d5',R,0).poly([(3,0),(5,0),(5,2)],'#dcefdc',G,0).seg((-1.5,2),(1,2),B,3.2).seg((1,-1),(3,-1),R,3.2).seg((3,0),(5.4,2.4),G,3.2).hole(1,2).hole(3,-1).pt(1,-1,None,c=R,ms=7).pt(3,0,None,c=G,ms=7).txt(-.45,1,'4',c=B,fs=20).txt(2.45,-.5,'$-2$',c=R,fs=18).txt(4.4,.55,'2',c=G,fs=20)],w=6.8,h=3.6)
_q=lambda x:x*x-2*x
fig(0,'fold',r'$\frac{4}{3}+\frac{20}{3}=8$. The dashed part was folded up.',[P((0,4.7),(-1.7,8.8),r'$\vert x^2-2x\vert$',step=1,ystep=2).area(lambda x:-_q(x),0,2,B).area(_q,2,4,G).f(_q,R,0,2,lw=2,ls='--').f(lambda x:-_q(x),B,0,2,lw=3).f(_q,G,2,4,lw=3).txt(1,1.75,r'$\frac{4}{3}$',c=B,fs=19).txt(3.52,1.6,r'$\frac{20}{3}$',c=G,fs=19)],w=6,h=3.9)
fig(0,'dose','The exposure: $8+24+16=48$.',[P((0,10),(0,9.6),None,step=1,ystep=2,xl='t',yl='C').poly([(0,0),(2,8),(2,0)],'#cfe2f5',B,0).rect(2,0,3,8,'#fde6cf',O,0).poly([(5,0),(5,8),(9,0)],'#dcefdc',G,0).seg((0,0),(2,8),B,3).seg((2,8),(5,8),O,3).seg((5,8),(9,0),G,3).txt(1.42,2.2,'8',c=B,fs=20).txt(3.5,3.6,'24',c=O,fs=20).txt(6.2,2.2,'16',c=G,fs=20)],w=7,h=3.5)
