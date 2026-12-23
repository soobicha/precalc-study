H=np.pi/2; tq=[(-H,'$-\\frac{\\pi}{2}$'),(np.pi/4,'$\\frac{\\pi}{4}$'),(H,'$\\frac{\\pi}{2}$'),(np.pi,'$\\pi$'),(1.5*np.pi,'$\\frac{3\\pi}{2}$')]
f=np.tan
p=P((-2.1,5),(-3.6,3.8),xt=tq,ystep=1).f(f,B,a=-1.3,b=1.3).f(f,B,a=np.pi-1.3,b=np.pi+1.3)
for v in(-H,H,1.5*np.pi): p.dash((v,-3.5),(v,3.6))
p.tan(f,0,R,half=.75).tan(f,np.pi/4,O,half=.42).pt(0,0).pt(np.pi/4,1).txt(.12,-1.25,'slope 1',c=R,ha='left',fs=12).txt(1.68,1.0,'slope 2',c=O,ha='left',fs=12)
fig(1,'idea','$y=\\tan x$ climbs on every branch. Its slope is $\\frac{1}{\\cos^2 x}$: 1 at 0, and 2 at $\\frac{\\pi}{4}$.',[p],w=6.8,h=4)
s=lambda x:1/np.cos(x);c=lambda x:1/np.sin(x)
a=P((-2,2),(-.6,4),'$y=\\sec x$',xt=[(-H,'$-\\frac{\\pi}{2}$'),(H,'$\\frac{\\pi}{2}$')],ystep=1).f(s,B,a=-1.3,b=1.3).dash((-H,0),(-H,3.9)).dash((H,0),(H,3.9)).tan(s,-.8,R,half=.4).tan(s,.8,G,half=.4).tan(s,0,O,half=.5).txt(-.62,2.3,'falls',c=R,fs=12,ha='right',).txt(.62,2.3,'climbs',c=G,fs=12)
b=P((-.5,3.6),(-.6,4),'$y=\\csc x$',xt=[(H,'$\\frac{\\pi}{2}$'),(np.pi,'$\\pi$')],ystep=1).f(c,B,a=.26,b=np.pi-.26).dash((np.pi,0),(np.pi,3.9)).tan(c,H-.8,R,half=.4).tan(c,H+.8,G,half=.4).tan(c,H,O,half=.5).txt(1.15,2.3,'falls',c=R,fs=12).txt(2.0,2.3,'climbs',c=G,fs=12)
fig(2,'sec','The signs fit: $\\sec x$ falls left of 0 and climbs right of it; $\\csc x$ falls between 0 and $\\frac{\\pi}{2}$.',[a,b],cols=2,w=8.4,h=3.5)
fig(3,'pairs','Swap every function for its “co” partner and put a minus in front.',[table([['no minus','with “co”: minus'],['$\\sin x\\to\\cos x$','$\\cos x\\to-\\sin x$'],['$\\tan x\\to\\sec^2x$','$\\cot x\\to-\\csc^2x$'],['$\\sec x\\to\\sec x\\,\\tan x$','$\\csc x\\to-\\csc x\\,\\cot x$']],hl={(1,1):R,(2,1):R,(3,1):R},fs=15)],w=6.4,h=2.6)
