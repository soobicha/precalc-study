from numpy import *
b,a=2,.8; r=lambda s,t:((b+a*cos(s))*cos(t),(b+a*cos(s))*sin(t),a*sin(s)); t0=-.95; s0=.9
s=S3((-3,3),(-3,3),(-1.2,1.6),None,box='axes',ticks=False,view=(-38,34),scale=(1,1,.47)).psurf(r,(0,2*pi),(0,2*pi),c='#9cc3e6',n=(28,60),al=.9,line=.45).cur(lambda u:r(u,t0),0,2*pi,O,3.6,lift=.3).cur(lambda u:r(s0,u),0,2*pi,R,3.4,lift=.12).pt(*r(s0,t0),None,lift=10); p=r(-.35,t0-.02); s.t3(p[0]*1.12,p[1]*1.12,p[2]-.12,'$s$',c=O,fs=21); p=r(s0,-2.1); s.t3(p[0]*1.05,p[1]*1.05,p[2]+.4,'$t$',c=R,fs=21)
fig(1,'torus','$s$ turns around the tube, $t$ turns around the $z$-axis.',[s],w=7,h=4.6)
f=lambda x,y:1.6-.28*x*x-.2*y*y+.12*x*y; x,y=.35,-.5; fx=-.56*x+.12*y; fy=-.4*y+.12*x; q=array((x,y,f(x,y))); A=array((1,0,fx))*.95; C=array((0,1,fy))*.95
s=S3((-2,2),(-2,2),(0,2.2),None,box=False,view=(-58,32),scale=(1,1,.62)).surf(f,n=28,al=.8); s.face3([tuple(v) for v in(q,q+A,q+A+C,q+C)],fc='#f6d7b6',ec=O,lw=1.5,al=.8,lift=5).arr3(tuple(q),tuple(q+A),B,3.4,lift=9).arr3(tuple(q),tuple(q+C),R,3.4,lift=9).pt(*q,None,lift=10); m=q+A*1.16; s.t3(m[0],m[1],m[2]-.14,'$\\vec r_s$',c=B,fs=20); m=q+C*1.15; s.t3(m[0]-.12,m[1],m[2]+.22,'$\\vec r_t$',c=R,fs=20)
fig(2,'patch','Two tangent arrows span a parallelogram.',[s],w=6.8,h=4.4)
