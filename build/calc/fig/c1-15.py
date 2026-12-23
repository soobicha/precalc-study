fig(1,'levels','$y=\\frac{2x^2+3}{x^2+1}$ settles at height 2 on both ends. The dashed line $y=2$ is a horizontal asymptote.',
 [P((-9,9),(-.4,3.5),step=2,ystep=1).f(lambda x:(2*x*x+3)/(x*x+1),B).dash((-9,2),(9,2),R,1.6).txt(-7,1.7,'$y=2$',c=R)],w=8,h=3.7)
fig(2,'cases','(a) Same degree: the quotient $\\frac{6}{3}=2$. (b) Bottom stronger: 0. (c) Top stronger: unbounded, along $y=2x$.',
 [P((-12,12),(-1,4),'(a)',step=4,ystep=1).f(lambda x:(6*x*x-5*x+1)/(3*x*x+4),B).dash((-12,2),(12,2),R,1.5),P((-12,12),(-2,2),'(b)',step=4,ystep=1).f(lambda x:(6*x+1)/(3*x*x+4),B),P((-6,6),(-12,12),'(c)',step=2,ystep=4).f(lambda x:(6*x**3+1)/(3*x*x+4),B).f(lambda x:2*x,R,lw=1.3,ls=(0,(5,4)))],h=3.9)
g=lambda x:np.sqrt(9*x*x+5)/(2*x+1)
fig(3,'root','$y=\\frac{\\sqrt{9x^2+5}}{2x+1}$ has two different ends: $\\frac{3}{2}$ on the right, $-\\frac{3}{2}$ on the left.',
 [P((-9,9),(-5,5),step=2,ystep=1).f(g,B,b=-.51).f(g,B,a=-.49).dash((0,1.5),(9,1.5),R,1.6).dash((-9,-1.5),(0,-1.5),R,1.6).txt(7.2,2.1,'$y=\\frac{3}{2}$',c=R).txt(-7,-.85,'$y=-\\frac{3}{2}$',c=R).dash((-.5,-5),(-.5,5))],w=8,h=4.4)
fig(4,'trig','(a) $\\frac{\\cos x}{x}$: squeezed to 0. (b) $\\frac{3x+\\sin x}{x-4}$: settles at 3. (c) $\\frac{x\\cos x}{x+1}$: swings forever.',
 [P((0,42),(-.5,.5),'(a)',step=10,ystep=.2).f(lambda x:np.cos(x)/x if x>1 else np.nan,B,n=1500).f(lambda x:1/x if x>1 else np.nan,R,lw=1.2).f(lambda x:-1/x if x>1 else np.nan,R,lw=1.2),P((0,62),(0,7),'(b)',step=20,ystep=1).f(lambda x:(3*x+np.sin(x))/(x-4) if x>6 else np.nan,B,n=1500).dash((0,3),(62,3),R,1.5),P((0,42),(-1.4,1.4),'(c)',step=10,ystep=1).f(lambda x:x*np.cos(x)/(x+1),B,n=1500)],h=3.7)
