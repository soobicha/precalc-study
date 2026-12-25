F=lambda t:P((-3.3,4.5),(-2.6,6.4),t,step=1,ystep=1,grid=True)
fig(1,'two','Two functions with a jump at $x=1$. Each guide question about “the figure with $f$ and $g$” uses these graphs.',
 [F('$f$').f(lambda x:x+2,B,a=-3,b=.88).f(lambda x:2-x,B,a=1,b=4).hole(1,3,c=B).pt(1,1,c=B),F('$g$').f(lambda x:2-x,R,a=-3,b=1).f(lambda x:x+2,R,a=1.12,b=4).pt(1,1,c=R).hole(1,3,c=R)],h=5)
fig(2,'zero','At $x=2$: (a) zero on top gives the limit 0. (b) zero below, with 4 on top, gives an unbounded quotient and no limit.',
 [P((-.4,5),(-1,2.4),'(a) $\\frac{f(x)}{g(x)}=\\frac{2-x}{x+2}$',step=1).f(lambda x:(2-x)/(x+2),B).pt(2,0,c=B),P((-.4,5),(-22,22),'(b) $\\frac{g(x)}{f(x)}=\\frac{x+2}{2-x}$',step=1,ystep=10).f(lambda x:(x+2)/(2-x),R,a=-.4,b=1.98).f(lambda x:(x+2)/(2-x),R,a=2.02,b=5).dash((2,-22),(2,22))],h=4)
fig(3,'sum','$f(x)+g(x)$ near 1. From the left $3+1$, from the right $1+3$: both 4. The dot is $f(1)+g(1)=1+1=2$.',
 [P((-3.3,4.5),(-.6,5.4),step=1,ystep=1).f(lambda x:4+0*x,V,a=-3,b=.9,lw=2.6).f(lambda x:4+0*x,V,a=1.1,b=4,lw=2.6).hole(1,4,c=V).pt(1,2,'(1, 2)',c=V,dx=10,dy=0).txt(3,4.45,'$f+g$',c=V)],w=7.4,h=3.8)
fig(4,'chain','Inside first: as $x\\to 3$, $k(x)$ heads for 2. That 2 is the input of $h$, and $h$ has height 5 there.',
 [P((-.4,5.4),(-.6,6),'the inside $k$',yl='k(x)',step=1,ystep=1).f(lambda x:.5*x+.5,B,a=-.4,b=2.88).f(lambda x:.5*x+.5,B,a=3.12,b=5.4).hole(3,2,c=B).dash((3,0),(3,1.9)).dash((0,2),(2.9,2),R).arr((.18,3.2),(.18,2.1),R,2.2).txt(1.0,3.5,'heads for 2',c=R),
  P((-.4,5.4),(-.6,6),'the outside $h$',xl='u',yl='h(u)',step=1,ystep=1).f(lambda u:5-.6*(u-2)**2+.35*(u-2),G,a=-.4,b=5.4).dash((2,0),(2,5),R).dash((0,5),(2,5)).pt(2,5,'(2, 5)',c=G,dx=8,dy=10).txt(2.12,.45,'input 2',c=R,ha='left')],h=4.4)
fig(5,'above','The inside comes down to 2 from above, whichever side $x$ comes from. So only the right side of $h$ at 2 counts, and the limit is 7.',
 [P((-1.2,3.2),(-.5,6.8),'(a) inside: $k(x)=2+(x-1)^2$',yl='k(x)',step=1,ystep=1).f(lambda x:2+(x-1)**2,B).pt(1,2,c=B).arr((-.55,3.9),(.55,2.45),R,2.2).arr((2.55,3.9),(1.45,2.45),R,2.2).dash((-1.2,2),(3.2,2)),
  P((-.5,4.6),(-.6,9),'(b) outside $h$',xl='u',yl='h(u)',step=1,ystep=1).f(lambda u:2.8+.6*u,L,a=-.5,b=1.9,lw=2.4).f(lambda u:7+.5*(u-2),G,a=2.1,b=4.6,lw=2.4).hole(2,4,c=L).hole(2,7,c=G).arr((3.9,.45),(2.3,.45),R,2.4).dash((2,0),(2,6.8)).txt(3.4,6.6,'heads for 7',c=G)],h=4.6)
fig(0,'rect','The product as an area. The sides 3.2 and 2.1 are near 3 and 2, and the area 6.72 is near 6. The extra strips vanish when the sides close in.',
 [P((-.6,4.4),(-.55,2.75),axes=False).rect(0,0,3.2,2.1,fc='#fbe3cd',ec=O).rect(0,0,3,2,fc='#cfe2f5',ec=B).txt(1.5,1,'$L\\cdot M=3\\cdot 2=6$',c=B,fs=15).txt(1.5,-.22,'$f(x)=3.2$ heads for 3',fs=13).txt(-.12,1.05,'$g(x)=2.1$ heads for 2',fs=13,rot=90).txt(3.75,2.35,'extra strips:\n0.72',c=O,fs=12.5).arr((3.6,2.12),(3.12,1.6),O,1.4)],w=7.4,h=3.8)
fig(0,'hole','The graph of $p$ at $x=3$: the limit is the height of the hole, 2. The dot at height 4 is only the value.',
 [P((-4.4,4.6),(-1.6,4.8),step=1,ystep=1,grid=True,yl='p').seg((-4,1),(-2,-1),B).seg((-2,-1),(0,3),B).seg((0,3),(1,2),B).seg((1,2),(2.88,2),B).seg((3.12,2),(4,2),B).hole(3,2,c=B).pt(3,4,'value 4',c=R,dx=-10,dy=10).arr((1.6,2.32),(2.75,2.32),G,2.2).arr((4.2,2.32),(3.25,2.32),G,2.2).txt(3.2,1.45,'limit 2',c=G,bg=True)],w=7,h=4.4)
gg=lambda t:P((-4.5,4.6),(-2.6,4.6),t,step=1,ystep=1,grid=True)
fig(0,'practice','Two functions for the problems 9a to 9c.',
 [gg('(a) $p$').seg((-4,2),(-2.04,-1.92),B).hole(-2,-2,c=B).pt(-2,1,c=B).seg((-2,1),(0,3),B).seg((0,3),(4,-1),B),gg('(b) $q$').seg((-4,4),(-2,0),R).seg((-2,0),(0,2),R).seg((0,2),(2,2),R).pt(2,2,c=R).hole(2,-1,c=R).seg((2.08,-.92),(4,1),R)],h=4.6)
