from numpy import *
sf=lambda t,s:(t*t-s*s,t*s,t*s*s-s*t*t)
s=S3((-1.8,1.8),(0,2.2),(-1.6,1.6),None,view=(-60,24),scale=(1,1,.8)).psurf(sf,(.4,1.45),(.4,1.45),c='#9cc3e6',n=26,al=.85,mesh=2).cur(lambda t:sf(t,1),.4,1.45,R,3,lift=.1).cur(lambda t:sf(1,t),.4,1.45,G,3,lift=.1).arr3((0,1,0),(1.0,1.5,-.5),R,3.4,t='$\\partial\\vec v/\\partial t$',lift=9,dx=8,dy=-10).arr3((0,1,0),(-1.0,1.5,.5),G,3.4,t='$\\partial\\vec v/\\partial s$',lift=9,dx=-10,dy=10).pt(0,1,0,None,lift=10)
fig(1,'patch','Two tangent arrows at the point (0, 1, 0), drawn at half length.',[s],w=7,h=5.2)
F=lambda x,y:(x*y,y*y-x*x)
a=P((0,5.2),(0,5.2),'in the field',eq=True,step=1).arr((1,2),(3,5),B,3).arr((1.4,2),(1.4+2.8,2+2.04),O,3).pt(1,2,'(1, 2)',c=B,dx=-6,dy=-12).pt(1.4,2,'(1.4, 2)',c=O,dx=8,dy=-12)
b=P((-.3,3.9),(-.3,3.9),'moved to one start',eq=True,step=1).arr((0,0),(2,3),B,3,t='$(2,3)$',at=1,dx=-14,dy=10).arr((0,0),(2.8,2.04),O,3,t='$(2.8,2.04)$',at=1,dx=22,dy=-8).arr((2,3),(2.8,2.04),R,3).txt(2.85,2.75,'change',c=R,fs=14)
fig(2,'change','A step to the right changes the arrow: more to the right, less up.',[a,b],w=10,h=4.6)
G_=[('$x+y$',lambda x,y:x+y,(-4,4)),('$x-y$',lambda x,y:x-y,(-4,4)),('$x^2+y^2$',lambda x,y:x*x+y*y,(0,8)),('$\\sin x$',lambda x,y:sin(2.4*x),(-3,3)),('$\\sin x+\\sin y$',lambda x,y:sin(2.4*x)+sin(2.4*y),(-3.5,3.5)),('$|x+y|$',lambda x,y:abs(x+y),(0,4.5))]
fig(3,'gallery','Six formulas and their surfaces.',[S3((-2,2),(-2,2),z,t,ticks=False,view=(-60,26)).surf(f,n=32) for t,f,z in G_],cols=3,w=12,h=7,hs=.12,ws=.05)
