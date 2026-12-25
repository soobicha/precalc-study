q=P((-.4,7.6),(-2.6,5.3),xt=[1,2,3,4,5,6,7],yt=[1,2,3,4]).f(lambda x:1+.5*x,B,a=0,b=2).f(lambda x:2+.4*(x-2)**1.3 if x>=2 else 2,B,a=2,b=5).hole(2,2,c=B).hole(5,2+.4*3**1.3,c=B).f(lambda x:1.2+.25*(x-5)**2,B,a=5,b=7.2).pt(5,1.2,c=B).pt(0,1,c=B)
for a,b,y,c,t in((0,1.5,-.95,G,'yes'),(3,5,-1.5,R,'no'),(5,7,-.95,G,'yes')): q.seg((a,y),(b,y),c,4).pt(a,y,c=c,ms=8).pt(b,y,c=c,ms=8).txt((a+b)/2,y-.5,('$[%g,\\ %g]$: '%(a,b))+t,c=c,fs=12.5)
fig(1,'first','One graph, three intervals. The break at 5 spoils $[3,5]$, because the dot belongs to the other piece. It does not spoil $[5,7]$.',[q],w=8.6,h=4.7)
fig(2,'ends','$y=\\sqrt{x}$ over $[0,4]$. At each end only the side inside the interval counts.',
 [P((-1.2,5.2),(-.6,2.7),step=1,ystep=1).f(lambda x:np.sqrt(x) if x>=0 else np.nan,B,a=0,b=4).pt(0,0,c=B).pt(4,2,'(4, 2)',c=B,dx=8,dy=8).arr((1.15,.62),(.22,.02+.22),R,2).txt(1.2,.42,'from the right',c=R,ha='left').arr((2.75,1.95),(3.75,2.13),R,2).txt(2.7,2.2,'from the left',c=R,ha='right')],w=7,h=3.7)
s=lambda f,t,x=(-3.4,3.4),y=(-3,3),**k:P(x,y,t,nox=True,noy=True).f(f,B,**k)
fig(3,'common','Top: continuous for all real numbers. Bottom: continuous only where they are defined.',
 [s(np.exp,'$e^x$',y=(-1,5)),s(np.sin,'$\\sin x$',x=(-7,7),y=(-2,2)),s(np.cbrt,'$\\sqrt[3]{x}$',y=(-2,2)),s(np.sqrt,'$\\sqrt{x}$: $x\\geq 0$',x=(-1.4,5),y=(-1,3),a=0).pt(0,0,c=B),s(np.log,'$\\ln x$: $x>0$',x=(-1.4,5),y=(-3,2.4),a=.03),s(lambda x:1/x if x else np.nan,'$\\frac{1}{x}$: $x\\neq 0$')],cols=3,w=11,h=6.4,hs=.62)
def line(q,y,t,segs,pts):
    q.arr((-5,y),(5.3,y),K,1.3).txt(-5.3,y,t,ha='right',fs=14)
    for a,b in segs: q.seg((a,y),(b,y),B,4.5)
    for x in range(-4,5): q.seg((x,y-.07),(x,y+.07),K,1).txt(x,y-.33,num(x),fs=11.5)
    for x,o in pts: (q.hole if o else q.pt)(x,y,c=B,ms=9)
q=P((-8.6,5.6),(-.7,2.6),axes=False)
line(q,2,'$\\ln(x^2-4)$',[(-4.9,-2),(2,4.9)],[(-2,1),(2,1)]); line(q,1,'$\\frac{\\sqrt{x+1}}{x-3}$',[(-1,4.9)],[(-1,0),(3,1)]); line(q,0,'$\\frac{1}{e^x-1}$',[(-4.9,4.9)],[(0,1)])
fig(4,'domains','Three domains (blue). An open circle does not belong to the domain, a closed dot does.',[q],w=9,h=3.4)
_a=P((-6.4,6.6),(-4.4,5.4),'(a) $f$',step=2,ystep=2,grid=True).band(-3,1,'#fdf0cc').f(lambda x:1.6*np.sin(x*.9)-.4+.5/(3-x)-.2,B,a=-6.2,b=2.89).f(lambda x:.6-1.2/(x-3)+1.8,B,a=3.18,b=6.3).dash((3,-4.4),(3,5.4),R)
_b=P((-6.4,6.6),(-4.4,5.4),'(b) $g$',step=2,ystep=2,grid=True).band(-3,1,'#fdf0cc').f(lambda x:2+.9*np.sin((x+1)*1.1),B,a=-6.2,b=-1).f(lambda x:-2+.32*(x+1)+.5*np.sin(x+1),B,a=-.9,b=6.3).pt(-1,2,c=B).hole(-1,-2,c=B)
fig(0,'pair','The interval $[-3,\\ 1]$ is shaded. The break of $f$ is outside of it, the break of $g$ is inside.',[_a,_b],h=4.2)
fig(0,'shifted','$e^{x-3}$ is defined everywhere, $\\ln(x-3)$ only for $x>3$.',
 [P((-.8,7.6),(-3.4,4.6),step=1,ystep=1).f(lambda x:np.exp(x-3),B,a=-.7,b=4.5).f(lambda x:np.log(x-3),R,a=3.034,b=7.4).dash((3,-3.4),(3,4.6),K).pt(3,1,'(3, 1)',c=B,dx=-44,dy=8).pt(4,0,c=R).txt(5.35,3.7,'$y=e^{x-3}$',c=B).txt(6.4,.75,'$y=\\ln(x-3)$',c=R,bg=True)],w=7.4,h=4.3)
fig(0,'halfcircle','$y=\\sqrt{9-x^2}$ over $[-3,\\ 3]$: both ends are reached from the inside.',
 [P((-4,4.4),(-.6,3.6),step=1,ystep=1).f(lambda x:np.sqrt(np.maximum(9-x*x,0)),B,a=-3,b=3,n=1200).pt(-3,0,'(−3, 0)',c=B,dx=-22,dy=-22).pt(3,0,'(3, 0)',c=B,dx=-14,dy=-22).arr((-2.55,.75),(-2.93,.2),G,2.2).arr((2.55,.75),(2.93,.2),G,2.2)],w=7,h=3.6)
