from numpy import *
bowl=lambda x,y:x*x+y*y
fig(0,'field','The gradient of $x^2+y^2$ on the contour map.',[vfield(cmap(P((-3.2,3.2),(-3.2,3.2),None,eq=True,step=1),bowl,[1,2,4,6,8]),lambda x,y:(2*x,2*y),n=8,c=R)],w=6,h=5.6)
u=array((3.,1.))/sqrt(10); v=array((cos(1.25),sin(1.25))); sh=u*float(u@v)
sad=lambda x,y:x*x-y*y
SAD=vfield(cmap(P((-3.2,3.2),(-3.2,3.2),None,eq=True,step=1),sad,[-6,-3,-1,0,1,3,6]),lambda x,y:(2*x,-2*y),n=8,c=R)
fig(0,'shadow','The dot product with a unit vector: its shadow times the length of the other arrow.',[P((-.3,3.6),(-.35,1.4),None,axes=False,eq=True).arr((0,0),tuple(u*3.3),R,3).txt(3.05,.82,'$\\vec a$',c=R,fs=19).arr((0,0),tuple(v),B,3).txt(.16,1.12,'$\\vec b$, length 1',c=B,fs=15,ha='left').dash(tuple(v),tuple(sh),D).seg((0,0),tuple(sh),O,7).txt(.36,-.1,'shadow $\\cos\\theta$',c=O,fs=15,ha='left').txt(.33,.28,'$\\theta$',fs=15)],w=7.6,h=3.8)
fig(0,'saddle','The gradient of the saddle $x^2-y^2$.',[SAD],w=6,h=5.6)
pk=lambda x,y:2*x*x-x**4-y*y
fig(0,'peaks','The gradient of $2x^2-x^4-y^2$. Every arrow leads uphill.',[vfield(cmap(P((-1.75,1.75),(-1.35,1.35),None,eq=True,step=1),pk,[-1.5,-1,-.5,0,.3,.6,.9],fs=8),lambda x,y:(4*x-4*x**3,-2*y),same=True,c=R,xs=list(linspace(-1.5,1.5,10)),ys=list(linspace(-1.2,1.2,8))).pt(-1,0,None,c=K).pt(1,0,None,c=K).pt(0,0,None,c=K).txt(-1,.2,'peak',fs=14,bg=True).txt(1,.2,'peak',fs=14,bg=True).txt(0,.2,'saddle',fs=14,bg=True)],w=8,h=6)
f=lambda x,y:5-x*x-y*y/2
s=S3((-2,2),(-2,2),(0,5.4),None,view=(-50,20)).surf(f,al=.75,n=26)
p=array((1.,1,3.5)); g=array((-2.,-1)); q=g/linalg.norm(g)*.95; sl=linalg.norm(g)
s.arr3(tuple(p),(p[0]+q[0]*.6,p[1]+q[1]*.6,p[2]+.57*sl),R,3.4,t='$\\nabla f$, uphill',lift=9,dx=8,dy=10).arr3(tuple(p),(p[0]-q[0]*.6,p[1]-q[1]*.6,p[2]-.57*sl),B,3.4,t='$-\\nabla f$, downhill',lift=9,dx=8,dy=-6).pt(1,1,3.5,None,lift=9).pt(0,0,5,'peak: $\\nabla f=\\vec 0$',c=K,lift=9,dx=-10,dy=14)
fig(0,'onhill','The gradient, drawn on the surface.',[s],w=7,h=5)
def up(s,F,g,x,y,L=1.,t=True):
    g=array(g,float); n=linalg.norm(g); d=g/n; k=L/sqrt(1+n*n); z=F(x,y)
    for a,c,l in((1,R,'$\\nabla f$'),(-1,B,'$-\\nabla f$')): s.arr3((x,y,z),(x+a*d[0]*k,y+a*d[1]*k,z+a*n*k),c,3.4,t=l if t else None,lift=9,dx=8,dy=8 if a>0 else -10)
    return s.pt(x,y,z,None,lift=9)
pl=lambda x,y:2+.5*x+.5*y; bo=lambda x,y:.6*(x*x+y*y); tr=lambda x,y:y*y
k1=up(S3((-2,2),(-2,2),(0,4),'tilted plane',view=(-60,22),box=False).surf(pl,c='#bcd4ec',n=14,al=.8),pl,(.5,.5),0,0,1.5)
k2=S3((-2,2),(-2,2),(0,4),'bottom of a bowl',view=(-60,30),box=False).surf(bo,c='#bcd4ec',n=24,al=.7).pt(0,0,0,'$\\nabla f=\\vec 0$',c=K,lift=9,dx=0,dy=-20)
k3=up(S3((-2,2),(-2,2),(0,4),'side of a trough',view=(-30,24),box=False).surf(tr,c='#bcd4ec',n=(14,40),al=.75),tr,(0,2),0,1,1.5)
fig(0,'kinds','Three surfaces from which you can read the gradient.',[k1,k2,k3],w=12,h=4,cols=3,ws=.03)
el=lambda x,y:x*x/4+y*y
h=cmap(P((-5.2,5.2),(-2.8,3.4),None,eq=True,step=1),el,[1,2,4,6]).arr((2,1),(2.9,2.8),R,3).pt(2,1,None).txt(1.35,1.02,'(2, 1)',fs=14,bg=True).txt(4.15,2.75,'$\\nabla f=(1,\\,2)$',c=R,fs=15,bg=True)
a=array((1,2))/sqrt(5)*.24; b=array((2,-1))/sqrt(5)*.24; o=array((2.,1))
h.poly([tuple(o),tuple(o+b),tuple(o+a+b),tuple(o+a)],fc='white',ec=K,lw=1.3,z=5)
fig(0,'perp','The gradient at (2, 1) is perpendicular to the contour line and points uphill.',[h],w=8,h=5)
n=array((1.,2))/sqrt(5); t_=array((2.,-1))/sqrt(5); z=P((-3.1,3.6),(-1.2,2.3),None,axes=False,eq=True); L_=lambda c:[tuple(t_*w+n*c) for w in(-3.1,3.1)]
z.seg(*L_(0),B,2.6).seg(*L_(1),B,2.6).txt(2.95,-.98,'2',c=B,fs=17).txt(3.42,-.12,'2.1',c=B,fs=17)
for w in(-2.1,-1.1,1.5): z.arr((0,0),tuple(t_*w+n),D,2)
z.arr((0,0),tuple(n),R,3.6).pt(0,0,None,c=K).txt(.62,1.3,'shortest way',c=R,fs=15)
fig(0,'zoom','From the line 2 to the line 2.1: straight across is the shortest way.',[z],w=7.4,h=4.2)
fig(0,'step','One small step along $\\vec v=(a,b)$ is two steps along the axes.',[P((-.3,3.9),(-.5,2.5),None,axes=False,eq=True).arr((0,0),(2.4,0),R,3).arr((2.4,0),(2.4,1.8),G,3).arr((0,0),(2.4,1.8),B,3).pt(0,0,None).txt(1.2,-.25,'$ha$',c=R,fs=17).txt(2.55,.9,'$hb$',c=G,fs=17,ha='left').txt(1,1.1,'$h\\vec v$',c=B,fs=17).txt(1.2,-.02,'',fs=1).txt(3.0,.35,'',fs=1).txt(2.6,2.25,'change $\\approx ha\\,f_x+hb\\,f_y$',fs=15)],w=6.6,h=4.2)
w_=sqrt(.5)
fig(0,'wall','A wall at an angle. The slope of the orange curve at the point is $-2.12$.',[S3((-2,2),(-2,2),(0,5),None,view=(-20,24)).surf(f,al=.5,n=26).face3([(-2,-2,0),(2,2,0),(2,2,5),(-2,-2,5)],D,D,1,.15).cur(lambda t:(t,t,f(t,t)),-1.82,1.82,O,3.6,lift=9).cur(lambda t:(1+t*w_,1+t*w_,3.5-2.1213*t),-.62,1.1,K,2.4,lift=9).arr3((1,1,0),(1+w_,1+w_,0),B,3,t='$\\vec v$',lift=9,dx=8,dy=-4).pt(1,1,3.5,None,c=K,lift=9)],w=7.4,h=5)
r=P((-1.75,2.35),(-1.6,1.7),None,axes=False,eq=True).arr((0,0),(2,1),R,3.6).txt(2.1,1.2,'$\\nabla f=(2,\\,1)$',c=R,fs=15).seg((-.72,1.44),(.72,-1.44),D,1.6,'--').txt(-.95,1.55,'contour line',c=D,fs=12)
for i in range(8):
    a=i*pi/4; e=(cos(a),sin(a)); m=2*e[0]+e[1]; c=G if m>.01 else O
    r.arr((0,0),e,c,2.4).txt(1.27*e[0]+(.12 if i==0 else 0),1.2*e[1]-(.13 if i==0 else 0),('%.2f'%m).rstrip('0').rstrip('.').replace('-','\u2212'),c=c,fs=14)
r.pt(0,0,None)
fig(0,'rose','The slope in eight directions at one point.',[r],w=6.6,h=5.2)
def walk(t,s,n,c):
    p=[(2.,1.)]
    for _ in range(n): x,y=p[-1]; p.append((x-s*2*x,y-s*6*y))
    q=cmap(P((-2.6,2.6),(-2.4,2.4),t,eq=True,step=1),lambda x,y:x*x+3*y*y,[.5,2,4,7,11,16],fs=9)
    for a,b in zip(p,p[1:]): q.arr(a,b,c,2.2,ms=11)
    for a in p: q.pt(*a,None,c=c,ms=6)
    return q
fig(0,'descent','The same start, two step sizes.',[walk('step size 0.1',.1,7,B),walk('step size 0.4',.4,3,R)],w=10.4,h=5)
