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
