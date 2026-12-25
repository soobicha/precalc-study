from math import *
f=lambda x:.12*(x-1)**3-.35*(x-1)**2+.75*x+.6
# secant from 1 to 5.2
a,b=1,5.2; m=(f(b)-f(a))/(b-a)
import numpy as np
from scipy.optimize import brentq
d=lambda x:(f(x+1e-5)-f(x-1e-5))/2e-5
c=brentq(lambda x:d(x)-m,2.5,5)
p=P((0,6),(0,7.8),None,xt=[(a,'$a$'),(c,'$c$'),(b,'$b$')],yt=[]).f(f,B,.6,5.28,lw=3).seg((a,f(a)),(b,f(b)),O,2.6).tan(f,c,R,half=1.5).pt(a,f(a),None,c=O).pt(b,f(b),None,c=O).pt(c,f(c),None,c=R).dash((a,0),(a,f(a))).dash((b,0),(b,f(b))).dash((c,0),(c,f(c))).txt(2.2,3.6,'average slope',c=O,fs=14,rot=38).txt(4.4,1.6,'slope at $c$',c=R,fs=14)
fig(1,'idea','The red tangent line is parallel to the orange line. The slope at $c$ is the average slope.',[p],w=6.6,h=4.2)
g=lambda x:.55*x+1+.95*sin(1.9*x)
A_,B_=.6,6.4
m2=(g(B_)-g(A_))/(B_-A_); dg=lambda x:.55+.95*1.9*cos(1.9*x)
xs=np.linspace(A_+.02,B_-.02,900); cs=[brentq(lambda x:dg(x)-m2,u,v) for u,v in zip(xs,xs[1:]) if (dg(u)-m2)*(dg(v)-m2)<0]
q=P((0,7),(0,6.6),None,xt=[(A_,'$a$'),(B_,'$b$')]+[(v,'$c_%d$'%(i+1)) for i,v in enumerate(cs)],yt=[]).f(g,B,A_,B_,lw=3).seg((A_,g(A_)),(B_,g(B_)),O,2.4).pt(A_,g(A_),None,c=O).pt(B_,g(B_),None,c=O)
for v in cs: q.tan(g,v,R,half=.75).pt(v,g(v),None,c=R)
fig(2,'many','“At least one”: here %s places have the average slope.'%{2:'two',3:'three',4:'four'}[len(cs)],[q],w=7,h=3.9)
h=lambda x:x**3-3*x; s3=sqrt(3)
r=P((-.4,3.4),(-4.5,20),None,step=1,ystep=5).f(h,B,0,3,lw=3).seg((0,0),(3,18),O,2.4).tan(h,s3,R,half=.95).pt(0,0,None,c=O).pt(3,18,'(3, 18)',c=O,dx=-8,ha='right').pt(s3,h(s3),None,c=R).dash((s3,0),(s3,h(s3))).txt(2.12,-2.6,'$c=\\sqrt{3}\\approx1.73$',c=R,fs=14).txt(.9,9.3,'slope 6',c=O,fs=14)
fig(3,'cubic','$f(x)=x^3-3x$. Both lines have the slope 6.',[r],w=6.2,h=4.2)
u=P((-.3,3.5),(-.3,2.9),'corner inside',step=1).f(lambda x:abs(x-2),B,0,3,lw=3,n=901).seg((0,2),(3,1),O,2.4).pt(0,2,None,c=O).pt(3,1,None,c=O).pt(2,0,None,c=R).txt(1.75,2.35,'average $-\\frac{1}{3}$',c=O,fs=13).txt(.62,.36,'slope $-1$',c=B,fs=12).txt(2.95,.33,'slope 1',c=B,fs=12)
v=P((-.3,3.5),(-.3,2.9),'jump at the edge',xt=[(.4,'$a$'),(3,'$b$')],yt=[]).f(lambda x:.8+.18*x*x,B,.4,2.99,lw=3).hole(3,.8+.18*9).seg((.4,.8+.18*.16),(3,.35),O,2.4).pt(.4,.8+.18*.16,None,c=O).pt(3,.35,None,c=O).txt(1.45,2.05,'always up',c=B,fs=13).txt(1.35,.3,'average: down',c=O,fs=13)
w=P((-2,2),(-4,4),'gap inside',step=1,ystep=2).f(lambda x:1/x,B,-2,-.25,lw=3).f(lambda x:1/x,B,.25,2,lw=3).seg((-1,-1),(1,1),O,2.4).pt(-1,-1,None,c=O).pt(1,1,None,c=O).txt(-1.05,2.6,'slopes all\nnegative',c=B,fs=12).txt(1.15,-2.2,'average 1',c=O,fs=13)
fig(4,'fail','In each picture one condition fails, and no tangent line is parallel to the orange line.',[u,v,w],w=10.6,h=3.5,cols=3)

F_=lambda x:4*x-x*x
a=P((-.35,3.6),(-.4,4.7),'curve and secant line',step=1,ystep=1).f(F_,B,0,3.25,lw=3).seg((0,0),(3,3),O,2.6)
for x0 in(.5,1,1.5,2,2.5): a.seg((x0,x0),(x0,F_(x0)),R if x0==1.5 else G,2.6)
a.pt(0,0,None,c=O).pt(3,3,None,c=O).txt(2.55,1.75,'secant line,\nslope 1',c=O,fs=13)
b=P((-.35,3.6),(-.4,4.7),'their distance $D(x)$',step=1,ystep=1).f(lambda x:3*x-x*x,G,0,3,lw=3)
for x0 in(.5,1,1.5,2,2.5): b.seg((x0,0),(x0,3*x0-x0*x0),R if x0==1.5 else G,2.6)
b.pt(0,0,None,c=O).pt(3,0,None,c=O).seg((.8,2.25),(2.2,2.25),R,2.4).txt(1.5,2.62,'level at $c=1.5$',c=R,fs=14).txt(1.57,.5,'2.25',c=R,fs=13,ha='left')
fig(0,'gapcurve','The distance is 0 at both ends. Where it is largest, the slopes are equal.',[a,b],w=9.6,h=4.2,cols=2)
r=P((-6.7,8.7),(-3.2,4.6),None,step=2,ystep=2).f(lambda x:1+.2*(x+3)**2,B,-6,-3,lw=3).f(lambda x:-2+5*((x+3)/5)**.8 if x>-2.999 else -2,B,-2.98,2,lw=3).f(lambda x:3-(x-2),B,2,5,lw=3)
r.op(lambda ax:ax.plot([6.5-1.5*np.cos(s)**3 if s<np.pi/2 else 6.5+1.5*abs(np.cos(s))**3 for s in np.linspace(0,np.pi,300)],[1+(-1)*np.cos(s) for s in np.linspace(0,np.pi,300)],color=B,lw=3,zorder=3))
r.pt(-3,1,None,c=B).hole(-3,-2,c=B).pt(2,3,'corner (2, 3)',c=R,dx=0,dy=12,ha='center').pt(-6,2.8,None,c=B).pt(8,2,None,c=B).txt(-2.7,1.25,'jump at $-3$',c=R,fs=13,ha='left').dash((6.5,-.6),(6.5,2.9)).txt(6.5,-1.15,'vertical tangent\nat 6.5',c=R,fs=12.5)
fig(0,'read','A jump, a corner and a vertical tangent. Check the interval before you use the theorem.',[r],w=8,h=4.4)
