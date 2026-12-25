from numpy import *
n=array((1,0,.55)); n=n/linalg.norm(n); e1=array((0,1,0)); e2=cross(n,e1); F=array((1.5,0,0)); k=.75; V_=[k*(i*e1+j*e2) for i,j in((-1,-1),(1,-1),(1,1),(-1,1))]
s=S3((-1.8,2.3),(-1.5,1.5),(-1.4,1.4),None,box=False,view=(18,16),scale=(1.3,.95,.88))
for y in(-.45,.45):
    for z in(-.35,.35): s.arr3((-1.7,y,z),(2.2,y,z),'#8fa3b3',1.8,lift=-2)
W=[v+F for v in V_]
s.face3([tuple(v) for v in V_],fc=O,ec='#a85708',lw=2,al=.75,lift=1).face3([tuple(v) for v in W],fc='#cfe2f3',ec=B,lw=1.4,al=.5)
for i in range(4): s.seg3(tuple(V_[i]),tuple(W[i]),B,1.4,lift=1)
s.arr3((0,0,0),tuple(F),B,3.6,lift=9).arr3((0,0,0),tuple(n*1.25),R,3.6,lift=9).t3(1.62,0,-.16,'$\\vec F$',c=B,fs=20).t3(*(n*1.42),'$\\hat n$',c=R,fs=20).t3(-.45,0,-.95,'net',c=K,fs=15)
fig(1,'net','What passes in one second is a slanted box: base times $\\vec F\\cdot\\hat n$.',[s],w=7,h=4.6)
G_=random.default_rng(3)
def air(ti,n,v,l):
    p=P((-.05,2.6),(-.1,1.12),ti,axes=False,xt=[],yt=[]).rect(0,0,1.6,1,'#f1f5f8',D,1.4); X_=(arange(n)*.618034)%1*1.5+.05; Y_=(arange(n)+.5)/n*.9+.05
    p.op(lambda ax:ax.plot(X_,Y_,'o',color='#7c4d9e',ms=4.6,ls='none',zorder=4)); p.seg((1.6,0),(1.6,1),O,6)
    for y in(.2,.5,.8): p.arr((1.7,y),(1.7+v,y),B,3.4)
    return p.txt(1.7,1.06,l,c=B,fs=13.5,ha='left')
fig(0,'air','Left: a thick, slow cloud. Right: a thin, fast cloud. The same number of particles passes the door.',[air('density 200',64,.36,'speed 0.1'),air('density 100',32,.72,'speed 0.2')],w=10.4,h=3.2)
p=P((-1.4,3.1),(-1.35,1.45),'cut lengthwise',axes=False,xt=[],yt=[]).poly([(-1.2,1),(2.9,1),(2.9,1.16),(-1.2,1.16)],fc='#e9b7b0',ec='none').poly([(-1.2,-1),(2.9,-1),(2.9,-1.16),(-1.2,-1.16)],fc='#e9b7b0',ec='none').seg((-1.2,1),(2.9,1),K,2).seg((-1.2,-1),(2.9,-1),K,2)
for y in arange(-.8,.81,.2): p.arr((0,y),(2.2*(1-y*y),y),R,3)
p.par(lambda t:2.2*(1-t*t),lambda t:t,-1,1,B,2.2,'--').seg((0,-1),(0,1),D,1.6).txt(-.62,.05,'speed 0\nat the wall,\n40 in the\nmiddle',fs=12.5)
q=P((-1.35,1.35),(-1.35,1.35),'cut straight across',eq=True,axes=False,xt=[],yt=[]); C_=__import__('matplotlib.patches',fromlist=['x']).Circle
for i in range(20,0,-1):
    r=i/20; v=1-(r-.025)**2; c=(1-.02*v,.95-.62*v,.93-.68*v); q.op(lambda ax,r=r,c=c:ax.add_patch(C_((0,0),r,fc=c,ec='none',zorder=2)))
q.op(lambda ax:ax.add_patch(C_((0,0),1,fc='none',ec=K,lw=2.4,zorder=5))); q.op(lambda ax:[ax.add_patch(C_((0,0),r,fc='none',ec=K,lw=1.6,ls='--',zorder=5)) for r in(.55,.65)]); q.seg((0,0),(.6*cos(.7),.6*sin(.7)),K,1.8).txt(.17,.3,'$r$',fs=16).txt(.02,-.8,'ring: $2\\pi r\\,dr$',fs=14)
fig(0,'vessel','Fast in the middle, slow at the wall. Add up the rings.',[p,q],w=10,h=4,wr=[1.5,1])
def bag(b,ti):
    s=S3((-1.1,3.4),(-1.2,1.2),(-1.2,1.2),ti,box=False,view=(24,14),scale=(1.6,.853,.853)); r=lambda q,t:(b*(1-q*q),q*cos(t),q*sin(t))
    for y,z in((-.5,.35),(.5,.35),(-.5,-.35),(.5,-.35),(0,.75),(0,-.75)): s.arr3((-1.1,y,z),(-.12,y,z),B,2.4,lift=-1)
    s.psurf(r,(0,1),(0,2*pi),c='#ecb06e',n=(12,36),al=.8,mesh=2).cur(lambda t:r(1,t),0,2*pi,K,4,lift=.05)
    for y,z in((.45,.35),(-.45,.35),(0,-.6)): x=b*(1-y*y-z*z); s.arr3((x+.03,y,z),(x+.8,y,z),B,2.4,lift=2)
    s.x=(-1.75,.15) if b==0 else (-1.75,1.5); s.y=(-.95,.95); return s
fig(0,'bag','The same ring, two nets. The same water passes through both.',[bag(0,'flat net: area 3.14, flux 9.42'),bag(2.2,'bag: area 9.83, flux 9.42')],w=9.6,h=4.2,wr=[1,1.7])
bw=lambda u,v:(u,2*v,(u*u+v*v)); q0=array((1.,4,5)); a=array((1.,0,2)); b=array((0.,2,4)); c=array((-4.,-4,2))
s=S3((-.4,2.4),(1.2,5.8),(0,11.5),None,box=False,view=(-14,26),scale=(1,1,.95)); s.psurf(bw,(-.2,2.1),(.7,2.75),c='#9cc3e6',n=22,al=.8,mesh=3)
pl=lambda i,j:tuple(q0+i*a+j*b); s.face3([pl(-.75,-.45),pl(.75,-.45),pl(.75,.45),pl(-.75,.45)],fc='#f3c48f',ec=O,lw=1.8,al=.75,lift=5)
s.arr3(tuple(q0),tuple(q0+a*.75),B,4.4,lift=8).arr3(tuple(q0),tuple(q0+b*.45),R,4.4,lift=8).arr3(tuple(q0),tuple(q0+c*.36),G,4.4,lift=8).pt(1,4,5,None,lift=9,ms=8)
s.t3(*(q0+a*.75+array((.16,0,.2))),'$\\vec r_u$',c=B,fs=20).t3(*(q0+b*.45+array((.1,0,.75))),'$\\vec r_v$',c=R,fs=20).t3(*(q0+c*.36+array((-.1,0,1.0))),'normal',c=G,fs=16)
fig(0,'tangent','Two tangent arrows fix the plane. The green arrow is perpendicular to both.',[s],w=7,h=5)
s=S3((-1.1,1.1),(-2.2,2.2),(0,2.6),None,box=False,view=(-38,26),scale=(1,1,.62)); nb=lambda u,v:array((-2*u,-v,1))/sqrt(4*u*u+v*v+1)
s.psurf(bw,(-1,1),(-1,1),c='#9cc3e6',n=20,al=.85,mesh=4)
for u in(-.8,0,.8):
    for v in(-.8,0,.8): q=array(bw(u,v)); e=nb(u,v)*.62; s.arr3(tuple(q),tuple(q+e),G,3,lift=.6).pt(*q,None,ms=5,lift=.4)
fig(0,'units','One unit normal for each point. All have the same length.',[s],w=7,h=4.6)
A=array((1.7,.1,.35)); C=array((.1,1.5,.75)); N_=cross(A,C); N_=N_/linalg.norm(N_)*1.5; T3=lambda v:tuple(v); o=array((0.,0,0))
s=S3((-.9,2.2),(-.3,2.2),(-.2,1.9),None,box=False,view=(-28,24),scale=(1.1,1,.95)).face3([T3(o),T3(A),T3(A+C),T3(C)],fc='#f3c48f',ec=O,lw=1.8,al=.9).arr3(T3(o),T3(A),B,3.8,lift=5).arr3(T3(o),T3(C),R,3.8,lift=5).arr3(T3(o),T3(N_),G,5,lift=5)
s.t3(*(A*.55+array((0,-.2,-.12))),'$\\vec r_u\\,du$',c=B,fs=18).t3(*(C*.6+array((.33,0,-.02))),'$\\vec r_v\\,dv$',c=R,fs=18).t3(*(N_+array((0,0,.0))),'$d\\vec S$',c=G,fs=20,dx=-12,ha='right').t3(*((A+C)*.55+array((.08,0,-.05))),'area $dS$',c='#7a3f05',fs=16,bg=False)
fig(0,'arrow','$d\\vec S$ has the direction of the normal. Its length is the area $dS$.',[s],w=7,h=4.8)
def rf(ti,g,parts=1):
    p=P((-1.7,1.7),(-.55,2.6),ti,axes=False,xt=[],yt=[]); X_=linspace(-1.2,1.2,61); H_=g(X_)
    for x in arange(-1.5,1.51,.25):
        hit=abs(x)<=1.2; y1=float(g(array([x]))[0]) if hit else 0; p.arr((x,2.45),(x,y1+.02),B if hit else '#b8c4ce',2.2 if hit else 1.6)
    return p.poly([(-1.2,0)]+list(zip(X_,H_))+[(1.2,0)],fc='#f0e6d6',ec='none').par(lambda t:t,lambda t:g(array([t]))[0],-1.2,1.2,'#a85708',5).seg((-1.65,0),(1.65,0),K,2.4).seg((-1.2,-.16),(1.2,-.16),G,5).txt(0,-.42,'ground',c=G,fs=14)
fig(0,'rain','The same drops hit all three roofs. Only the ground below counts.',[rf('flat',lambda x:.55+0*x),rf('steep',lambda x:1.75-1.2*abs(x)),rf('curved',lambda x:.45+.55*sqrt(clip(1.44-x*x,0,9))*1.4)],w=10.6,h=3.6)
