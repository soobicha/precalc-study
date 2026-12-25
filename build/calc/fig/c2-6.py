q=lambda t:P((-1.4,2.3),(-1.3,3.4),t,step=1,ystep=1)
fig(1,'idea','At $x=1$ the slope of $y=x^n$ is $n$: 1, 2 and 3.',[q(f'${s}$: slope {n} at 1').f(lambda x,n=n:x**n,K).tan(lambda x,n=n:x**n,1,c,half=.62 if n>1 else .8,lw=2.6).pt(1,1,ms=6) for n,s,c in((1,'y=x',B),(2,'y=x^2',R),(3,'y=x^3',G))],h=4)
fig(2,'square','The side grows from $x$ to $x+h$. Added area: $2\\cdot xh+h^2$.',
 [P((-.7,6),(-.5,5.7),axes=False,eq=True).rect(0,0,4,4,'#e8e8e8',K).rect(4,0,.9,4,'#d6e4f5',B).rect(0,4,4,.9,'#d6e4f5',B).rect(4,4,.9,.9,'#f6d5cf',R).txt(2,2,'$x^2$',fs=17).txt(4.45,2,'$xh$',c=B).txt(2,4.45,'$xh$',c=B).txt(4.45,4.45,'$h^2$',c=R).txt(2,-.28,'$x$').txt(4.45,-.28,'$h$',c=B).txt(-.3,2,'$x$').txt(-.3,4.45,'$h$',c=B)],w=5,h=4.4)
s=lambda x:np.sqrt(x) if x>=0 else np.nan
fig(3,'root','$y=\\sqrt{x}$ is steep near 0 and gets flatter. The slope is $\\frac{1}{2\\sqrt{x}}$.',[P((-.4,8.6),(-.3,3.6),step=1,ystep=1).f(s,K,a=0,b=8.4,n=2000).tan(s,4,R,half=2.4).tan(s,1,B,half=.95).pt(1,1).pt(4,2).txt(1.35,.72,'slope $\\frac{1}{2}$',c=B,ha='left').txt(4.4,1.65,'slope $\\frac{1}{4}$',c=R,ha='left')],w=7,h=3.7)
v=lambda t:P((-3.2,3.6),(-.8,7),t,step=1,ystep=1)
fig(4,'versus','Powers and exponentials are different families. (a) The base varies: power rule. (b) The exponent varies: another rule, still to come.',[v('(a) $y=x^2$, slope at 0: 0').f(lambda x:x*x,G).tan(lambda x:x*x,0,R,half=1).pt(0,0),v('(b) $y=2^x$, slope at 0: about 0.69').f(lambda x:2.0**x,B).tan(lambda x:2.0**x,0,R,half=1.1).pt(0,1)],h=4)
_a=P((-.4,9.6),(-.3,5.4),'',axes=False)
def _iso(x,y,z): return (x+.45*z,y+.45*z)
def _face(p,ps,c,a=.35):
    import numpy as _n
    q=[_iso(*t) for t in ps]; p.ax.fill([t[0] for t in q],[t[1] for t in q],fc=c,ec='#333',alpha=a,lw=1.2) if hasattr(p,'ax') else None
def _poly(ps,c,lw=1.6):
    q=[_iso(*t) for t in ps]
    for u,v in zip(q,q[1:]+q[:1]): _a.seg(u,v,c,lw)
_poly([(0,0,0),(3,0,0),(3,3,0),(0,3,0)],B); _poly([(3,0,0),(3,0,3),(3,3,3),(3,3,0)],B); _poly([(0,3,0),(3,3,0),(3,3,3),(0,3,3)],B)
_poly([(3.35,0,0),(3.7,0,0),(3.7,3,0),(3.35,3,0)],G); _poly([(3.7,0,0),(3.7,0,3),(3.7,3,3),(3.7,3,0)],G)
_poly([(0,3.35,0),(3,3.35,0),(3,3.7,0),(0,3.7,0)],O); _poly([(0,3.7,0),(3,3.7,0),(3,3.7,3),(0,3.7,3)],O)
_a.txt(1.5,-.22,'x',fs=14).txt(3.55,-.22,'h',c=G,fs=14).txt(-.25,1.5,'x',fs=14).txt(-.25,3.52,'h',c=O,fs=14)
_a.txt(7.7,4.4,r'3 slabs: $x^2h$ each',c=G,fs=14).txt(7.7,3.5,'(right, top, front)',fs=12).txt(7.7,2.4,r'3 thin bars: $xh^2$ each',fs=14).txt(7.7,1.3,r'1 tiny cube: $h^3$',fs=14)
fig(0,'cube',r'The slabs on the right and on top; the third one, in front, is left out of the drawing.',[_a],w=8.4,h=4.4)
_b=P((-4.7,4.7),(-1.3,1.9),'',axes=False).seg((-4.6,0),(4.6,0),K,1.6)
for _i in range(-4,5): _b.seg((_i,-.09),(_i,.09),K,1.4).txt(_i,-.42,str(_i).replace('-','−'),fs=13)
for _u,_v,_c,_t in [(3,2,B,r'$x^3\to3x^2$'),(1,0,G,r'$x^1\to1x^0$'),(-3,-4,R,r'$x^{-3}\to-3x^{-4}$')]: _b.arr((_u,.32),(_v,.32),_c,2.2).txt((_u+_v)/2,.85,_t,c=_c,fs=13)
_b.arr((.5,-.75),(-.5,-.75),O,2.2).txt(0,-1.12,r'$x^{1/2}\to\frac{1}{2}x^{-1/2}$',c=O,fs=13)
fig(0,'line','The new exponent is always one step to the left.',[_b],w=8.4,h=2.9)
_c=P((-2,2.2),(-3.4,3.6),r'(a) $y=x^3$',step=1,ystep=1).f(lambda x:x**3,B,a=-1.48,b=1.5)
for _t in (-1,0,1): _c.f(lambda x,t=_t:t**3+3*t*t*(x-t),R,a=_t-.55,b=_t+.55,lw=2.2).pt(_t,_t**3,'')
_d=P((-2,2.2),(-1.2,5.8),r'(b) the slopes: $y=3x^2$',step=1,ystep=1).f(lambda x:3*x*x,G,a=-1.36,b=1.36).pt(-1,3,'(−1, 3)',dx=-52,dy=0).pt(0,0,'').pt(1,3,'(1, 3)',dx=8,dy=-4)
fig(0,'pairs','Slopes 3, 0, 3 on the left are heights 3, 0, 3 on the right.',[_c,_d],h=4)
