q=lambda t:P((-1.4,2.3),(-1.3,3.4),t,step=1,ystep=1)
fig(1,'idea','At $x=1$ the slope of $y=x^n$ is $n$: 1, 2 and 3.',[q(f'${s}$: slope {n} at 1').f(lambda x,n=n:x**n,K).tan(lambda x,n=n:x**n,1,c,half=.62 if n>1 else .8,lw=2.6).pt(1,1,ms=6) for n,s,c in((1,'y=x',B),(2,'y=x^2',R),(3,'y=x^3',G))],h=4)
fig(2,'square','The side grows from $x$ to $x+h$. Added area: $2\\cdot xh+h^2$.',
 [P((-.7,6),(-.5,5.7),axes=False,eq=True).rect(0,0,4,4,'#e8e8e8',K).rect(4,0,.9,4,'#d6e4f5',B).rect(0,4,4,.9,'#d6e4f5',B).rect(4,4,.9,.9,'#f6d5cf',R).txt(2,2,'$x^2$',fs=17).txt(4.45,2,'$xh$',c=B).txt(2,4.45,'$xh$',c=B).txt(4.45,4.45,'$h^2$',c=R).txt(2,-.28,'$x$').txt(4.45,-.28,'$h$',c=B).txt(-.3,2,'$x$').txt(-.3,4.45,'$h$',c=B)],w=5,h=4.4)
s=lambda x:np.sqrt(x) if x>=0 else np.nan
fig(3,'root','$y=\\sqrt{x}$ is steep near 0 and gets flatter. The slope is $\\frac{1}{2\\sqrt{x}}$.',[P((-.4,8.6),(-.3,3.6),step=1,ystep=1).f(s,K,a=0,b=8.4,n=2000).tan(s,4,R,half=2.4).tan(s,1,B,half=.95).pt(1,1).pt(4,2).txt(1.35,.72,'slope $\\frac{1}{2}$',c=B,ha='left').txt(4.4,1.65,'slope $\\frac{1}{4}$',c=R,ha='left')],w=7,h=3.7)
v=lambda t:P((-3.2,3.6),(-.8,7),t,step=1,ystep=1)
fig(4,'versus','Powers and exponentials are different families. (a) The base varies: power rule. (b) The exponent varies: another rule, still to come.',[v('(a) $y=x^2$, slope at 0: 0').f(lambda x:x*x,G).tan(lambda x:x*x,0,R,half=1).pt(0,0),v('(b) $y=2^x$, slope at 0: about 0.69').f(lambda x:2.0**x,B).tan(lambda x:2.0**x,0,R,half=1.1).pt(0,1)],h=4)
