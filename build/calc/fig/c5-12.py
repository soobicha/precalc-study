from math import *
import numpy as np
tt=np.linspace(0,2*pi,400)
E1=[(1+4*cos(t),2*sin(t)) for t in tt]
fig(1,'idea','Top zero: horizontal (red). Bottom zero: vertical (green). Together they frame the curve.',[P((-4.6,6.8),(-3.4,3.4),None,step=1,ystep=1,eq=True).op(lambda ax:ax.plot(*zip(*E1),color='#1f5fa8',lw=3)).seg((-3.4,2),(5.4,2),R,2).seg((-3.4,-2),(5.4,-2),R,2).seg((-3,-2.5),(-3,2.5),G,2).seg((5,-2.5),(5,2.5),G,2).pt(1,2,'(1, 2)',c=R,dx=0,dy=10,ha='center').pt(1,-2,'(1, −2)',c=R,dx=0,dy=-16,ha='center').pt(5,0,'(5, 0)',c=G,dx=8,dy=9).pt(-3,0,'(−3, 0)',c=G,dx=6,dy=9)],w=7.4,h=4.6)
ys=[y for y in np.linspace(-6,-.45,500)]; y2=[y for y in np.linspace(.62,5.2,400)]
c=P((-9.5,9.5),(-6.4,5.6),None,step=2,ystep=2)
def dr(ax):
    ax.plot([(y**3-16)/(3*y) for y in ys],ys,color='#1f5fa8',lw=3); ax.plot([(y**3-16)/(3*y) for y in y2],y2,color='#1f5fa8',lw=3)
c.op(dr).seg((4,-5.6),(4,3.2),G,2).pt(4,-2,'(4, −2)',c=G,dx=-9,dy=2,ha='right').txt(4.3,2.6,'$x=4$',c=G,ha='left',fs=14)
fig(2,'cubic','At $(4,-2)$ the bottom $y^2-x$ is 0. The top $y$ is never 0 on this curve.',[c],w=6.6,h=4.4)
r6,r2=sqrt(24),sqrt(8)
E2=[((r6*cos(t)+r2*sin(t))/sqrt(2),(-r6*cos(t)+r2*sin(t))/sqrt(2)) for t in tt]
d=P((-6.6,6.6),(-5.6,5.6),None,step=2,ystep=2,eq=True).op(lambda ax:ax.plot(*zip(*E2),color='#1f5fa8',lw=3)).f(lambda x:-2*x,R,-2.6,2.6,lw=1.7,ls='--').f(lambda x:-x/2,G,-6.2,6.2,lw=1.7,ls='--').pt(-2,4,'(−2, 4)',c=R,dx=8,dy=9).pt(2,-4,'(2, −4)',c=R,dx=-8,dy=-15,ha='right').pt(4,-2,'(4, −2)',c=G,dx=8,dy=7).pt(-4,2,'(−4, 2)',c=G,dx=-8,dy=-15,ha='right').seg((-3.6,4),(-.4,4),R,2).seg((.4,-4),(3.6,-4),R,2).seg((4,-3.6),(4,-.4),G,2).seg((-4,.4),(-4,3.6),G,2).txt(-2.75,5.2,'$y=-2x$',c=R,fs=13,ha='right').txt(6.3,-3.9,'$x=-2y$',c=G,fs=13,ha='right')
fig(3,'tilted','The dashed lines are the conditions. They meet the curve at the wanted points.',[d],w=6.4,h=5.4)
T4=[(4+9*np.sign(cos(t))*abs(cos(t)),3*np.sign(sin(t))*sqrt(abs(sin(t)))) for t in np.linspace(0,2*pi,1600)]
a=P((-7.5,17.5),(-5,5.4),None,step=4,ystep=1).op(lambda ax:ax.plot(*zip(*T4),color='#1f5fa8',lw=3)).dash((4,-4.6),(4,4.8),K).seg((-6,3),(14.5,3),R,2).seg((-6,-3),(14.5,-3),R,2).seg((-5,-3.6),(-5,3.6),G,2).seg((13,-3.6),(13,3.6),G,2).pt(4,3,'(4, 3)',c=R,dx=8,dy=8).pt(4,-3,'(4, −3)',c=R,dx=8,dy=-17).txt(16.2,3,'$y=3$',c=R,fs=14).txt(16.4,-3,'$y=-3$',c=R,fs=14).txt(13,4.2,'$x=13$',c=G,fs=14).txt(-5,4.2,'$x=-5$',c=G,fs=14).txt(4,5.15,'$x=4$: the top is 0',c=K,fs=13.5)
fig(0,'fourth','$x^2+y^4-8x=65$. The dashed line is the condition, the curve picks two points.',[a],w=8,h=4.2)
b=P((-9.5,9.5),(-9.5,9.5),None,step=2,ystep=2,eq=True)
def d3(ax):
    X=np.linspace(.19,9.3,700); ax.plot(X,(-X**2+np.sqrt(X**4+64*X))/(2*X),color='#1f5fa8',lw=3)
    X=np.linspace(.2,9.2,900); Y=(-X**2-np.sqrt(X**4+64*X))/(2*X); m=Y>-9.4; ax.plot(X[m],Y[m],color='#1f5fa8',lw=3)
    X=np.linspace(-9.4,-4,900); ax.plot(X,(-X**2+np.sqrt(np.maximum(X**4+64*X,0)))/(2*X),color='#1f5fa8',lw=3); Y=(-X**2-np.sqrt(np.maximum(X**4+64*X,0)))/(2*X); m=Y<9.4; ax.plot(X[m],Y[m],color='#1f5fa8',lw=3)
b.op(d3).seg((-.6,-4),(4.6,-4),R,2.4).seg((-4,-.6),(-4,4.6),G,2.4).pt(2,-4,'(2, −4)',c=R,dx=2,dy=9,ha='left').pt(-4,2,'(−4, 2)',c=G,dx=9,dy=-3)
fig(0,'factors','$x^2y+xy^2=16$: three branches, one horizontal and one vertical tangent.',[b],w=6,h=5.6)
t=np.linspace(-2.06,2.06,600)
c=P((-4,3.5),(-3.4,3.4),None,step=1,ystep=1,eq=True).op(lambda ax:ax.plot(t*t-3,t**3-3*t,color='#1f5fa8',lw=3)).seg((-3,2),(-.9,2),R,2.6).seg((-3,-2),(-.9,-2),R,2.6).seg((-3,-1.1),(-3,1.1),G,2.6).seg((-.55,-.55*sqrt(3)),(.55,.55*sqrt(3)),O,1.8).seg((-.55,.55*sqrt(3)),(.55,-.55*sqrt(3)),O,1.8).pt(-2,2,'(−2, 2)',c=R,dx=0,dy=9,ha='center').pt(-2,-2,'(−2, −2)',c=R,dx=0,dy=-18,ha='center').pt(-3,0,'(−3, 0)',c=G,dx=7,dy=8).pt(0,0,None,c=O).txt(2.35,.85,'top and bottom\nare both 0',c=O,fs=13).arr((1.35,.62),(.14,.07),O,1.6)
fig(0,'loop','$y^2=x^3+3x^2$. At the origin the curve crosses itself.',[c],w=6.2,h=5.4)
E5=[(2*cos(s),2*cos(s-pi/3)) for s in np.linspace(0,2*pi,400)]
d=P((-3.2,3.6),(-2.9,3),None,step=1,ystep=1,eq=True,xl='x\\ (effect\\ 1)',yl='y\\ (effect\\ 2)').rect(-2,-2,4,4,'#ffffff',K,1.4).op(lambda ax:ax.fill(*zip(*E5),fc='#dbe8f6',ec='#1f5fa8',lw=3)).pt(1,2,'(1, 2)',c=R,dx=0,dy=9,ha='center').pt(-1,-2,'(−1, −2)',c=R,dx=0,dy=-18,ha='center').pt(2,1,'(2, 1)',c=G,dx=8,dy=2).pt(-2,-1,'(−2, −1)',c=G,dx=-8,dy=-6,ha='right').pt(2,-2,'(2, −2): both\nat once don\'t fit',c=O,dx=-4,dy=-31,ha='center').pt(0,0,None,c=D)
fig(0,'frame','The frame gives the range of each effect. The ellipse says which pairs fit together.',[d],w=6.6,h=5.6)
