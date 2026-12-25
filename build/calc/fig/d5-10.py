import numpy as np
c,s,pi=np.cos,np.sin,np.pi
f=lambda t:2*t*s(t)
a=P((-3.6,3.1),(-.5,3.7),eq=True,step=1,ystep=1).sec(f,0,pi,B,.25).pol(f,0,pi,B,3).txt(-.75,1.4,'8.765',c=B,fs=20,bg=True)
a.seg((-2.2,0),(.8,0),O,2,(0,(5,3))).seg((.8,0),(.8,3),O,2,(0,(5,3))).seg((.8,3),(-2.2,3),O,2,(0,(5,3))).seg((-2.2,3),(-2.2,0),O,2,(0,(5,3))).txt(1.0,2.8,'square: 9',c=O,fs=14,ha='left')
fig(1,'flower','A quick test: the area should be a little less than 9.',[a],w=6.8,h=4.4)
g=lambda t:1-3*s(t); q=np.arcsin(1/3)
b=P((-3.4,3.6),(-4.4,.9),eq=True,step=1,ystep=1).pol(g,pi-q,2*pi+q,B,3).sec(g,q,pi-q,R,.3).pol(g,q,pi-q,R,3).txt(0,-1.25,'2.528',c=R,fs=16,bg=True).txt(1.95,-3.3,'$r>0$',c=B,fs=16,ha='left').arr((1.45,-1.7),(.5,-1.35),R,1.6).txt(1.5,-1.85,'$r<0$',c=R,fs=16,ha='left')
fig(2,'inner','The angles of the red loop are 0.340 to 2.802, but it hangs below the axis.',[b],w=6.4,h=4.7)
h=lambda t:1-c(t); o=lambda t:1+0*t
d=P((-2.3,1.5),(-1.6,1.7),title='add: 1.927',eq=True,xt=[-2,-1,1],yt=[-1,1]).pol(h,0,2*pi,B,2.8).pol(o,0,2*pi,O,2.8).sec(h,-pi/2,pi/2,B,.4).sec(o,pi/2,3*pi/2,O,.35)
e=P((-2,2),(-.5,3.4),title='subtract: 4.267',eq=True,step=1,ystep=1).pol(lambda t:3*s(t),0,pi,B,2.8).pol(lambda t:t,0,2.7,O,2.8).sec(lambda t:3*s(t),0,2.27886,G,.3,g=lambda t:t).pt(2.27886*c(2.27886),2.27886*s(2.27886),'$2.279$',c=K,dx=-8,dy=5,ha='right',fs=14)
fig(4,'both','Left the heart curve and a circle, right a circle and a spiral.',[d,e],w=10,h=4.3)
t0=1.0298665
w=P((-.25,2.3),(-.25,1.3),eq=True,step=1,ystep=1).pol(lambda t:2*c(t),0,pi/2,B,3).pol(lambda t:t,0,1.35,O,3).sec(lambda t:t,0,t0,O,.4).sec(lambda t:2*c(t),t0,pi/2,O,.4).sec(lambda t:2*c(t),0,t0,B,.2,g=lambda t:t).pt(t0*c(t0),t0*s(t0),'$\\theta=1.030$',c=K,dx=-4,dy=12,ha='center',fs=14).txt(1.35,.4,'1.289',c=B,fs=16).txt(.33,.33,'0.282',c=O,fs=14)
fig(5,'spiralin','Orange inside both, blue only inside the circle. Together $\\frac{\\pi}{2}$.',[w],w=6.4,h=4)
p=P((-3.4,3.4),(-1.5,1.5),step=1,ystep=1,eq=True)
_g=lambda t:1+2*np.cos(2*t)
for a,b,c in [(-np.pi/3,np.pi/3,B),(np.pi/3,2*np.pi/3,R),(2*np.pi/3,4*np.pi/3,B),(4*np.pi/3,5*np.pi/3,R)]:
    p.par(lambda t:_g(t)*np.cos(t),lambda t:_g(t)*np.sin(t),a,b,c,2.7)
p.txt(1.7,.02,'4.441',c=B,fs=15).txt(-1.7,.02,'4.441',c=B,fs=15).txt(.9,1.15,'0.272',c=R,fs=14)
fig(3,'petals','Blue: $r$ is positive. Red: $r$ is negative, the pen is on the other side of the origin.',[p],w=7,h=3.4)
