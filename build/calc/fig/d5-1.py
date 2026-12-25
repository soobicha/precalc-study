import numpy as np
X=lambda t:2*t; Y=lambda t:4*t-t*t
p=P((-1.1,9.2),(-.6,5),step=2,ystep=1).par(X,Y,0,4,B,3)
for t in range(5): p.pt(X(t),Y(t),f'$t={t}$',c=R,dx=(-9 if t<2 else 0 if t==2 else 8),dy=8,ha=('right' if t<2 else 'center' if t==2 else 'left'),ms=8,fs=14)
for t in(.5,1.5,2.5,3.5): p.arr((X(t-.05),Y(t-.05)),(X(t+.05),Y(t+.05)),B,3,ms=20)
fig(1,'boat','The axes show $x$ and $y$. The time $t$ stands next to the points.',[p],w=7,h=3.9)
a=P((-4.2,4.4),(-3.9,4.1),eq=True,xt=[],yt=[]).par(lambda t:3*np.cos(t),lambda t:3*np.sin(t),0,2*np.pi,B,3).pt(3,0,'$t=0$',c=R,dx=7,dy=9).pt(0,3,'$t=\\frac{\\pi}{2}$',c=R,dx=8,dy=10).pt(-3,0,'$t=\\pi$',c=R,dx=-6,dy=11,ha='right').pt(0,-3,'$t=\\frac{3\\pi}{2}$',c=R,dx=8,dy=-14)
a.arr((3*np.cos(.75),3*np.sin(.75)),(3*np.cos(.85),3*np.sin(.85)),B,3,ms=20).seg((0,0),(3*np.cos(.8),3*np.sin(.8)),D,1.6).txt(1.35,.95,'3',fs=15,bg=True)
b=P((-5,5.2),(-3.9,4.1),eq=True,xt=[],yt=[]).par(lambda t:4*np.cos(t),lambda t:2*np.sin(t),0,2*np.pi,O,3).pt(4,0,'$(4,0)$',c=K,dx=5,dy=10).pt(0,2,'$(0,2)$',c=K,dx=8,dy=8).arr((4*np.cos(.75),2*np.sin(.75)),(4*np.cos(.85),2*np.sin(.85)),O,3,ms=20)
fig(3,'circle','Left $x=3\\cos t,\\ y=3\\sin t$. Right $x=4\\cos t,\\ y=2\\sin t$.',[a,b],w=10,h=4.2)
q=P((-.3,5.2),(-.4,5.8),step=1,ystep=1).par(X,Y,0,2.5,B,3).pt(2,3,'$t=1$',c=K,dx=-9,dy=8,ha='right').arr((2,3),(4,3),O,3).arr((4,3),(4,5),G,3).arr((2,3),(4,5),R,3).txt(3,2.65,'$\\frac{dx}{dt}=2$',c=O,fs=16).txt(4.15,3.4,'$\\frac{dy}{dt}=2$',c=G,fs=16,ha='left').txt(2.75,4.35,'slope 1',c=R,fs=14,ha='right')
fig(5,'slope','Per minute 2 to the right and 2 up: slope $\\frac{2}{2}=1$.',[q],w=5.8,h=4.4)
c=P((-.6,5.2),(-3.6,3.6),step=1,ystep=1).par(lambda t:t*t,lambda t:t**3-3*t,-2.12,2.12,B,3); s=3**.5
c.seg((2,-s),(4,s),R,1.9,(0,(5,3))).seg((2,s),(4,-s),R,1.9,(0,(5,3))).seg((.3,2),(1.7,2),G,2.2).seg((.3,-2),(1.7,-2),G,2.2).seg((0,-.75),(0,.75),O,4).pt(1,2,'$t=-1$',c=G,dx=0,dy=10,ha='center').pt(1,-2,'$t=1$',c=G,dx=0,dy=-19,ha='center').pt(0,0,None,c=O).pt(3,0,None,c=R).txt(3,2.1,'$t=\\pm\\sqrt{3}$',c=R,fs=14).txt(.18,.42,'$t=0$',c=O,ha='left',fs=14)
fig(7,'loop','Horizontal (green), vertical (orange), and one point with two slopes (red).',[c],w=6.4,h=4.7)
X=lambda t:2+6*t; Y=lambda t:80-5*t*t
p=P((-2.5,32),(-8,92),xt=[2,8,14,20,26],yt=[35,60,75]).par(X,Y,0,4,B,3).seg((0,80),(2,80),K,4).txt(-.4,81,'80',fs=13,ha='right').seg((2,0),(2,80),D,1.2)
for t in range(5): p.pt(X(t),Y(t),f'$t={t}$',c=R,dx=9,dy=7,ha='left',ms=8,fs=14)
for t in range(1,5): p.seg((X(t),0),(X(t),Y(t)),D,.9).seg((0,Y(t)),(X(t),Y(t)),D,.9)
p.arr((X(2.45),Y(2.45)),(X(2.55),Y(2.55)),B,3,ms=20)
fig(2,'fall','Every second 6 to the right. Down it is 5, 15, 25, 35: always more.',[p],w=6.6,h=4.6)
def ci(fx,fy,tt,s):
    q=P((-1.7,1.9),(-1.6,1.7),eq=True,xt=[],yt=[],title=tt).par(fx,fy,0,2*pi,B,3).pt(fx(0),fy(0),'start',c=R,dx=s[0],dy=s[1],ha='left',fs=13)
    q.arr((fx(.8),fy(.8)),(fx(.9),fy(.9)),B,3,ms=22); return q
fig(4,'clocks','The same circle, three clocks. The start and the arrow are different.',[ci(cos,sin,'$(\\cos t,\\ \\sin t)$',(6,8)),ci(cos,lambda t:-sin(t),'$(\\cos t,\\ -\\sin t)$',(6,8)),ci(sin,cos,'$(\\sin t,\\ \\cos t)$',(6,8))],w=11,h=3.6)
p=P((-2.6,4.6),(-.5,4.8),step=1,ystep=1).par(lambda t:3*np.sin(t-1),lambda t:t*t,.1,2.15,B,3).seg((-2.2,1-4.4/3),(4.3,1+8.6/3),R,2).seg((0,1),(3,1),O,2.4).seg((3,1),(3,3),G,2.4).pt(0,1,'$(0,1)$',c=R,dx=-10,dy=10,ha='right').txt(1.6,.65,'3 to the right',c=O,fs=14).txt(3.12,1.9,'2 up',c=G,fs=14,ha='left')
fig(6,'tangent','Slope $\\frac23$: 3 to the right, 2 up. The line touches the curve at $(0,1)$.',[p],w=6.4,h=4.2)
