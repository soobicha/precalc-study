fig(1,'levels','$y=\\frac{2x^2+3}{x^2+1}$ settles at height 2 on both ends. The dashed line $y=2$ is a horizontal asymptote.',
 [P((-9,9),(-.4,3.5),step=2,ystep=1).f(lambda x:(2*x*x+3)/(x*x+1),B).dash((-9,2),(9,2),R,1.6).txt(-7,1.7,'$y=2$',c=R)],w=8,h=3.7)
fig(2,'cases','(a) Same degree: the quotient $\\frac{6}{3}=2$. (b) Bottom stronger: 0. (c) Top stronger: unbounded, along $y=2x$.',
 [P((-12,12),(-1,4),'(a)',step=4,ystep=1).f(lambda x:(6*x*x-5*x+1)/(3*x*x+4),B).dash((-12,2),(12,2),R,1.5),P((-12,12),(-2,2),'(b)',step=4,ystep=1).f(lambda x:(6*x+1)/(3*x*x+4),B),P((-6,6),(-12,12),'(c)',step=2,ystep=4).f(lambda x:(6*x**3+1)/(3*x*x+4),B).f(lambda x:2*x,R,lw=1.3,ls=(0,(5,4)))],h=3.9)
g=lambda x:np.sqrt(9*x*x+5)/(2*x+1)
fig(3,'root','$y=\\frac{\\sqrt{9x^2+5}}{2x+1}$ has two different ends: $\\frac{3}{2}$ on the right, $-\\frac{3}{2}$ on the left.',
 [P((-9,9),(-5,5),step=2,ystep=1).f(g,B,b=-.51).f(g,B,a=-.49).dash((0,1.5),(9,1.5),R,1.6).dash((-9,-1.5),(0,-1.5),R,1.6).txt(7.2,2.1,'$y=\\frac{3}{2}$',c=R).txt(-7,-.85,'$y=-\\frac{3}{2}$',c=R).dash((-.5,-5),(-.5,5))],w=8,h=4.4)
fig(4,'trig','(a) $\\frac{\\cos x}{x}$: squeezed to 0. (b) $\\frac{3x+\\sin x}{x-4}$: settles at 3. (c) $\\frac{x\\cos x}{x+1}$: swings forever.',
 [P((0,42),(-.5,.5),'(a)',step=10,ystep=.2).f(lambda x:np.cos(x)/x if x>1 else np.nan,B,n=1500).f(lambda x:1/x if x>1 else np.nan,R,lw=1.2).f(lambda x:-1/x if x>1 else np.nan,R,lw=1.2),P((0,62),(0,7),'(b)',step=20,ystep=1).f(lambda x:(3*x+np.sin(x))/(x-4) if x>6 else np.nan,B,n=1500).dash((0,3),(62,3),R,1.5),P((0,42),(-1.4,1.4),'(c)',step=10,ystep=1).f(lambda x:x*np.cos(x)/(x+1),B,n=1500)],h=3.7)
_g=lambda x:2*np.tanh(.55*x)+1.5*np.sin(2.2*x)*np.exp(-x*x/6)
_a=P((-8.6,8.8),(-3.2,3.4),'',step=2,ystep=1).f(_g,B,a=-8.4,b=8.4).dash((-8.4,-2),(0,-2),R).dash((0,2),(8.4,2),R)
fig(0,'two-levels','The far left settles at −2, the far right at 2. The middle does not count.',[_a],w=6.2,h=3.6)
_b=P((-1,31),(-.3,5.4),'',step=5,ystep=1).f(lambda x:3*x*x/(x*x+5),B,a=0,b=30).f(lambda x:3*x/(x+6),G,a=0,b=30).f(lambda x:3+4*np.sin(x)/(x+1),K,a=0,b=30).dash((0,3),(30.5,3),R)
_b.txt(24.5,2.05,'slow',c=G).txt(7.6,2.3,'quick',c=B).txt(5.2,4.6,'swinging',c=K)
fig(0,'three-ways','Three functions with the same limit 3: one quick, one slow, one swinging.',[_b],w=6.4,h=3.6)
_c=P((-4,62),(-.4,3.8),r'(a) $\sqrt{x^2+6x}-x$',step=10,ystep=1).f(lambda x:np.sqrt(x*x+6*x)-x,B,a=0,b=60).dash((0,3),(61,3),R)
_d=P((-26,420),(-.8,7.8),r'(b) $\sqrt{50+x}-\sqrt{x}$',step=100,ystep=1).f(lambda x:np.sqrt(50+x)-np.sqrt(x),B,a=0,b=410)
fig(0,'roots','Both are differences of two huge numbers. The first settles at 3, the second at 0.',[_c,_d],h=3.8)
def _r(x):
    return np.nan
_l=lambda x:1-1.6/(x+2)**2*1.0
_a=P((-9.4,10.8),(-6,8.4),'',step=2,ystep=2).f(lambda x:1+2/(x+2),B,a=-9.2,b=-2.29).f(lambda x:-2.6+4/(x+2)+4/(3-x),B,a=-1.6,b=2.6).f(lambda x:-2+5/(x-3),B,a=3.49,b=10.4).dash((-9.2,1),(-2,1),R).dash((3,-2),(10.4,-2),R).dash((-2,-6),(-2,8.2),V).dash((3,-6),(3,8.2),V).txt(-8.2,1.7,'y = 1',c=R).txt(8.8,-2.9,'y = −2',c=R)
fig(0,'read-ends','Only the far left (height 1) and the far right (height −2) decide the limits at infinity.',[_a],w=6.4,h=4.2)
