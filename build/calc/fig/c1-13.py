fig(1,'fix','The graph of $\\frac{x^2-x-6}{x-3}$ has a hole at $(3,5)$. The dot $(3,k)$ closes it only for $k=5$.',
 [P((-2.6,6.4),(-1,8.6),step=1,ystep=1).f(lambda x:x+2,B).hole(3,5,c=B).pt(3,2,'$k=2$: too low',c=R,dx=10,dy=-2).pt(3,7,'$k=7$: too high',c=R,dx=-10,dy=2).pt(3,5,'$k=5$: fits',c=G,dx=12,dy=-8,ms=6)],w=7,h=4.6)
r=lambda x:(np.sqrt(x+7)-3)/(x-2) if abs(x-2)>1e-9 else 1/6
fig(2,'root','$y=\\frac{\\sqrt{x+7}-3}{x-2}$. The hole at $x=2$ has the height $\\frac{1}{6}$, so $k=\\frac{1}{6}$.',
 [P((-7.6,9.4),(-.05,.4),step=2,yt=[.1,.2,.3]).f(r,B,a=-7).pt(-7,1/3,'(−7, 1/3)',c=B,dx=8,dy=8).dash((2,0),(2,1/6)).dash((0,1/6),(2,1/6)).pt(2,1/6,'$(2,\\ \\frac{1}{6})$',c=G,dx=8,dy=14)],w=7.6,h=3.9)
fig(3,'no','No $k$ helps. (a) A wall: the heights are unbounded. (b) A jump: the dot can fit one side, never both.',
 [P((-3,9),(-8,10),'(a)',step=2,ystep=4).f(lambda x:(x+1)/(x-3),B,b=2.99).f(lambda x:(x+1)/(x-3),B,a=3.01).dash((3,-8),(3,10),R),P((-1,7),(-1,6),'(b)',step=1,ystep=1).f(lambda x:2+.3*(x-3),B,b=3).f(lambda x:4+.3*(x-3),B,a=3).hole(3,4,c=B).hole(3,2,c=B).pt(3,2,c=R,ms=5)],h=4)
q=P((-1.2,4.2),(-1,17),step=1,ystep=2)
for k,c in((1,D),(3,O),(5,G)): q.f(lambda x,k=k:x*x+k,c,b=2,lw=2.4 if k==5 else 1.6).hole(2,4+k,'$k=%d$'%k,c=c,**(dict(dx=-12,dy=12) if k==5 else dict(dx=10,dy=-6)))
fig(4,'meet','$x^2+k$ for $x<2$ and $5x-1$ for $x\\geq 2$ (blue). Only for $k=5$ the left end meets the point (2, 9).',[q.f(lambda x:5*x-1,B,a=2).pt(2,9,'(2, 9)',c=B,dx=10,dy=-6)],w=6.6,h=4.6)
_f=lambda x:4*(x-5)/(x-3)
fig(0,'two-breaks','$\\frac{4x^2-8x-60}{x^2-9}$: the hole at $-3$ can be closed, the wall at 3 cannot.',
 [P((-8,10),(-9,17),step=2,ystep=4).f(_f,B,a=-7.8,b=2.36).f(_f,B,a=3.64,b=9.8).hole(-3,16/3,'(−3, 16/3)',c=R,dx=-66,dy=10).dash((3,-9),(3,17),R)],w=7.4,h=4.2)
