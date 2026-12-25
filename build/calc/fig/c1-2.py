def g(P0,c=B):
    q=lambda x:2.5+1.5/(5-x)
    P0.f(lambda x:x+5,c,a=-4,b=-1.13).f(lambda x:3-x,c,a=-.87,b=2).f(q,c,a=2.14,b=4.76).f(lambda x:x-6,c,a=5.13,b=7).hole(-1,4,c=c).pt(-1,2,c=c).pt(2,1,c=c).hole(2,3,c=c).hole(5,-1,c=c); return P0
G0=lambda t=None,**k:P((-4.4,7.6),(-2.2,8.8),t,step=1,ystep=2,grid=True,**k)
fig(1,'tour','The graph of $g$, used all through this guide: a hole at $x=-1$ with a dot below it, a jump at $x=2$, a vertical asymptote at $x=5$.',
 [g(G0()).dash((5,-2.1),(5,8.6)).txt(-1,4.75,'(−1, 4)').txt(-1,1.3,'(−1, 2)').txt(1.55,.35,'(2, 1)').txt(1.75,3.75,'(2, 3)').txt(5.95,-1.45,'(5, −1)').txt(6.5,1.5,'$g$',c=B)],w=9,h=6)
fig(2,'sides','The same jump, read twice. From the left the curve heads for 1, from the right for 3. The heights differ, so there is no two-sided limit at 2.',
 [P((-.6,4.4),(-.4,4.6),'(a) from the left',step=1).f(lambda x:3-x,B,a=-.6,b=2,lw=2.8).f(lambda x:2.5+1.5/(5-x),L,a=2.1,b=4.2).pt(2,1,c=B).hole(2,3,c=L).arr((.55,1.95),(1.6,.95),B,2.2).dash((0,1),(2,1),B).pt(0,1,c=B),
  P((-.6,4.4),(-.4,4.6),'(b) from the right',step=1).f(lambda x:3-x,L,a=-.6,b=2).f(lambda x:2.5+1.5/(5-x),R,a=2.12,b=4.2,lw=2.8).pt(2,1,c=L).hole(2,3,c=R).arr((3.5,2.95),(2.35,2.65),R,2.2).dash((0,3),(1.9,3),R).pt(0,3,c=R)],h=4.4)
fig(3,'unbounded','Two pictures of unbounded behavior at $x=2$. In both, no height is approached, so the limit does not exist.',
 [P((-.6,4.6),(-1.2,9),'(a) $y=\\frac{1}{(x-2)^2}$',step=1,ystep=2).f(lambda x:(x-2)**-2,B).dash((2,-1.2),(2,9)),
  P((-.6,4.6),(-6,6),'(b) $y=\\frac{1}{x-2}$',step=1,ystep=2).f(lambda x:1/(x-2),B,a=-.6,b=1.99).f(lambda x:1/(x-2),B,a=2.01,b=4.6).dash((2,-6),(2,6))],h=4.4)
fig(4,'wild','$y=\\sin(\\pi/x)$ swings between $-1$ and 1 faster and faster toward $x=0$. It is bounded, but it never settles on a height.',
 [P((-1,1),(-1.3,1.3),step=.25,yt=[]).txt(-1.05,1,'1').txt(-1.05,-1,'−1').dash((-1,1),(1,1),L).dash((-1,-1),(1,-1),L).f(lambda x:np.sin(np.pi/x),B,a=-1,b=-.012,n=24000,lw=.9).f(lambda x:np.sin(np.pi/x),B,a=.012,b=1,n=24000,lw=.9)],w=9,h=4.2)
s=lambda t:P((-.5,6.4),(-4.4,4.4),t,step=1,ystep=2)
fig(5,'same','Three different functions, one statement: all have the limit $-2$ at $x=3$.',
 [s('(a)').f(lambda x:(x-3)**2/1.5-2,B).dash((0,-2),(3,-2)).pt(3,-2,c=B),s('(b)').f(lambda x:.8*(x-3)-2,B,a=-.5,b=2.83).f(lambda x:.8*(x-3)-2,B,a=3.17,b=6.4).dash((0,-2),(2.8,-2)).hole(3,-2,c=B).pt(3,1,c=B),s('(c)').f(lambda x:abs(x-3)*1.4-2,B,n=2001).dash((0,-2),(3,-2)).pt(3,-2,c=B)],h=4)
fig(0,'between','Between the grid lines: the point lies four tenths of the way from $-1$ down to $-2$, so its height is about $-1.4$.',
 [P((-.4,2.6),(-2.6,.6),step=1,yt=[-2,-1]).seg((-.4,-1),(2.6,-1),'#c8c8c8',1.2).seg((-.4,-2),(2.6,-2),'#c8c8c8',1.2).f(lambda x:-1.4+.9*(x-1)+.25*(x-1)**2,B).dash((1,0),(1,-1.4)).dash((0,-1.4),(1,-1.4),R).pt(1,-1.4,c=B).txt(.5,-1.55,'about $-1.4$',c=R,fs=13).arr((2.1,-1),(2.1,-1.4),R,1.6).txt(2.18,-1.2,'0.4 of the way',c=R,ha='left',fs=12)],w=7,h=4.4)
zz=lambda w,t,ys:P((3-w,3+w),(1/6-w/20,1/6+w/20),t,xt=[3-w/2,3,3+w/2],yt=ys).f(lambda x:1/(x+3),B,a=3-w,b=3-w*.03).f(lambda x:1/(x+3),B,a=3+w*.03,b=3+w).hole(3,1/6,c=B)
fig(0,'zoom','Zooming in on the hole of $y=\\frac{x-3}{x^2-9}$ at $x=3$. Each window is ten times narrower and shows about one more digit.',
 [zz(1,'(a) looks like 0.17',[.13,.15,.17,.19]),zz(.1,'(b) looks like 0.167',[.163,.165,.167,.169]),zz(.01,'(c) looks like 0.1667',[.1663,.1665,.1667,.1669])],h=4)
b4=lambda t:P((-.6,2.8),(-.5,4.8),t,step=1,ystep=1); w1=lambda x:2+.5*(x-1)+.35*(x-1)**2
fig(0,'four','Limit and value at $x=1$: (a) both 2, (b) limit 2, value 4, (c) limit 2, no value, (d) value 3, no limit.',
 [b4('(a) unbroken').f(w1,B).pt(1,2,c=B),b4('(b) moved dot').f(w1,B,a=-.6,b=.93).f(w1,B,a=1.07,b=2.8).hole(1,2,c=B).pt(1,4,c=R),b4('(c) hole').f(w1,B,a=-.6,b=.93).f(w1,B,a=1.07,b=2.8).hole(1,2,c=B),b4('(d) jump').f(lambda x:3+.5*(x-1),B,a=-.6,b=1).pt(1,3,c=B).f(lambda x:1+.4*(x-1),B,a=1.07,b=2.8).hole(1,1,c=B)],w=13,h=3.8)
fig(0,'practice','(a) for problem 10a: the two one-sided limits at 1. (b) for problem 10b: which statements agree?',
 [P((-5.4,6),(-7,8),'(a) $f$',step=1,ystep=2,grid=True).f(lambda x:1.2/(1-x)-.6,B,a=-5.4,b=.87).dash((1,-7),(1,8)).f(lambda x:-4-.5*(x-1)+.2*(x-1)**2,B,a=1.12,b=6).hole(1,-4,c=B),
  P((-5.4,6),(-3.4,6.4),'(b) $k$',step=1,ystep=1,grid=True).f(lambda x:5+(x+2),B,a=-5.4,b=-2).pt(-2,5,c=B).f(lambda x:1-x,B,a=-1.88,b=3).f(lambda x:-2+1.2*(x-3),B,a=3,b=6).hole(-2,3,c=B)],h=4.8)
