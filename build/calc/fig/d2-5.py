f=lambda u:.4+2.6*(u/4)**1.7
q=P((0,4.9),(0,3.7),xl='u',yl='v',xt=[(4,'$u$')],yt=[(3,'$v$')])
import numpy as np
U=np.linspace(0,4,60)
q.poly([(u,f(u)) for u in U]+[(0,3)],'#cfe2f5',None).poly([(u,f(u)) for u in U]+[(4,0),(0,0)],'#fbe3cd',None).rect(0,0,4,3,None,K,2).f(f,K,0,4,lw=3).txt(1.35,2.05,r'$\int u\,dv$',c=B,fs=19).txt(2.9,.6,r'$\int v\,du$',c=O,fs=19).pt(4,3,None,ms=8)
fig(1,'rect','The rectangle $u\\cdot v$ consists of two areas.',[q],w=6.2,h=3.9)
q=P((0,12),(0,6.6),axes=False)
for x,y,t,c,fc in((3,5.3,r'$I=\int e^x\sin x\,dx$',B,'#cfe2f5'),(9,3.4,r'$-e^x\cos x+\int e^x\cos x\,dx$',O,'#fbe3cd'),(3,1.4,r'$e^x\sin x-I$',G,'#d9ead9')): w={3:4.4,9:5.4}[x]; q.rect(x-w/2,y-.6,w,1.2,fc,c).txt(x,y,t,fs=16)
q.arr((5.3,5.1),(7.6,4.15),K,2.2).txt(7.2,5.05,'round 1',fs=13).arr((7.6,2.7),(5.35,1.6),K,2.2).txt(7.2,1.75,'round 2',fs=13).arr((2.2,2.1),(2.2,4.6),R,2.4).txt(2.05,3.35,'$I$ is back,\nwith a minus',c=R,ha='right',fs=13)
fig(2,'loop','After two rounds the integral comes back. Then solve for it.',[q],w=8,h=4.2)
fig(3,'area','The area is exactly $\\pi$.',[P((0,3.6),(0,2.2),'$x\\,\\sin x$',xt=[1,2,(pi,'$\\pi$')],ystep=1).area(lambda x:x*sin(x),0,pi,B).f(lambda x:x*sin(x),B,0,pi,lw=3).txt(1.9,.7,'$\\pi$',c=B,fs=20)],w=6,h=3.3)
