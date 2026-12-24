from numpy import *
sp=lambda t,p,k=1:(k*sin(p)*cos(t),k*sin(p)*sin(t),k*cos(p)); s=S3((-1.7,1.7),(-1.7,1.7),(-1.6,1.6),'closed: outward',box=False,view=(-40,18),scale=(1,1,.94)).psurf(sp,(0,2*pi),(0,pi),c='#9cc3e6',n=(40,24),al=.9)
for p in(.03,pi/3,2*pi/3,pi-.03):
    for t in(arange(0,2*pi,pi/3) if .1<p<3 else [0]): s.arr3(sp(t,p),sp(t,p,1.55),R,2.6,lift=.02)
f=lambda x,y:1-x*x-y*y; q=S3((-1.3,1.3),(-1.3,1.3),(0,2),'a cap: upward',box=False,view=(-40,24),scale=(1,1,.8)).psurf(lambda r,t:(r*cos(t),r*sin(t),1-r*r),(0,1),(0,2*pi),c='#f0c088',n=(16,40),al=.92).face3([(cos(t),sin(t),0) for t in linspace(0,2*pi,60)],fc='#cfd8df',ec=D,lw=1.4,lift=-4)
for r in(0,.62):
    for t in(arange(0,2*pi,pi/3) if r else [0]): x,y=r*cos(t),r*sin(t); N=array((2*x,2*y,1))/sqrt(4*r*r+1)*.65; q.arr3((x,y,f(x,y)),(x+N[0],y+N[1],f(x,y)+N[2]),R,2.6,lift=.02)
fig(1,'outward','Closed surface: outward. Open surface: say which side.',[s,q],w=9.6,h=4.7)
