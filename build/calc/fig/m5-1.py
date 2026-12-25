from numpy import *
F=lambda x,y:(x**3,0*x); p=P((-.35,2.35),(-1.25,1.25),None,eq=True,step=1)
for x in arange(-.2,2.2,.2):
    for y in arange(-1.1,1.15,.2):
        if abs(x)>.35: p.arr((x,y),(x+minimum(x**3*.055,.45) if x>0 else x+x**3*.055,y),'#b9c3cc',1.3,ms=8)
for r,c in((1,B),(.5,G),(.2,R)): p.ell(1,0,r,r,ec=c,lw=3)
p.pt(1,0,None,ms=6).txt(1.78,.98,'3.75',c=B,fs=15).txt(1.44,.52,'3.19',c=G,fs=15).txt(1.3,-.2,'3.03',c=R,fs=15)
fig(1,'shrink','Flux per area for three circles. In the limit: 3.',[p],w=6.2,h=5.2)
p=P((-1.7,6.4),(-1.15,3.15),None,axes=False,xt=[],yt=[]).rect(0,0,4,2,'#e6efe0',G,2.6); rg=random.default_rng(5); q_=rg.uniform((.15,.15),(3.85,1.85),(70,2)); p.op(lambda ax:ax.plot(q_[:,0],q_[:,1],'o',color='#5b6b78',ms=4.4,ls='none',zorder=3))
for a,b in(((3.7,1.45),(5.1,1.45)),((3.7,.5),(5.1,.5)),((1.1,1.8),(1.1,2.8))): p.arr(a,b,O,5,ms=22)
p.arr((-1.3,.9),(.15,.9),B,5,ms=22).txt(5.75,.98,'600 out',c='#a85708',fs=16).txt(-1.0,1.35,'200 in',c=B,fs=16).txt(2,-.42,'100 m',fs=15).txt(4.42,-.12,'50 m',fs=15)
fig(0,'ground','More people leave than come. The density falls.',[p],w=7.6,h=4.1)
p=P((-.08,1.16),(2.88,3.95),None,xt=[.5,1],yt=[3,3.25,3.75],xl='size',yl='flux / area').f(lambda x:3+.75*x*x,B,0,1.08,3.4).f(lambda x:3+.25*x*x,O,0,1.08,3.4).hole(0,3).txt(.72,3.68,'circle, radius $r$',c=B,fs=16).txt(.86,3.02,'square, side $s$',c='#a85708',fs=16)
fig(0,'shapes','Two shapes, one limit.',[p],w=6.4,h=4.2)
q=P((-2.6,2.9),(-2,2),None,eq=True,axes=False).rect(-1.1,-.8,2.2,1.6,'#cfe2f3',B,2.4).arr((.75,0),(2.15,0),R,3.4).arr((-1.75,0),(-.65,0),R,3.4).arr((0,.5),(0,1.6),G,3.4).arr((0,-1.35),(0,-.45),G,3.4).txt(2.45,.3,'$P$',c=R,fs=19).txt(-1.95,.3,'$P$',c=R,fs=19).txt(.3,1.55,'$Q$',c=G,fs=19).txt(.3,-1.45,'$Q$',c=G,fs=19).txt(-.8,-1.08,'$\\Delta x$',fs=16).txt(1.45,-.55,'$\\Delta y$',fs=16)
fig(2,'square','Right minus left, top minus bottom.',[q],w=5.8,h=4.4)
s=S3((-1.25,1.25),(-1.25,1.25),(-1.25,1.25),None,box=False,view=(-34,22),scale=(1,1,1)); k=.5
V_=[(i,j,l) for i in(-k,k) for j in(-k,k) for l in(-k,k)]
for ax_ in range(3):
    for sg in(-1,1):
        fc=[v for v in V_ if v[ax_]==sg*k]; fc=[fc[0],fc[1],fc[3],fc[2]]; s.face3(fc,fc='#cfe2f3',ec=B,lw=1.8,al=.55); a=[0,0,0]; b=[0,0,0]; a[ax_]=sg*k; b[ax_]=sg*1.12; s.arr3(tuple(a),tuple(b),(R,G,O)[ax_],4,lift=.12)
s.pt(0,0,0,None,ms=8,lift=9); s.x=(-1.15,1.15); s.y=(-1.12,1.12)
fig(0,'cube','Three pairs of faces. Each pair gives the change of one component.',[s],w=5.4,h=4.8)
p=P((-1.25,1.35),(-.12,1.95),None,eq=True,xt=[],yt=[.5,1,1.5],xl='x',yl='y')
for y in arange(.1,1.95,.2): p.arr((-1.15,y),(-1.15+.42*y*y*.55+.03,y),'#9fb0bd',2,ms=10); p.arr((.68,y),(.68+.42*y*y*.55+.03,y),'#9fb0bd',2,ms=10)
p.ell(0,1,.5,.5,ec=K,lw=3).arr((-.02,.5),(.02,.5),K,2,ms=20).arr((.02,1.5),(-.02,1.5),K,2,ms=20)
p.arr((-.08,.4),(.08,.4),G,4,ms=16).arr((-.42,1.62),(.42,1.62),R,5,ms=22).txt(0,.24,'with you, weak',c=G,fs=14,bg=True).txt(0,1.78,'against you, strong',c=R,fs=14,bg=True).txt(.25,1,'your walk',fs=14)
fig(0,'vote','The strong flow at the top wins the vote. The circulation is negative.',[p],w=6.2,h=5)
q=P((-2.6,2.9),(-2,2),None,eq=True,axes=False).rect(-1.1,-.8,2.2,1.6,'#cfe2f3',B,1.2).arr((-1.0,-.8),(1.0,-.8),R,4.4).arr((1.1,-.7),(1.1,.7),G,4.4).arr((1.0,.8),(-1.0,.8),R,4.4).arr((-1.1,.7),(-1.1,-.7),G,4.4).txt(0,-1.2,'$+P$',c=R,fs=18).txt(0,1.15,'$-P$',c=R,fs=18).txt(1.62,0,'$+Q$',c=G,fs=18).txt(-1.62,0,'$-Q$',c=G,fs=18)
fig(0,'walk','The walk around the rectangle. The signs say with or against the axis.',[q],w=5.8,h=4.2)
s=S3((0,3.6),(-.3,2.4),(-.2,2.2),None,box=False,view=(-46,20),scale=(1.1,.95,.85)); th_=linspace(0,2*pi,80)
s.face3([(2,-.2,0),(2,2.3,0),(2,2.3,2.1),(2,-.2,2.1)],fc='#d7e6f5',ec=B,lw=1.6,al=.75,lift=-2).face3([(2,1+.55*cos(t),1+.55*sin(t)) for t in th_],fc='#f6c48a',ec='none',al=.85,lift=1).cur(lambda t:(2,1+.55*cos(t),1+.55*sin(t)),0,2*pi,O,4,lift=3)
for t in(.6,2.7,4.8): s.arr3((2,1+.55*cos(t-.12),1+.55*sin(t-.12)),(2,1+.55*cos(t+.12),1+.55*sin(t+.12)),O,4,lift=4,ms=20)
s.arr3((2,1,1),(3.5,1,1),R,5,lift=5).pt(2,1,1,None,ms=8,lift=6).t3(3.62,1,.98,'2',c=R,fs=20,ha='left').t3(2,.18,1.85,'plane $x=2$',c=B,fs=16).arr3((0,-.3,0),(.9,-.3,0),K,1.8,t='$x$',dy=-.1,lift=0).arr3((0,-.3,0),(0,.7,0),K,1.8,t='$y$',dx=.1,lift=0).arr3((0,-.3,0),(0,-.3,.8),K,1.8,t='$z$',dy=.1,lift=0)
fig(0,'slice','Within the plane the water turns with 2. The arrow for it stands perpendicular.',[s],w=7,h=4.9)
n=array((2.,1,2))/3; cu=array((2.,0,3)); e1=cross(n,(0,1,0)); e1=e1/linalg.norm(e1); e2=cross(n,e1); T3=lambda v:tuple(v); lp=lambda t,r=.75:T3(r*(cos(t)*e1+sin(t)*e2))
s=S3((-1.6,2.6),(-1.6,1.9),(-1.3,3.2),None,box=False,view=(-50,24),scale=(1.0,.85,1.08)).face3([T3(1.35*(i*e1+j*e2)) for i,j in((-1,-1),(1,-1),(1,1),(-1,1))],fc='#d7e6f5',ec=B,lw=1.6,al=.8,lift=-2).face3([lp(t) for t in th_],fc='#f6c48a',ec='none',al=.9,lift=1).cur(lp,0,2*pi,O,3.6,lift=3)
sg=1 if dot(cross(e1,e2),n)>0 else -1
for t in(.4,2.5,4.6): s.arr3(lp(t-sg*.1),lp(t+sg*.1),O,3.6,lift=4,ms=18)
pr=dot(cu,n)*n; s.arr3((0,0,0),T3(pr),G,5.4,lift=5).arr3((0,0,0),T3(cu),R,4.4,lift=6).seg3(T3(cu),T3(pr),K,2,'--',lift=6).t3(*(cu+array((-.22,0,.16))),'curl $(2,0,3)$',c=R,fs=16,ha='right').t3(*(pr+array((.12,0,-.05))),'part along $\\hat n$: 3.33',c=G,fs=16,ha='left')
s.x=(-1.9,1.9); s.y=(-1.3,1.35)
fig(0,'paddle','A tilted loop measures only the part of the curl along its axis.',[s],w=7,h=5)
p=P((-.7,4.7),(-.7,3.7),None,axes=False,eq=True,xt=[],yt=[]); 
for i in range(4):
    for j in range(3): p.rect(i,j,1,1,'#eef4f9' if (i+j)%2 else '#dfeaf4','#8fa3b3',1.2)
for i in range(1,4):
    for j in range(3): p.arr((i+.02,j+.62),(i+.3,j+.62),'#7f8c97',2,ms=10).arr((i-.02,j+.38),(i-.3,j+.38),'#7f8c97',2,ms=10)
for i in range(4):
    for j in range(1,3): p.arr((i+.62,j+.02),(i+.62,j+.3),'#7f8c97',2,ms=10).arr((i+.38,j-.02),(i+.38,j-.3),'#7f8c97',2,ms=10)
for j in range(3): p.arr((4,j+.5),(4.55,j+.5),R,3.6,ms=16).arr((0,j+.5),(-.55,j+.5),R,3.6,ms=16)
for i in range(4): p.arr((i+.5,3),(i+.5,3.55),R,3.6,ms=16).arr((i+.5,0),(i+.5,-.55),R,3.6,ms=16)
p.rect(0,0,4,3,'none',K,2.6)
fig(0,'tiles','The gray pairs cancel. The red arrows at the border are left.',[p],w=6.4,h=5)
