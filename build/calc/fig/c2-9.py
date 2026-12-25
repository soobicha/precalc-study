T=[(np.pi/2,'$\\frac{\\pi}{2}$'),(np.pi,'$\\pi$'),(1.5*np.pi,'$\\frac{3\\pi}{2}$'),(2*np.pi,'$2\\pi$')]
def two(f,g,n1,n2,ms):
    a=P((-.7,7),(-1.5,1.6),n1,xt=T,ystep=1).f(f,B,a=-.3,b=6.8); b=P((-.7,7),(-1.5,1.6),n2,xt=T,ystep=1).f(g,G,a=-.3,b=6.8)
    for x,m in ms: a.tan(f,x,R,half=.55 if m else .6,lw=2.8).txt(x+(.12 if m else 0),f(x)+(.42 if f(x)>=0 else -.42) if not m else f(x)+(-.45 if m>0 else .45),num(m),c=R,ha='left' if m else 'center' if x>.1 else 'left',fs=12.5); b.pt(x,m,num(m),c=R,dx=9,dy=9)
    return [a,b]
fig(1,'idea','The slopes of the sine curve (top) are the heights of the cosine curve (bottom).',two(np.sin,np.cos,'$y=\\sin x$ and its slopes','$y=\\cos x$: the slopes as heights',[(0,1),(np.pi/2,0),(np.pi,-1),(1.5*np.pi,0),(2*np.pi,1)]),cols=1,w=7.2,h=6,hs=.62)
t=np.radians(40);c,s=np.cos(t),np.sin(t)
fig(2,'circle','The point moves at right angles to the radius with speed 1. Upward it moves by $\\cos x$, and to the left by $\\sin x$.',
 [P((-1.3,1.75),(-1.25,1.7),axes=False,eq=True).par(np.cos,np.sin,0,2*np.pi,D,1.4).arr((-1.25,0),(1.6,0),K,1).arr((0,-1.2),(0,1.65),K,1).seg((0,0),(c,s),K,2).seg((c,0),(c,s),G,1.6,'--').seg((0,0),(c,0),B,3).par(lambda u:.24*np.cos(u),lambda u:.24*np.sin(u),0,t,K,1.2).txt(.35,.12,'$x$').txt(c/2,-.13,'$\\cos x$',c=B).txt(c+.05,s/2,'$\\sin x$',c=G,ha='left').arr((c,s),(c-s,s+c),R,2.6).arr((c,s),(c,s+c),B,2).arr((c,s+c),(c-s,s+c),G,2).txt(c+.05,s+c/2,'up: $\\cos x$',c=B,ha='left').txt(c-s/2,s+c+.12,'left: $\\sin x$',c=G).txt(.22,.98,'1',c=R)],w=5.6,h=5)
fig(3,'cosine','The cosine starts level and falls. Its slopes are the heights of $-\\sin x$.',two(np.cos,lambda x:-np.sin(x),'$y=\\cos x$ and its slopes','$y=-\\sin x$: the slopes as heights',[(0,0),(np.pi/2,-1),(np.pi,0),(1.5*np.pi,1),(2*np.pi,0)]),cols=1,w=7.2,h=6,hs=.62)
e=np.exp
p=P((-2.6,2.3),(-.5,5.4),step=1,ystep=1).f(e,B)
for h_,c_,hw in((.5,G,.95),(1,R,.8),(3,O,.5)): p.tan(e,np.log(h_),c_,half=hw,lw=2.6).pt(np.log(h_),h_)
p.txt(-1.0,.95,'slope 0.5',c=G,ha='right').txt(.2,.75,'slope 1',c=R,ha='left').txt(1.25,2.8,'slope 3',c=O,ha='left')
fig(4,'expo','On $y=e^x$ the slope at every point is the height of that point.',[p],w=6.4,h=4.4)
l=lambda x:np.log(x) if x>0 else np.nan
q=P((-.4,6),(-2.4,2.3),step=1,ystep=1).f(l,B,a=.09,b=5.9,n=1500)
for a,c_,hw in((1,R,.75),(2,G,1),(4,O,1.3)): q.tan(l,a,c_,half=hw,lw=2.6).pt(a,np.log(a))
q.txt(1.25,-.35,'slope 1',c=R,ha='left').txt(2.3,.45,'slope $\\frac{1}{2}$',c=G,ha='left').txt(4.3,1.1,'slope $\\frac{1}{4}$',c=O,ha='left')
fig(5,'ln','On $y=\\ln x$ the slope at $x$ is $\\frac{1}{x}$.',[q],w=6.8,h=4)
def _tn(t,a,c,s):
    p=P((-1.5,1.6),(-.3,3.6),t,step=1,ystep=1).f(lambda x:a**x,B,a=-1.4,b=min(1.5,np.log(3.4)/np.log(a))).f(lambda x:1+np.log(a)*x,R,a=-1.05,b=1.2,lw=2).pt(0,1,'')
    return p.txt(.72,.42,s,c=R,fs=13)
fig(0,'bases','The slope at 0 grows with the base. For $e$ it is exactly 1.',[_tn('$y=2^x$',2,B,'slope 0.69'),_tn('$y=e^x$',np.e,B,'slope 1'),_tn('$y=3^x$',3,B,'slope 1.10')],w=10,h=3.7)
_m=P((-2.4,5),(-2.4,5),'',step=1,ystep=1,eq=True).f(lambda x:np.exp(x),B,a=-2.3,b=1.57).f(lambda x:np.log(x),G,a=.1,b=4.8).f(lambda x:x,'#9aa0a8',a=-2.2,b=4.7,lw=1.4)
_e=np.e
_m.f(lambda x:_e+_e*(x-1),R,a=.45,b=1.65,lw=2).f(lambda x:1+(x-_e)/_e,R,a=1.3,b=4.4,lw=2).pt(1,_e,r'$(1,\,e)$',dx=-58,dy=2).pt(_e,1,r'$(e,\,1)$',dx=2,dy=-24).dash((1,_e),(_e,1),K).txt(2.35,4.5,r'slope $e$',c=R,fs=13).txt(4.35,1.95,r'slope $\frac{1}{e}$',c=R,fs=13).txt(-1.4,.75,r'$y=e^x$',c=B,fs=13).txt(1.1,-1.3,r'$y=\ln x$',c=G,fs=13)
fig(0,'mirror','In the mirror image across and up change places. The slope is turned over.',[_m],w=5.6,h=5.4)
