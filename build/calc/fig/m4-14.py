from numpy import *
def cr(s,k,dx=0,dy=0,ky=None):
    a,b=s.x; m=(a+b)/2+dx; s.x=(m-(b-a)/2*k,m+(b-a)/2*k); a,b=s.y; m=(a+b)/2+dy; s.y=(m-(b-a)/2*(ky or k),m+(b-a)/2*(ky or k)); return s
sp=lambda t,p,k=1:(k*sin(p)*cos(t),k*sin(p)*sin(t),k*cos(p)); s=S3((-1.7,1.7),(-1.7,1.7),(-1.6,1.6),'closed: outward',box=False,view=(-40,18),scale=(1,1,.94)).psurf(sp,(0,2*pi),(0,pi),c='#9cc3e6',n=(40,24),al=.9)
for p in(.03,pi/3,2*pi/3,pi-.03):
    for t in(arange(0,2*pi,pi/3) if .1<p<3 else [0]): s.arr3(sp(t,p),sp(t,p,1.55),R,2.6,lift=.02)
f=lambda x,y:1-x*x-y*y; q=S3((-1.3,1.3),(-1.3,1.3),(0,2),'open: upward was chosen',box=False,view=(-40,24),scale=(1,1,.8)).psurf(lambda r,t:(r*cos(t),r*sin(t),1-r*r),(0,1),(0,2*pi),c='#f0c088',n=(16,40),al=.92).face3([(cos(t),sin(t),0) for t in linspace(0,2*pi,60)],fc='#cfd8df',ec=D,lw=1.4,lift=-4)
for r in(0,.62):
    for t in(arange(0,2*pi,pi/3) if r else [0]): x,y=r*cos(t),r*sin(t); N=array((2*x,2*y,1))/sqrt(4*r*r+1)*.65; q.arr3((x,y,f(x,y)),(x+N[0],y+N[1],f(x,y)+N[2]),R,2.6,lift=.02)
fig(1,'outward','Closed surface: outward. Open surface: somebody says which side.',[cr(s,.64,ky=.78),cr(q,.64,ky=.78)],w=9.6,h=4.5)
g=lambda x,y:x*x/4+x*y/2; q0=array((1.,1,.75)); N_=array((-2.,-1,2)); T3=lambda v:tuple(v); e1=array((2.,0,2)); e2=array((0.,1,.5))
s=S3((-1.3,2.3),(-.3,2.3),(-.2,3),None,box=False,view=(2,20),scale=(1.05,.9,.95)).psurf(lambda a,b:(a,b,g(a,b)),(0,2),(0,2),c='#9cc3e6',n=20,al=.85,mesh=4)
pl=lambda i,j:T3(q0+i*e1+j*e2); s.face3([pl(-.3,-.6),pl(.3,-.6),pl(.3,.6),pl(-.3,.6)],fc='#f3c48f',ec=O,lw=1.8,al=.8,lift=5)
s.arr3(T3(q0),T3(q0+N_),G,3.4,lift=7).arr3(T3(q0),T3(q0+N_/3),R,5.4,lift=9).pt(*q0,None,ms=8,lift=10)
s.t3(*(q0+N_+array((.12,0,.12))),'$(-2,-1,2)$, length 3',c=G,fs=15.5,ha='left').t3(*(q0+N_/3+array((.05,0,.2))),'$\\hat n$, length 1',c=R,fs=16,ha='left')
fig(0,'unit','The green normal divided by its length 3 is the red unit normal.',[cr(s,.8,ky=.82)],w=7.4,h=5)
mb=lambda u,w:((1+w*cos(u/2))*cos(u),(1+w*cos(u/2))*sin(u),w*sin(u/2)); mn=lambda u:array((-cos(u)*sin(u/2),-sin(u)*sin(u/2),cos(u/2)))
s=S3((-1.5,1.7),(-1.6,1.6),(-.75,.85),None,box=False,view=(-72,30),scale=(1.1,1.1,.55)).psurf(mb,(0,2*pi),(-.36,.36),c='#cfdbe6',n=(60,6),al=.92,mesh=2).cur(lambda u:mb(u,0),0,2*pi,D,1.8,'--',lift=.06)
K_=13
for i in range(K_):
    u=2*pi*i/(K_-1); a=array(mb(u,0)); b=a+mn(u)*.62; w=i/(K_-1); c='#%02x%02x%02x'%(int(31+w*170),int(138-w*90),int(76-w*30)); s.arr3(T3(a),T3(b),c,4.6 if i in(0,K_-1) else 2.6,lift=9 if i in(0,K_-1) else .1)
s.pt(1,0,0,None,ms=9,lift=12).t3(1,0,.76,'start',c='#1f8a4c',fs=17).t3(1,0,-.78,'after one round',c='#c9302e',fs=17)
fig(0,'moebius','A strip with only one side. After one round the arrow points to the other side.',[cr(s,.72,ky=.8)],w=8,h=4.6)
o=array((0.,0,0)); A=array((1.,0,0)); C=array((0.,1,0)); F=array((1.,.5,2)); sq=[o,A,A+C,C]
s=S3((-.35,2.5),(-.2,1.9),(0,2.35),None,box=False,view=(-24,16),scale=(1.05,.85,1)).face3([T3(v) for v in sq],fc='#f3c48f',ec=O,lw=2.2,al=.95,lift=-3)
for i in range(4): s.face3([T3(sq[i]),T3(sq[(i+1)%4]),T3(sq[(i+1)%4]+F),T3(sq[i]+F)],fc='#cfe2f3',ec=B,lw=1.6,al=.38,lift=.5)
s.face3([T3(v+F) for v in sq],fc='#cfe2f3',ec=B,lw=2,al=.6,lift=2)
s.arr3(T3(o),T3(F),B,4.6,lift=9).t3(*(F*.62+array((-.13,0,.12))),'$\\vec F\\,\\Delta t$',c=B,fs=19,ha='right').seg3((1,1,2),(1,1,0),K,2.4,'--',lift=8).seg3((1,1,0),(1,.5,0),L,1.2,lift=1)
m=array((.5,.5,0)); s.arr3(T3(m),T3(m+array((0,0,.8))),R,4.2,lift=8).t3(.6,.5,.62,'$\\hat n$',c=R,fs=19,ha='left').t3(1.08,1,1.12,'height $\\vec F\\cdot\\hat n\\,\\Delta t$',c=K,fs=16,ha='left').t3(.62,-.05,-.2,'piece with the area $d\\Sigma$',c='#a85708',fs=16)
fig(0,'prism','Base times height. The height is shorter than the slanted edge.',[cr(s,.88,dy=-.1,ky=.9)],w=7.6,h=5.4)
p=P((-4.6,4.6),(-2.5,2.6),None,axes=False,xt=[],yt=[]); a=linspace(0,2*pi,200); rr=1.25+.32*cos(2*a)-.62*exp(-((a-pi)/.42)**2); X_=rr*cos(a)*.95+.45; Y_=rr*sin(a)*1.35
p.poly(list(zip(X_,Y_)),fc='#e2a59a',ec='#9b4a3c',lw=2.4).par(lambda t:2.15*cos(t)+.2,lambda t:2.25*sin(t),0,2*pi,K,2.2,'--')
p.arr((-3.6,.62),(-.35,.5),R,6.5,ms=26).arr((-.35,-.5),(-3.6,-.62),B,6.5,ms=26)
p.txt(-3.2,1.25,'artery\n60 mg in',c=R,fs=16).txt(-3.2,-1.35,'vein\n48 mg out',c=B,fs=16).txt(.82,0,'12 mg\nstay',c=K,fs=16).txt(3.55,1.5,'closed\nsurface',c=K,fs=15).seg((2.85,1.4),(2.1,1.2),K,1.4)
fig(0,'kidney','The numbers for one minute. Out minus in is −12.',[p],w=8.4,h=4.6)
dm=lambda x,y:2-(x*x+y*y)/2
def dome(ti,floor):
    s=S3((-2.6,2.6),(-2.6,2.6),(-1.2 if floor else -.1,3.1),ti,box=False,view=(-32,9 if floor else 24),scale=(1,1,.82)).psurf(lambda r,t:(r*cos(t),r*sin(t),2-r*r/2),(0,2),(0,2*pi),c='#f0c088',n=(16,44),al=.9,mesh=2).face3([(2*cos(t),2*sin(t),0) for t in linspace(0,2*pi,80)],fc='#cfd8df',ec=D,lw=1.6,lift=-4)
    for r in(0,.95,1.75):
        for t in(arange(.2,2*pi,2*pi/7) if r else [0]): x,y=r*cos(t),r*sin(t); N=array((x,y,1))/sqrt(r*r+1)*.85; s.arr3((x,y,dm(x,y)),(x+N[0],y+N[1],dm(x,y)+N[2]),R,2.6,lift=.03)
    if floor:
        for r in(0,1.3):
            for t in(arange(.5,2*pi,2*pi/6) if r else [0]): x,y=r*cos(t),r*sin(t); s.arr3((x,y,-.02),(x,y,-.9),R,2.6,lift=.1)
    return s
s=dome('the dome',0); C_=__import__('matplotlib.patches',fromlist=['x']).Circle
q=P((-2.7,2.7),(-2.7,2.7),'its floor: the region $D$',eq=True,xl='t',yl='s',xt=[-2,2],yt=[-2,2]); q.op(lambda ax:ax.add_patch(C_((0,0),2,fc='#e3e9ee',ec=K,lw=2.4,zorder=.4)))
for x in arange(-1.75,1.76,.5): h=sqrt(4-x*x); q.seg((x,-h),(x,h),D,1)
h=sqrt(4-1.25**2); q.rect(1.05,-h,.4,2*h,'#f3a951',O,1.6,.85).txt(1.62,2.05,'$\\sqrt{4-t^2}$',fs=15,ha='left',c='#a85708').txt(1.62,-2.1,'$-\\sqrt{4-t^2}$',fs=15,ha='left',c='#a85708'); q.x=(-2.7,3.4)
fig(0,'dome','Left: the dome and its outward normals. Right: its region, cut into strips.',[cr(s,.72,ky=.8),q],w=10,h=4.6)
q=P((-2.7,2.7),(-2.5,2.5),None,eq=True,xl='t',yl='s',xt=[-2,2],yt=[-2,2]); n_=40
for i in range(-n_,n_):
    a,b=2*i/n_,2*(i+1)/n_; m=(a+b)/2; h1,h2=sqrt(max(array([0,4-a*a]))),sqrt(max(array([0,4-b*b]))); w=abs(m)/2*.75; col=(1-.05*w,1-.45*w,1-.85*w) if m>0 else (1-.8*w,1-.42*w,1-.08*w); q.poly([(a,-h1),(b,-h2),(b,h2),(a,h1)],fc=col,ec='none')
q.op(lambda ax:ax.add_patch(C_((0,0),2,fc='none',ec=K,lw=2.4,zorder=5))).dash((-1.3,.9),(1.3,.9),K,1.6).pt(-1.3,.9,None).pt(1.3,.9,None).txt(-1.28,.55,'$-1.3$',fs=16,c=B).txt(1.28,.55,'$+1.3$',fs=16,c='#a85708').txt(-1.05,-.75,'$-$',fs=30,c=B).txt(1.05,-.75,'$+$',fs=30,c='#a85708')
fig(0,'odd','The function $t$ on the disk. Every point has a mirror point with the opposite value.',[q],w=6,h=5)
fig(0,'closed','The closed surface: outward is up on the dome and down on the floor.',[cr(dome(None,1),.8,ky=.8)],w=7,h=4.6)
q=P((-3.2,3.2),(-2.6,2.6),None,eq=True,axes=False,xt=[],yt=[])
for i in range(12):
    t=2*pi*i/12+.13; c,d=cos(t),sin(t); q.seg((.2*c,.2*d),(2.5*c,2.5*d),'#e8c65a',1.4).arr((c,d),(1.72*c,1.72*d),O,4).arr((2*c,2*d),(2.26*c,2.26*d),O,3,ms=11)
q.op(lambda ax:[ax.add_patch(C_((0,0),r,fc='none',ec=c,lw=2.8,zorder=4)) for r,c in((1,B),(2,G))]).op(lambda ax:ax.add_patch(C_((0,0),.17,fc='#f6c945',ec='#a8842a',lw=1.6,zorder=6)))
q.txt(-3.15,2.3,'$R=1$\nstrength 1\narea $4\\pi$',c=B,fs=15,ha='left').txt(3.15,2.3,'$R=2$\nstrength ¼\narea $16\\pi$',c=G,fs=15,ha='right')
fig(0,'lamp','Four times the area, a quarter of the strength. Both products are $4\\pi$.',[q],w=7,h=5.4)
