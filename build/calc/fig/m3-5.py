from numpy import *
f=lambda x,y:x*x*y; m=2/3/sqrt(3); x0,y0=sqrt(2/3),1/sqrt(3)
def C_(p,l,c,lw,ls='-'):
    for s in(1,-1): p.par(lambda t,s=s:s*t,lambda t:l/t**2,sqrt(l/1.75),1.9,c,lw,ls=ls)
    return p
p=P((-2,2),(-1.25,1.8),None,eq=True,xt=[],yt=[]); C_(p,.1,B,2);C_(p,m,R,3);C_(p,.8,'#9aa4ad',2); p.ell(0,0,1,1,ec=K,lw=3).pt(x0,y0,None,c=R).pt(-x0,y0,None,c=R).txt(1.6,.18,'0.1 cuts',c=B,fs=14,bg=True).txt(1.52,-.35,'',fs=1).txt(1.45,1.0,'0.8 misses',c='#6b7680',fs=14,bg=True).txt(.35,1.5,'0.385',c=R,fs=14,bg=True)
fig(1,'touch','The red contour line touches the circle at the two best points.',[p],w=7,h=5.4)
q=P((.2,1.75),(-.05,1.45),None,eq=True,axes=False); C_(q,m,R,3); q.par(cos,sin,-.05,1.35,K,3); g=array((2*x0*y0,x0*x0)); G_=array((2*x0,2*y0)); u=G_/linalg.norm(G_); w=array((-u[1],u[0])); z=array((x0,y0)); q.seg(tuple(z-w*.55),tuple(z+w*.55),'#8a97a3',1.8,'--').arr(tuple(z),tuple(z+G_*.38),B,3.2,t='$\\nabla g$',at=1,dx=12,dy=6).arr(tuple(z),tuple(z+g*.3),R,4.4,t='$\\nabla f$',at=1,dx=-18,dy=10).pt(x0,y0,None)
fig(2,'gradients','One tangent line, two parallel gradients (drawn shorter).',[q],w=5.6,h=5)
s=P((0,900),(0,230),None,xl='h',yl='s',xt=[200,400,600,800],yt=[50,100,150,200]).f(lambda h:200-h/4,K,0,800,lw=3)
for T,c,lw in((3000,B,2),(4000,R,3),(5000,'#9aa4ad',2)): s.f(lambda h,T=T:(T/20)**2/h,c,(T/20)**2/225,890,lw=lw).txt(845,(T/20)**2/845+9,str(T),c=c,fs=14,bg=True)
s.pt(400,100,'(400, 100)',c=R,dx=26,dy=14)
fig(3,'budget','Black: everything that costs exactly 24,000 dollars.',[s],w=7,h=4.4)
