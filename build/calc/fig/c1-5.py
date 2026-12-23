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
