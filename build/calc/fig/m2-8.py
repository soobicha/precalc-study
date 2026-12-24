from numpy import *
X=lambda t:2*sin(t); Y=lambda t:2*t*cos(t/3)
fig(1,'wiggle','The point at $t=2$ and its velocity.',[P((-2.7,2.9),(-2.4,4.6),None,eq=True,step=1).par(X,Y,-1.2,4.4,B,2.8).arr((X(2),Y(2)),(X(2)-.83*1.3,Y(2)+.75*1.3),R,3.2).pt(X(2),Y(2),'$t=2$',dx=10,dy=-6).pt(0,0,'$t=0$',dx=10,dy=-10)],w=5,h=5.4)
f=lambda x,y:x*x/2+y*y
x0,y0=2,1.2; g=array((x0,2*y0)); u=g/linalg.norm(g); w=array((u[1],-u[0]))
fig(2,'cancel','The velocity runs along the contour line. The dot product with the gradient is 0.',[cmap(P((-.3,4.4),(-.4,3.2),None,eq=True,xt=[],yt=[]),f,[1,2,f(x0,y0),5,7,9],lab=False,lw=1.7).arr((x0,y0),tuple(array((x0,y0))+u*1.3),R,3,t='$\\nabla f$',at=1,dx=12,dy=6).arr((x0,y0),tuple(array((x0,y0))+w*1.3),B,3,t='$\\vec v$',at=1,dx=12,dy=-6).pt(x0,y0,None)],w=5.8,h=4.6)
T=lambda t,s:((3+cos(s))*cos(t),(3+cos(s))*sin(t),sin(s))
fig(3,'torus','Two tangent arrows on top of the tube.',[S3((-4,4),(-4,4),(-1.6,1.6),None,box='axes',ticks=False,scale=(1,1,.4),view=(-150,32)).psurf(T,(0,2*pi),(0,2*pi),c='#9cc3e6',n=(56,26),al=.9).cur(lambda t:T(t,pi/2),0,2*pi,R,1.8,lift=.1).cur(lambda s:T(pi/2,s),0,2*pi,G,1.8,lift=.1).arr3((0,3,1),(-3,3,1),R,3.4,t='$(-3,0,0)$',lift=9,dx=4,dy=12).arr3((0,3,1),(0,2,1),G,3.4,t='$(0,-1,0)$',lift=9,dx=8,dy=12).pt(0,3,1,None,lift=10)],w=7.4,h=4.6)
