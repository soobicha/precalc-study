fig(1,'three','The three types at $x=2$. (a) Removable: one height from both sides. (b) Jump: two heights. (c) Infinite: no height at all on at least one side.',
 [P((-.6,4.6),(-1,5.4),'(a) removable',step=1,ystep=1).f(lambda x:.5*x+1,B).hole(2,2,c=B).pt(2,4,c=B),P((-.6,4.6),(-1,5.4),'(b) jump',step=1,ystep=1).f(lambda x:.5*x+3,B,b=2).f(lambda x:.5*x,B,a=2).hole(2,4,c=B).pt(2,1,c=B),P((-.6,4.6),(-5,5.4),'(c) infinite',step=1,ystep=2).f(lambda x:1/(x-2),B,b=1.99).f(lambda x:1/(x-2),B,a=2.01).dash((2,-5),(2,5.4),R)],h=4)
q=lambda t:P((-1.6,4.6),(-1,5.6),t,step=1,ystep=1).f(lambda x:x+1,B).dash((2,0),(2,3)).dash((0,3),(2,3))
fig(2,'removable','Two removable discontinuities. The limit at 2 is 3 in both. (a) $f(2)$ is undefined. (b) $f(2)=1$.',[q('(a)').hole(2,3,'(2, 3)',c=B,dx=10,dy=-10),q('(b)').hole(2,3,'(2, 3)',c=B,dx=10,dy=-10).pt(2,1,'(2, 1)',c=B)],h=4)
fig(3,'jump','A jump of size 2 at $x=2$. The left side heads for 3, the right side for 1.',
 [P((-1.6,4.6),(-2.6,4.4),step=1,ystep=1).f(lambda x:x+1,B,b=2).f(lambda x:5-2*x,B,a=2).hole(2,3,'(2, 3)',c=B,dx=-12,dy=9).pt(2,1,'(2, 1)',c=B,dx=-12,dy=-9).arr((2.0,2.82),(2.0,1.2),R,1.8,both=True).txt(2.35,2.1,'2',c=R)],w=6.4,h=4.1)
g=lambda x:1/(x+1)
fig(4,'both','$y=\\frac{x-3}{(x-3)(x+1)}$. The factor $x-3$ cancels and leaves a hole at $(3,\\frac{1}{4})$. The factor $x+1$ stays and makes an asymptote.',
 [P((-5.2,5.4),(-4,4),step=1,ystep=1).f(g,B,b=-1.01).f(g,B,a=-.99).dash((-1,-4),(-1,4),R).hole(3,.25,'(3, 1/4)',c=B,dx=2,dy=16).txt(-1.15,3.5,'$x=-1$',c=R,ha='right')],w=7.4,h=4.4)
q=P((-7.4,7.4),(-5,6),step=1,ystep=2)
q.f(lambda x:x+7,B,a=-7,b=-5).f(lambda x:2*(1/(x+3)+1.5)+1,B,a=-5,b=-3.03) if False else None
q.f(lambda x:-1/(x+3)+1.5,B,a=-7.2,b=-3.05).hole(-5,2,c=B).pt(-5,4,c=B).dash((-3,-5),(-3,6),R)
q.f(lambda x:3-1/(x+3)+.5,B,a=-2.95,b=-1).hole(-1,3,c=B)
q.f(lambda x:-x,B,a=-1,b=1).pt(-1,1,c=B).f(lambda x:x-2,B,a=1,b=5).hole(3,1,c=B).pt(5,3,c=B).f(lambda x:-2+.5*(x-5),B,a=5,b=7.2).hole(5,-2,c=B)
fig(5,'hunt','Six interesting places: $x=-5$, $-3$, $-1$, 1, 3 and 5. Name each one before you read the table.',[q],w=9.6,h=4.8)
fig(0,'four','Four questions at $x=1$: left limit 3, right limit 2, value 4, and no two-sided limit.',
 [P((-2.4,4.4),(-1.2,5),step=1,ystep=1,grid=True).f(lambda x:3-.45*(x-1)**2,B,a=-2,b=.93).f(lambda x:2-.22*(x-1)**2,R,a=1.07,b=4.3).hole(1,3,c=B).hole(1,2,c=R).pt(1,4,'$f(1)=4$',c=K).txt(-1.35,3.1,'left limit 3',c=B,bg=True).txt(2.9,2.45,'right limit 2',c=R,bg=True)],w=7,h=4.3)
_g=lambda x:-.857-1.1429*x+2/(3-x)
fig(0,'practice','A graph like those in the practice set. The dashed line is an asymptote.',
 [P((-7.4,7.6),(-3.4,6.4),step=1,ystep=1,grid=True,yl='p').f(lambda x:1+.35*(x+4)**2,B,a=-7.2,b=-4).f(_g,B,a=-3.95,b=2.805).f(lambda x:.5+1/(x-3),B,a=3.17,b=7.4).pt(-4,1,c=B).hole(-4,4,c=B).hole(1,_g(1),c=B).pt(1,2,c=B).hole(5,1,c=B).dash((3,-3.4),(3,6.4),R)],w=8.4,h=4.6)
