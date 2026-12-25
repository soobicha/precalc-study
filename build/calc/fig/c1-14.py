def a(t,f): return P((-.6,4.6),(-6,6),t,xt=[2],noy=True).f(f,B,b=1.97).f(f,B,a=2.03).dash((2,-6),(2,6),R)
fig(1,'four','The four pictures at an asymptote $x=2$. (a) $\\infty$ on both sides. (b) $-\\infty$ on both sides. (c) and (d) The sides differ.',
 [a('(a) up, up',lambda x:1/(x-2)**2),a('(b) down, down',lambda x:-1/(x-2)**2),a('(c) down, up',lambda x:1/(x-2)),a('(d) up, down',lambda x:-1/(x-2))],w=13,h=3.5)
fig(2,'signs','Signs of $f(x)=\\frac{x-5}{x-2}$ close to 2. The top stays near −3. The bottom changes its sign.',
 [table([['','left of 2: $x=1.99$','right of 2: $x=2.01$'],['top $x-5$','−3.01','−2.99'],['bottom $x-2$','−0.01','+0.01'],['quotient','+301','−299'],['so','$\\infty$','$-\\infty$']],hl={(1,1):R,(1,2):R,(2,1):R,(2,2):G,(3,1):G,(3,2):R,(4,1):G,(4,2):R})],w=8.6,h=3.3)
q=P((-3.05,-2.95),(-1,1.6),axes=False).arr((-3.045,0),(-2.953,0),K,1.4)
for x,t,c in((-3.01,'−3.01',R),(-3,'−3',K),(-2.99,'−2.99',G)): q.pt(x,0,c=c).txt(x,-.42,t,c=c)
q.txt(-3.027,-.42,'left: smaller',c=R).txt(-2.971,-.42,'right: larger',c=G).txt(-3.022,.65,'$x+3$ is negative',c=R).txt(-2.978,.65,'$x+3$ is positive',c=G).dash((-3,-.15),(-3,1.3))
fig(3,'left','Left of −3 are the smaller numbers, such as −3.01. There $x+3$ is negative.',[q],w=8.6,h=2.2)
fig(4,'trig','(a) $y=\\frac{1}{1-\\cos x}$: the bottom is never negative. (b) $y=\\frac{x-4}{\\sin x}$: the bottom changes its sign at 0.',
 [P((-3,3),(-3,24),'(a)',step=1,ystep=5).f(lambda x:1/(1-np.cos(x)) if abs(x)>.05 else np.nan,B,b=-.05).f(lambda x:1/(1-np.cos(x)) if abs(x)>.05 else np.nan,B,a=.05),P((-2.4,2.4),(-40,40),'(b)',step=1,ystep=20).f(lambda x:(x-4)/np.sin(x),B,b=-.02).f(lambda x:(x-4)/np.sin(x),B,a=.02)],h=4.1)
_a=P((-3.4,5.4),(-9,9),'(a) $x=1$ is vertical',step=1,ystep=3).f(lambda x:2/(x-1),B,a=-3.2,b=.777).f(lambda x:2/(x-1),B,a=1.223,b=5.2).dash((1,-9),(1,9),R)
_b=P((-.6,21),(-.4,6.2),'(b) $y=3$ is horizontal',step=5,ystep=1).f(lambda x:3+5*np.sin(1.6*x)/(x+1.6),B,a=0,b=20.5).dash((0,3),(20.5,3),R)
fig(0,'both-asym','The outputs run along a vertical asymptote. They settle at a horizontal one, and may cross it.',[_a,_b],h=4.2)
_f=lambda x:(x+2)/(x*x-9)
_a=P((-7.4,7.6),(-4.4,4.4),'',step=1,ystep=1).f(_f,B,a=-7.2,b=-3.04).f(_f,B,a=-2.955,b=2.8).f(_f,B,a=3.18,b=7.3).dash((-3,-4.4),(-3,4.4),R).dash((3,-4.4),(3,4.4),R).pt(-2,0,'(−2, 0)',dx=8,dy=10)
fig(0,'two-asym','One factor changes its sign at each asymptote: down and up at −3, down and up at 3.',[_a],w=6.2,h=4.2)
