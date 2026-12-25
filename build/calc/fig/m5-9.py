from numpy import *
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch
def cr(s,k,dx=0,dy=0,ky=None):
    a,b=s.x; m=(a+b)/2+dx; s.x=(m-(b-a)/2*k,m+(b-a)/2*k); a,b=s.y; m=(a+b)/2+dy; s.y=(m-(b-a)/2*(ky or k),m+(b-a)/2*(ky or k)); return s
def bx(p,x,y,w,h,t,fc,ec,fs=17,c=K,lw=2):
    p.op(lambda ax:ax.add_patch(FancyBboxPatch((x-w/2,y-h/2),w,h,boxstyle='round,pad=0,rounding_size=.14',fc=fc,ec=ec,lw=lw,zorder=3))); return p.txt(x,y,t,c=c,fs=fs)
f=lambda x,y:2+.3*x-.35*x*x-.25*y*y+.2*y; X=lambda t:1.2*cos(t); Y=lambda t:1.0*sin(t)+.12*cos(2*t)
s=S3((-1.6,1.6),(-1.6,1.6),(0,2.6),None,box=False,view=(-52,22),scale=(1,1,.95)).psurf(lambda r,t:(r*X(t),r*Y(t),f(r*X(t),r*Y(t))),(0,1),(0,2*pi),c='#9cc3e6',n=(14,54),al=.9).face3([(X(t),Y(t),0) for t in linspace(0,2*pi,70)],fc='#f6d7b6',ec=None,al=.8).cur(lambda t:(X(t),Y(t),f(X(t),Y(t))),0,2*pi,R,3.6,lift=.15).cur(lambda t:(X(t),Y(t),0),0,2*pi,O,3.6,lift=.15)
for t in(.2,1.8,3.4,4.9): s.dash3((X(t),Y(t),f(X(t),Y(t))-.1),(X(t),Y(t),.05)) if hasattr(s,'dash3') else s.seg3((X(t),Y(t),f(X(t),Y(t))-.1),(X(t),Y(t),.05),D,1.8,'--',lift=.1)
s.t3(.1,-.35,1.95,'$S$',fs=21,bg=False).t3(X(.25)*1.2,Y(.25)*1.6,f(X(.25),Y(.25)),'$C$',c=R,fs=21,bg=False).t3(X(.25)*1.24,Y(.25)*1.7,0,'$C_1$',c='#a85708',fs=21,bg=False).t3(0,0,0,'$D$',fs=21,bg=False)
fig(1,'plan','The surface $S$ and its shadow $D$ on the floor.',[cr(s,.8,0,-.12)],w=6,h=4.7)

# which surfaces are graphs
a=S3((-1.3,1.3),(-1.3,1.3),(0,2.5),'one point: a graph',box=False,view=(-52,20),scale=(1,1,.95)).psurf(lambda r,t:(r*cos(t),r*sin(t),1.7-.9*r*r+.25*r*cos(t)),(0,1.1),(0,2*pi),c='#9cc3e6',n=(12,40),al=.85).seg3((.35,-.2,0),(.35,-.2,1.62),D,2.4,'--',lift=0).seg3((.35,-.2,1.68),(.35,-.2,2.5),K,2.8,lift=5).pt(.35,-.2,1.66,None,c=R,ms=11,lift=6)
b=S3((-1.3,1.3),(-1.3,1.3),(0,2.5),'two points: no graph',box=False,view=(-52,20),scale=(1,1,.95)).psurf(lambda u,t:(sin(u)*cos(t),sin(u)*sin(t),1.2+cos(u)),(0,pi),(0,2*pi),c='#f4c89c',n=(18,40),al=.55).seg3((.35,-.2,0),(.35,-.2,2.5),K,2.8,lift=5).pt(.35,-.2,1.2+sqrt(1-.1625),None,c=R,ms=11,lift=6).pt(.35,-.2,1.2-sqrt(1-.1625),None,c=R,ms=11,lift=6)
c=S3((-1.3,1.3),(-1.3,1.3),(0,2.5),'the upper half: a graph',box=False,view=(-52,20),scale=(1,1,.95)).psurf(lambda u,t:(sin(u)*cos(t),sin(u)*sin(t),1.2+cos(u)),(0,pi/2),(0,2*pi),c='#9cc3e6',n=(10,40),al=.85).seg3((.35,-.2,0),(.35,-.2,2.08),D,2.4,'--',lift=0).seg3((.35,-.2,2.13),(.35,-.2,2.6),K,2.8,lift=5).pt(.35,-.2,1.2+sqrt(1-.1625),None,c=R,ms=11,lift=6)
fig(2,'graph','Hold a vertical stick through the surface and count.',[cr(a,.74),cr(b,.74),cr(c,.74)],w=10.5,h=4.2)

# the plan as a diagram
p=P((0,12),(0,8.2),None,axes=False)
bx(p,2.9,7.2,4.6,1.35,r'$\iint_S \mathrm{curl}\,\vec F\cdot d\vec S$','#dce9f6',B,19); bx(p,9.1,7.2,4.6,1.35,r'$\oint_C \vec F\cdot d\vec r$','#f9dcd8',R,19); bx(p,9.1,4.2,4.6,1.25,r'$\oint_{C_1} M\,dx+N\,dy$','#fbe6d0',O,19); bx(p,6,.95,10.8,1.35,r'$\iint_D\;[\,\cdots]\;dA$','#dcefdc',G,20)
p.arr((2.9,6.45),(2.9,1.72),K,3.2).arr((9.1,6.45),(9.1,4.92),K,3.2).arr((9.1,3.5),(9.1,1.72),K,3.2).txt(3.15,4.2,'the surface is\na map of $D$',ha='left',fs=16).txt(8.8,5.7,'chain rule',ha='right',fs=16).txt(8.8,2.6,"Green's theorem",ha='right',fs=16)
fig(3,'bridge','Two ways down. Below, both sides can be compared.',[p],w=8.2,h=5.4)

# the example surface
g=lambda x,y:1+x*y
def ex(s,al=.85):
    s.surf(g,'#9cc3e6',(0,1),(0,2),n=12,al=al).face3([(0,0,0),(1,0,0),(1,2,0),(0,2,0)],fc='#f6d7b6',ec=O,lw=3,al=.8,lift=-2)
    for q,e in(((0,0),(1,0)),((1,0),(1,2)),((1,2),(0,2)),((0,2),(0,0))): s.cur(lambda t:(q[0]+t*(e[0]-q[0]),q[1]+t*(e[1]-q[1]),g(q[0]+t*(e[0]-q[0]),q[1]+t*(e[1]-q[1]))),0,1,R,3.8,lift=.5)
    for q in((0,0),(1,0),(1,2),(0,2)): s.seg3((q[0],q[1],0),(q[0],q[1],g(*q)),D,1.7,'--',lift=-1)
    return s
s=ex(S3((0,1.2),(0,2.3),(0,3.2),None,box='axes',view=(-60,20),scale=(.75,1.25,1.15),step=(1,1,1)))
s.pt(1,2,3,None,c=R,ms=9,lift=9).pt(0,0,1,None,c=R,ms=9,lift=9).pt(1,0,1,None,c=R,ms=9,lift=9).pt(0,2,1,None,c=R,ms=9,lift=9).t3(1,2.12,3.12,'height 3',fs=16,c=R).t3(1,-.2,.95,'1',fs=17,c=R,bg=False).t3(.12,.08,1.27,'1',fs=17,c=R,bg=False).t3(.08,2.2,.95,'1',fs=17,c=R,bg=False).t3(.5,1,0,'$D$',fs=20,bg=False)
fig(4,'example','Our example: $z=1+xy$ above a rectangle.',[cr(s,.98)],w=6,h=5)

# tangent arrows and normal
x0,y0=.45,.45; h=lambda x,y:1+.5*x+.3*y-.16*x*x-.12*y*y
s=S3((-.2,1.4),(-.2,1.7),(.7,2.4),None,box=False,view=(-34,30),scale=(1,1.1,1)).surf(h,'#9cc3e6',(0,1.35),(0,1.6),n=12,al=.75)
A=array([x0,y0,h(x0,y0)]); rx=array([1,0,.5-.32*x0])*.62; ry=array([0,1,.3-.24*y0])*.72; n=cross(rx,ry); n=n/sqrt((n**2).sum())*.85
s.face3([tuple(A),tuple(A+rx*.55),tuple(A+rx*.55+ry*.55),tuple(A+ry*.55)],fc='#f0b27a',ec=O,lw=2,al=.95,lift=2).arr3(tuple(A),tuple(A+rx),B,4.6,lift=6,ms=22).arr3(tuple(A),tuple(A+ry),G,4.6,lift=6,ms=22).arr3(tuple(A),tuple(A+n),R,4.6,lift=7,ms=22)
s.t3(*(A+rx*1.16),r'$\vec r_x$',c=B,fs=22,bg=False).t3(*(A+ry*1.17),r'$\vec r_y$',c=G,fs=22,bg=False).t3(*(A+n*1.13),r'$\vec r_x\times\vec r_y$',c=R,fs=21,bg=False)
fig(5,'normal','East, north, and the arrow perpendicular to both.',[cr(s,.8)],w=6,h=4.6)

# matching pairs
W=[]
for k,(t,c) in enumerate((('counterclockwise and up',R),('clockwise and down',B))):
    s=S3((-1.4,1.4),(-1.4,1.4),(-.6,2),t,box=False,view=(-52,24),scale=(1,1,.8)).psurf(lambda r,u:(r*cos(u),r*sin(u),.9*(1-r*r)),(0,1),(0,2*pi),c='#cfe0f1',n=(12,44),al=.8).cur(lambda u:(cos(u),sin(u),0),0,2*pi,c,4,lift=.6)
    for u in(-2.6,-1.6,-.6,.4,1.6,2.7):
        d=.16 if k==0 else -.16; s.arr3((cos(u-d),sin(u-d),0),(cos(u+d),sin(u+d),0),c,4,lift=8 if u<.6 and u>-2.8 else -1,ms=26)
    s.arr3((0,0,.9),(0,0,1.85),c,5,lift=8,ms=26) if k==0 else s.arr3((0,0,.85),(0,0,-.35),c,5,lift=8,ms=26)
    W.append(cr(s,.78))
fig(6,'pairs','Two pairs that fit: walk and normal.',W,w=9,h=4)

# edge above its shadow, unrolled
s=ex(S3((0,1.2),(0,2.3),(0,3.2),'edge and shadow',box=False,view=(-60,20),scale=(.75,1.25,1.15)),.35)
for t in(.5,1,1.5): s.seg3((1,t,0),(1,t,1+t),D,1.4,'--',lift=3)
s.t3(1.0,1.2,2.72,'$C$',c=R,fs=20,bg=False).t3(1.34,1.0,0,'$C_1$',c='#a85708',fs=20,bg=False)
p=P((-.35,6.5),(-.35,3.7),'height along the way',xt=[(1,'1'),(3,'3'),(4,'4'),(6,'6')],yt=[(1,'1'),(2,'2'),(3,'3')],xl='way',yl='z')
p.poly([(0,0),(0,1),(1,1),(3,3),(4,1),(6,1),(6,0)],fc='#f9dcd8',ec='none',al=.6)
for q,e in(((0,1),(1,1)),((1,1),(3,3)),((3,3),(4,1)),((4,1),(6,1))): p.seg(q,e,R,4)
p.txt(.5,1.35,'bottom',fs=13).txt(1.72,2.45,'right',fs=13).txt(3.95,2.35,'top',fs=13).txt(5,1.35,'left',fs=13)
fig(7,'above','Red: the edge. Orange: its shadow with the same $x$ and $y$.',[cr(s,.98),p],w=9.8,h=4.3,wr=(1,1.15))

# climbing
u,v,m,k=1.7,1.3,.5,.55; e=lambda x,y:.25+m*x+k*y
s=S3((-.1,2.0),(-.1,1.7),(0,2.2),None,box=False,view=(-40,20),scale=(1.1,1,.95)).face3([(0,0,e(0,0)),(u,0,e(u,0)),(u,v,e(u,v)),(0,v,e(0,v))],fc='#9cc3e6',ec=B,lw=1.6,al=.55)
z0=e(0,0)
s.arr3((0,0,z0),(u,0,z0),K,3.4,lift=6,ms=20).arr3((u,0,z0),(u,0,e(u,0)),B,4.2,lift=6,ms=20).arr3((u,0,e(u,0)),(u,v,e(u,0)),K,3.4,lift=6,ms=20).arr3((u,v,e(u,0)),(u,v,e(u,v)),G,4.2,lift=6,ms=20).arr3((0,0,z0),(u,v,e(u,v)),R,3.8,lift=7,ms=22)
s.t3(u/2,0,z0-.17,'$dx$',fs=20,bg=False).t3(u+.14,-.05,(z0+e(u,0))/2-.05,'$z_x\\,dx$',c=B,fs=20,bg=False,ha='left').t3(u,v*.62,e(u,0)-.2,'$dy$',fs=20,bg=False).t3(u+.05,v+.04,(e(u,0)+e(u,v))/2,'$z_y\\,dy$',c=G,fs=20,bg=False,ha='left')
fig(8,'climb','The red step climbs $dz=z_x\\,dx+z_y\\,dy$.',[cr(s,.9,.12)],w=6.6,h=4.7)

# the flat field
p=P((-.75,1.75),(-.55,2.55),None,xt=[(1,'1')],yt=[(1,'1'),(2,'2')],eq=True).rect(0,0,1,2,'#fbe6d0',O,3.4,.8)
V=lambda x,y:(2*y+x*y*y,2*x+2*x*x*y)
for x in(.0,.25,.5,.75,1.0):
    for y in(0,.4,.8,1.2,1.6,2.0):
        q=V(x,y); r=hypot(*q)
        if r>.05: p.arr((x,y),(x+q[0]*.034,y+q[1]*.034),D,1.6,ms=11)
p.arr((.3,0),(.62,0),O,4.2,ms=22).arr((1,.85),(1,1.25),O,4.2,ms=22).arr((.68,2),(.34,2),O,4.2,ms=22).arr((0,1.2),(0,.8),O,4.2,ms=22)
p.txt(.5,-.28,'0',fs=22,c='#a85708').txt(1.42,1.05,'$+8$',fs=22,c='#a85708').txt(.5,2.3,'$-6$',fs=22,c='#a85708').txt(-.38,1.05,'0',fs=22,c='#a85708')
fig(9,'flat','The flat field $(M,N)$. All four sides: $0+8-6+0=2$.',[p],w=5.6,h=5.6)

# the tree
p=P((0,10),(0,7),None,axes=False)
def ln(a,b,c,w=2.4):
    a,b=array(a,float),array(b,float); d=(b-a)/hypot(*(b-a))*.53; p.seg(tuple(a+d),tuple(b-d),c,w)
ln((5,6.1),(1.7,3.5),R,5); ln((5,6.1),(5,3.5),D,2.2); ln((5,6.1),(8.3,3.5),B,5); ln((8.3,3.5),(6.7,.95),B,5); ln((8.3,3.5),(9.4,.95),D,2.2)
for x_,y_,t,c in((5,6.1,'$Q$',K),(1.7,3.5,'$x$',R),(5,3.5,'$y$',D),(8.3,3.5,'$z$',B),(6.7,.95,'$x$',B),(9.4,.95,'$y$',D)): p.ell(x_,y_,.52,.52,fc='white',ec=c,lw=2.6).txt(x_,y_,t,c=c,fs=22)
p.txt(2.3,5.35,'$Q_x$',c=R,fs=21).txt(7.6,5.35,'$Q_z$',c=B,fs=21).txt(6.75,2.35,'$z_x$',c=B,fs=21).txt(1.7,2.5,'directly',c=R,fs=16).txt(3.9,1.0,'through the height',c=B,fs=16)
fig(10,'tree','Two ways from $x$ to $Q$: $Q_x+Q_z\\,z_x$.',[p],w=6.6,h=4.7)

# ten terms
p=P((0,15),(0,4.6),None,axes=False)
T=[('$Q_x$','$-P_y$',G),('$Q_z z_x$','$-P_z z_y$',None),('$R_x z_y$','$-R_y z_x$',None),('$R_z z_x z_y$','$-R_z z_y z_x$',D),('$R\\,z_{yx}$','$-R\\,z_{xy}$',D)]
FC={'g':('#dcefdc',G),'b':('#dce9f6',B),'o':('#fbe6d0',O),'d':('#efefef',D)}
CO=[('g','g'),('b','o'),('o','b'),('d','d'),('d','d')]
for i,(u_,v_,_) in enumerate(T):
    x_=1.6+2.95*i
    for j,t in enumerate((u_,v_)):
        fc,ec=FC[CO[i][j]]; bx(p,x_,3.35-1.75*j,2.6,1.2,t,fc,ec,19)
    if i>2: p.seg((x_-1.15,3.35-1.75-.5),(x_+1.15,3.35+.5),R,3)
fig(11,'terms','Blue: with $z_x$. Orange: with $z_y$. Green: alone. Gray: cancelled.',[p],w=10.5,h=3.5)

# ball in six pieces
s=S3((-1.9,1.9),(-1.9,1.9),(-1.9,1.9),None,box=False,view=(-52,20),scale=(1,1,1)); q=.42
def cube(u,v,k,sg):
    a,b=tan(u),tan(v); r=sqrt(1+a*a+b*b); w=[a/r,b/r]; w.insert(k,sg/r); w[k]=w[k]+sg*q; return tuple(w)
import builtins
for k,sg,c in((0,-1,'#cfe0f1'),(1,1,'#f6d7b6'),(2,-1,'#d5ead5'),(2,1,'#9fce9f'),(0,1,'#9cc3e6'),(1,-1,'#f0b27a')):
    if k==2 and sg==1:
        def top(r,t):
            m=pi/4; u0,v0=cos(t),sin(t); e=m/maximum(abs(u0),abs(v0)); d=.36+(e-.36)*r; return cube(d*u0,d*v0,2,1)
        s.psurf(top,(0,1),(0,2*pi),c=c,n=(6,48),al=1).cur(lambda t:top(0,t),0,2*pi,R,4.4,lift=6)
    else: s.psurf(lambda u,v:cube(u,v,k,sg),(-pi/4,pi/4),(-pi/4,pi/4),c=c,n=(8,8),al=1)
fig(12,'pieces','Six pieces, each one a graph in one direction. Red: the only true edge.',[cr(s,.7)],w=5.8,h=5.2)

# direct and indirect effect
p=P((0,12),(0,6.2),None,axes=False)
bx(p,1.9,1.3,3.2,1.3,'exercise','#f9dcd8',R,18); bx(p,10,1.3,3.4,1.3,'blood pressure','#efefef',K,17); bx(p,6,5.1,3,1.3,'weight','#dce9f6',B,18)
p.arr((3.6,1.3),(8.2,1.3),R,4,ms=24).arr((2.4,2.05),(4.75,4.35),B,4,ms=24).arr((7.25,4.35),(9.6,2.05),B,4,ms=24)
p.txt(5.9,.78,'$-1.5$',c=R,fs=21).txt(2.75,3.55,'$-2$',c=B,fs=21).txt(9.25,3.55,'$0.5$',c=B,fs=21).txt(5.95,2.55,'$-1.5+(-2)\\cdot0.5=-2.5$',fs=18)
fig(13,'effects','The direct way (red) and the way through the weight (blue).',[p],w=7.4,h=4.2)
