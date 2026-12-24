import numpy as np
p=P((-1.6,3.7),(-1.5,2.6),step=1,ystep=1).area(sqrt,0,1,B,.3,g=lambda x:x*x).f(sqrt,B,0,1.35,lw=2.8).f(lambda x:x*x,O,0,1.18,lw=2.8)
for q,t,xy in(((-1.6,2,3.6,2),'$y=2$: $\\frac{31\\pi}{30}$',(2.05,2.33)),((-1.6,-1,3.6,-1),'$y=-1$: $\\frac{29\\pi}{30}$',(1.7,-1.3)),((-1,-1.5,-1,2.5),'$x=-1$:\n$\\frac{29\\pi}{30}$',(-.92,1.25)),((3,-1.5,3,2.5),'$x=3$:\n$\\frac{17\\pi}{10}$',(2.42,1))): p.seg(q[:2],q[2:],R,2,(0,(6,3))).txt(*xy,t,c=R,fs=14.5,ha='left' if xy[0]<0 else 'center')
p.pt(.45,.45,None,c=K,ms=5)
fig(1,'lines','One region, four axes, and the volume for each. The black dot is the center of the region.',[p],w=7,h=4.7)
t=np.linspace(0,1,100); h=.4; a,b=h*h,sqrt(h)
q=P((-1.6,3.7),(-.12,1.25),step=1,ystep=.5).op(lambda ax:ax.fill_betweenx(t,t*t,np.sqrt(t),color=B,alpha=.18,lw=0)).f(sqrt,B,0,1.3,lw=2.6).f(lambda x:x*x,O,0,1.1,lw=2.6).rect(a,h-.02,b-a,.04,'#fbe3cd',G,2).seg((-1,-.12),(-1,1.2),R,2.4).seg((3,-.12),(3,1.2),R,2.4)
q.arr((-1,.3),(a,.3),D,2).txt(-.62,.235,'near',c=D,fs=13).arr((-1,.55),(b,.55),V,2).txt(-.5,.62,'far',c=V,fs=13).arr((3,.3),(b,.3),D,2).txt(2,.235,'near',c=D,fs=13).arr((3,.55),(a,.55),V,2).txt(2,.62,'far',c=V,fs=13).txt(-1,1.29,'$x=-1$',c=R,fs=14).txt(3,1.29,'$x=3$',c=R,fs=14)
fig(2,'arrows','From the left the root curve $x=y^2$ is near. From the right it is far.',[q],w=7.6,h=3.9)
