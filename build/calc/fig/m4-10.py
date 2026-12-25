from numpy import *
b,a=2,.8; r=lambda s,t:((b+a*cos(s))*cos(t),(b+a*cos(s))*sin(t),a*sin(s)); t0=-.95; s0=.9
s=S3((-3,3),(-3,3),(-1.2,1.6),None,box='axes',ticks=False,view=(-38,34),scale=(1,1,.47)).psurf(r,(0,2*pi),(0,2*pi),c='#9cc3e6',n=(28,60),al=.9,line=.45).cur(lambda u:r(u,t0),0,2*pi,O,3.6,lift=.3).cur(lambda u:r(s0,u),0,2*pi,R,3.4,lift=.12).pt(*r(s0,t0),None,lift=10); p=r(-.35,t0-.02); s.t3(p[0]*1.12,p[1]*1.12,p[2]-.12,'$s$',c=O,fs=21); p=r(s0,-2.1); s.t3(p[0]*1.05,p[1]*1.05,p[2]+.4,'$t$',c=R,fs=21)
fig(1,'torus','$s$ turns around the tube, $t$ turns around the $z$-axis.',[s],w=7,h=4.6)
q=P((-47,53),(-21,25),'the ring cut open',eq=True,xt=[],yt=[],xl='distance',yl='z')
for m in(-30,30): q.op(lambda ax,m=m:ax.add_patch(__import__('matplotlib.patches',fromlist=['x']).Circle((m,0),10,fc='#dbe9f7',ec=B,lw=3))); q.pt(m,0,None,c=B,ms=7)
q.arr((0,-15),(30,-15),O,2.4,both=True).dash((30,0),(30,-15.5)).txt(15,-18.6,'$b=30$',c=O,fs=16).seg((30,0),(37.07,7.07),R,3).txt(41,11,'$a=10$',c=R,fs=16,ha='left')
g=P((-49,53),(-47,49),'from above',eq=True,xt=[],yt=[]); C=lambda ax,r_,**k: ax.add_patch(__import__('matplotlib.patches',fromlist=['x']).Circle((0,0),r_,**k))
g.op(lambda ax:C(ax,40,fc='#dbe9f7',ec=B,lw=3)).op(lambda ax:C(ax,20,fc='white',ec=B,lw=3)).op(lambda ax:C(ax,30,fc='none',ec=O,lw=2,ls='--'))
for t_,r_,l,c in((.95,40,'$b+a=40$',B),(2.35,30,'$b=30$',O),(-1.9,20,'$b-a=20$',B)): g.arr((0,0),(r_*cos(t_),r_*sin(t_)),c,2.2)
g.txt(31,37,'$b+a=40$',c=B,fs=15,ha='left').txt(-27,31.5,'$b=30$',c=O,fs=15,ha='right').txt(7.5,-9,'$b-a$',c=B,fs=14)
fig(0,'views','Two radii describe the ring: $a$ for the tube, $b$ for the circle of its centers.',[q,g],w=11.4,h=4.6,wr=[1.1,1])
Y='#f5cf57'
q=P((-.35,7.1),(-.35,7.1),'the sheet',eq=True,xt=[],yt=[],xl='s',yl='t').rect(0,0,2*pi,2*pi,'#eef3f7',D,1.4).rect(0,0,pi/2,pi/2,Y,None,al=.9)
for k in arange(1,8): q.seg((k*pi/4,0),(k*pi/4,2*pi),'#b9cbdc',.8).seg((0,k*pi/4),(2*pi,k*pi/4),'#b9cbdc',.8)
q.seg((0,0),(0,2*pi),R,4).seg((pi/2,0),(pi/2,2*pi),O,4).seg((0,0),(2*pi,0),B,4).seg((0,pi/2),(2*pi,pi/2),G,4)
for k,l in((pi/2,'$\\pi/2$'),(pi,'$\\pi$'),(1.5*pi,'$3\\pi/2$'),(2*pi,'$2\\pi$')): q.txt(k,-.42,l,fs=14).txt(-.18,k,l,fs=14,ha='right')
q.x=(-1.1,7.1); q.y=(-.8,7.1)
rr=lambda s,t:((3+1.0*cos(s))*cos(t),(3+1.0*cos(s))*sin(t),1.0*sin(s))
g=S3((-4.3,5.2),(-4.3,5.2),(-1.2,2.4),'the ring',box='axes',ticks=False,view=(-128,40),scale=(1,1,.38)).psurf(rr,(0,2*pi),(0,2*pi),c='#c3d9ee',n=(28,64),al=.95,line=.4).psurf(rr,(0,pi/2),(0,pi/2),c=Y,n=(10,16),al=1,line=.4,lift=.25).cur(lambda u:rr(0,u),0,2*pi,R,3.6,lift=.3).cur(lambda u:rr(pi/2,u),0,2*pi,O,3.6,lift=.3).cur(lambda u:rr(u,0),0,2*pi,B,3.6,lift=.35).cur(lambda u:rr(u,pi/2),0,2*pi,G,3.6,lift=.35)
fig(0,'sheet','Each line on the sheet becomes a circle on the ring. The yellow field becomes a curved patch.',[q,g],w=11.6,h=5,wr=[1,1.45])
S_=1.05
q=P((-.6,5.7),(-1.95,2.4),'in the cut',eq=True,xt=[],yt=[],xl='distance',yl='z').op(lambda ax:ax.add_patch(__import__('matplotlib.patches',fromlist=['x']).Circle((3,0),1.8,fc='#eef3f7',ec=B,lw=2.6)))
e=(3+1.8*cos(S_),1.8*sin(S_)); q.poly([(3,0),(e[0],0),e],fc='#fbe3cb',ec=None).seg((3,0),e,K,3).seg((3,0),(e[0],0),O,4.2).seg((e[0],0),e,R,4.2).arr((0,-.75),(3,-.75),D,2,both=True).dash((3,0),(3,-.85)).txt(.62,-1.02,'$b$',fs=18).txt(3.27,.98,'$a$',fs=18).par(lambda t:3+.36*cos(t),lambda t:.36*sin(t),0,S_,K,1.8).txt(3.52,.25,'$s$',fs=16).pt(*e,None).pt(3,0,None,ms=6)
q.txt(3.66,-.3,'$a\\,\\cos s$',c='#a85708',fs=16).txt(4.86,.9,'$a\\,\\sin s$',c=R,fs=16,ha='left')
T_=.72
g=P((-.6,5.2),(-.6,3.6),'from above',eq=True,xt=[],yt=[]).poly([(0,0),(4*cos(T_),0),(4*cos(T_),4*sin(T_))],fc='#e3f1e6',ec=None).seg((0,0),(4*cos(T_),4*sin(T_)),K,3.2).seg((0,0),(4*cos(T_),0),O,4.2).seg((4*cos(T_),0),(4*cos(T_),4*sin(T_)),R,4.2).par(lambda t:.8*cos(t),lambda t:.8*sin(t),0,T_,K,1.8).txt(1.02,.36,'$t$',fs=17).pt(4*cos(T_),4*sin(T_),None).txt(1.05,2.1,'$R=b+a\\,\\cos s$',fs=16).txt(1.5,-.35,'$x=R\\,\\cos t$',c='#a85708',fs=16).txt(3.2,1.3,'$y=R\\,\\sin t$',c=R,fs=16,ha='left')
fig(0,'triangles','First triangle: height and distance. Second triangle: $x$ and $y$.',[q,g],w=11.6,h=4.4)
q=P((-.5,3.9),(-.5,7.2),'the profile',eq=True,xt=[1,2,3],yt=[],xl='R',yl='z').par(lambda t:2+sin(t),lambda t:t,0,2*pi,O,4).dash((0,pi/2),(3,pi/2)).dash((0,1.5*pi),(1,1.5*pi)).txt(1.45,pi/2+.3,'radius 3',fs=14).txt(1.2,1.5*pi,'radius 1',fs=14,ha='left')
vs=lambda s,t:((2+sin(s))*cos(t),(2+sin(s))*sin(t),s)
g=S3((-3.2,3.2),(-3.2,3.2),(0,6.6),'the vase',box=False,view=(-50,16),scale=(1,1,1.05)).psurf(vs,(0,2*pi),(0,2*pi),c='#e9b98c',n=(40,48),al=.95,line=.4).cur(lambda s:vs(s,-.62),0,2*pi,O,4,lift=.3).cur(lambda t:vs(pi/2,t),0,2*pi,D,1.6,'--',lift=.2).cur(lambda t:vs(1.5*pi,t),0,2*pi,D,1.6,'--',lift=.2)
fig(0,'vase','The profile line turns around the axis.',[q,g],w=8.4,h=4.8,wr=[1,1.35])
f=lambda x,y:2.7-.16*(x-1.6)**2-.16*(y-2)**2; A=(1.5,.7,f(1.5,.7)); E=(2.75,1.25,f(2.75,1.25))
g=S3((0,3.8),(0,3.8),(0,3.1),None,box='axes',ticks=False,view=(-40,18),scale=(1,1,.95)).surf(f,x=(.7,3.6),y=(.4,3.6),c='#9cc3e6',n=24,al=.5,mesh=3).cur(lambda k:(1.5+1.25*k,.7+.55*k,f(1.5+1.25*k,.7+.55*k)),-.45,1.5,R,2.4,lift=.1).arr3((0,0,0),A,B,3,lift=9).arr3((0,0,0),E,G,3,lift=9).arr3(A,E,O,4.2,lift=10).pt(*A,None,lift=11).pt(*E,None,lift=11)
g.t3(.45,.3,1.55,'$\\vec r(s,t)$',c=B,fs=17).t3(2.75,.75,.95,'$\\vec r(s+\\Delta s,\\,t)$',c=G,fs=17).t3(2.1,.55,3.0,'difference',c='#a85708',fs=15)
fig(0,'secant','New position minus old position is the arrow between the two points.',[g],w=7.4,h=5)
q=P((-.3,3.5),(-.3,3.4),'the sheet',eq=True,xt=[],yt=[],xl='s',yl='t').rect(1.2,1.2,.6,.6,'#f3c48f',None)
for k in linspace(0,3,6): q.seg((k,0),(k,3),'#9fb6cb',1.1).seg((0,k),(3,k),'#9fb6cb',1.1)
q.seg((1.2,1.2),(1.8,1.2),B,4).seg((1.2,1.2),(1.2,1.8),R,4).pt(1.2,1.2,None).txt(1.5,.92,'$ds$',c=B,fs=17,bg=True).txt(.9,1.5,'$dt$',c=R,fs=17,bg=True)
ff=lambda x,y:1.6-.28*x*x-.2*y*y+.12*x*y; x,y=.35,-.5; fx=-.56*x+.12*y; fy=-.4*y+.12*x; w=array((x,y,ff(x,y))); A=array((1,0,fx))*.95; C=array((0,1,fy))*.95
s=S3((-2,2),(-2,2),(0,2.2),'the surface',box=False,view=(-58,32),scale=(1,1,.62)).surf(ff,n=28,al=.8); s.face3([tuple(v) for v in(w,w+A,w+A+C,w+C)],fc='#f3c48f',ec=O,lw=1.5,al=.85,lift=5).arr3(tuple(w),tuple(w+A),B,3.6,lift=9).arr3(tuple(w),tuple(w+C),R,3.6,lift=9).pt(*w,None,lift=10); m=w+A*1.2; s.t3(m[0],m[1],m[2]-.2,'$\\vec r_s\\,ds$',c=B,fs=19); m=w+C*1.15; s.t3(m[0]-.35,m[1],m[2]+.3,'$\\vec r_t\\,dt$',c=R,fs=19)
fig(2,'patch','A square on the sheet becomes a small parallelogram on the surface (drawn too large).',[q,s],w=11.4,h=4.6,wr=[1,1.5])
ff=lambda x,y:1.7-.3*x*x-.25*y*y; x,y=.55,-.6; fx=-.6*x; fy=-.5*y; w=array((x,y,ff(x,y))); A=array((1,0,fx))*.42; C=array((0,1,fy))*.42; n_=array((-fx,-fy,1.)); n_=n_/linalg.norm(n_)
s=S3((-2,2),(-2,2),(0,3),None,box=False,view=(-48,18),scale=(1,1,.8)).surf(ff,n=30,al=.62); s.face3([tuple(v) for v in(w-A-C,w+A-C,w+A+C,w-A+C)],fc='#f3c48f',ec=O,lw=1.5,al=.9,lift=5).arr3(tuple(w),tuple(w+n_*1.25),G,4.4,lift=9).seg3(tuple(w),tuple(w-n_*1.0),G,3,'--',lift=.02).arr3(tuple(w-n_*.98),tuple(w-n_*1.15),G,3,lift=.03).pt(*w,None,lift=10); s.t3(*(w+n_*1.1),'$(-f_x,-f_y,\\,1)$',c=G,fs=17,dx=14,ha='left',bg=False).t3(*(w-n_*1.12),'$(f_x,\\,f_y,-1)$',c=G,fs=17,dx=14,ha='left')
fig(0,'normal','Two normal vectors, one for each side.',[s],w=7,h=5)
def ball(n,m):
    F=lambda i,j:(sin(pi*i/n)*cos(2*pi*j/m),sin(pi*i/n)*sin(2*pi*j/m),cos(pi*i/n)); T=[]
    for i in range(n):
        for j in range(m):
            p,q_,r_,s_=F(i,j),F(i+1,j),F(i+1,j+1),F(i,j+1)
            if i<n-1: T.append((p,q_,r_))
            if i>0: T.append((p,r_,s_))
    return T
def area(T): return builtins.sum(linalg.norm(cross(array(q_)-array(p),array(r_)-array(p)))/2 for p,q_,r_ in T)
import builtins
def pan(n):
    T=ball(n,n); g=S3((-1,1),(-1,1),(-1,1),'%d triangles, area %.2f'%(len(T),area(T)),box=False,view=(-52,20),scale=(1,1,1)); L_=array((.45,-.65,.6)); L_=L_/linalg.norm(L_)
    for p,q_,r_ in T:
        c_=(array(p)+array(q_)+array(r_)); c_=c_/linalg.norm(c_); k=.58+.42*builtins.max(0,float(c_@L_)); g.face3([p,q_,r_],fc=(.68*k+.0,.82*k,.95*k),ec='#33516e',lw=.7,al=1)
    return g
fig(0,'mesh','The more triangles, the closer the area comes to $4\\pi\\approx12.57$.',[pan(4),pan(8),pan(16)],w=11.4,h=4)
