from numpy import *
f=lambda x,y:5-x*x-y*y/2
def S(t,w,r,tan_,c): return S3((-2,2),(-2,2),(0,5),t,view=(-50,20)).surf(f,al=.5,n=26).face3(w,D,D,1,.15).cur(r,-2,2,c,3.4,lift=9).cur(tan_,-1.1,1.1,K,2.4,lift=9).pt(1,1,3.5,None,c=K,lift=9)
fig(1,'slices','One point, two slopes. Left: only $x$ moves. Right: only $y$ moves.',[S('slope $\\partial f/\\partial x=-2$',[(-2,1,0),(2,1,0),(2,1,5),(-2,1,5)],lambda t:(t,1,f(t,1)),lambda t:(1+t*.65,1,3.5-2*t*.65),R),S('slope $\\partial f/\\partial y=-1$',[(1,-2,0),(1,2,0),(1,2,5),(1,-2,5)],lambda t:(1,t,f(1,t)),lambda t:(1,1+t*.85,3.5-t*.85),G)],w=11,h=4.6)
fig(2,'nudge','The nudge $h$ goes into the first input or into the second one.',[P((-.4,4.2),(-.4,3),None,eq=True,xt=[],yt=[]).pt(1.2,.9,'$(a,\\,b)$',dx=-8,dy=-10).arr((1.2,.9),(2.7,.9),R,2.8).arr((1.2,.9),(1.2,2.3),G,2.8).pt(2.7,.9,'$(a+h,\\,b)$',c=R,dy=-12,dx=-8,ha='left').pt(1.2,2.3,'$(a,\\,b+h)$',c=G,dx=10,dy=6).txt(1.95,1.1,'$h$',c=R,fs=16).txt(1.02,1.6,'$h$',c=G,fs=16)],w=6,h=4.2)
t=P((0,12),(0,6.4),None,axes=False)
def bx(x,y,s,c): t.rect(x-1.15,y-.42,2.3,.84,fc='white',ec=c,lw=1.8).txt(x,y,s,c=c,fs=16)
bx(6,5.8,'$x^3y^2$',K); bx(3,3.3,'$3x^2y^2$',R); bx(9,3.3,'$2x^3y$',G); bx(1.4,.6,'$6xy^2$',R); bx(4.6,.6,'$6x^2y$',O); bx(7.4,.6,'$6x^2y$',O); bx(10.6,.6,'$2x^3$',G)
for a,b,s,c in(((5,5.35),(3.4,3.75),'$\\partial/\\partial x$',R),((7,5.35),(8.6,3.75),'$\\partial/\\partial y$',G),((2.6,2.85),(1.6,1.05),'$\\partial/\\partial x$',R),((3.4,2.85),(4.4,1.05),'$\\partial/\\partial y$',G),((8.6,2.85),(7.6,1.05),'$\\partial/\\partial x$',R),((9.4,2.85),(10.4,1.05),'$\\partial/\\partial y$',G)):
    t.arr(a,b,c,1.8).txt((a[0]+b[0])/2+(.75 if b[0]>a[0] else -.75),(a[1]+b[1])/2+.05,s,c=c,fs=13)
fig(3,'tree','Both ways to the middle give the same result.',[t],w=8.6,h=4.6)
