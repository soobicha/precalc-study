from numpy import *
def cr(s,k,dx=0,dy=0,ky=None):
    a,b=s.x; m=(a+b)/2+dx; s.x=(m-(b-a)/2*k,m+(b-a)/2*k); a,b=s.y; m=(a+b)/2+dy; s.y=(m-(b-a)/2*(ky or k),m+(b-a)/2*(ky or k)); return s
def box(s,a,b,c,A,B_,C,fc,ec,al,lw=1.2,lift=0):
    v=lambda i,j,k:((a,A)[i],(b,B_)[j],(c,C)[k])
    for F in(((0,0,0),(1,0,0),(1,1,0),(0,1,0)),((0,0,1),(1,0,1),(1,1,1),(0,1,1)),((0,0,0),(1,0,0),(1,0,1),(0,0,1)),((0,1,0),(1,1,0),(1,1,1),(0,1,1)),((0,0,0),(0,1,0),(0,1,1),(0,0,1)),((1,0,0),(1,1,0),(1,1,1),(1,0,1))): s.face3([v(*q) for q in F],fc=fc,ec=ec,lw=lw,al=al,lift=lift)
s=S3((-1.9,1.9),(-1.9,1.9),(-1.7,1.7),None,box=False,view=(-58,22),scale=(1,1,.9)); box(s,-1,-1,-1,1,1,1,'#9cc3e6',B,.22,2)
for q in((1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1)): u=array(q,float); s.arr3(tuple(u*.25),tuple(u*.75),O,2.2,lift=0).arr3(tuple(u*1.02),tuple(u*1.75),R,3.4,lift=1)
s.pt(0,0,0,None,c=O,lift=2,ms=11).t3(.3,-.5,-.3,'source',c=O,fs=15)
fig(1,'box','What the source sends out must leave through the sides.',[cr(s,.86)],w=5.8,h=4.8)

# three flows
W=[]
for k,t in enumerate(('the same everywhere: 0','it pulls apart: $+16$','it comes together: $-16$')):
    s=S3((-1.9,1.9),(-1.9,1.9),(-1.3,1.3),t,box=False,view=(-28,20),scale=(1,1,.95)); box(s,-1,-1,-1,1,1,1,'#9cc3e6',B,.2,1.6)
    for y in(-.55,.55):
        for z in(-.5,.5):
            if k==0: s.arr3((-1.75,y,z),(-.95,y,z),R,2.6,lift=1,ms=15).arr3((-.4,y,z),(.4,y,z),R,2.6,lift=1,ms=15).arr3((.95,y,z),(1.75,y,z),R,2.6,lift=1,ms=15)
            if k==1: s.arr3((1.0,y,z),(1.8,y,z),R,2.6,lift=1,ms=15).arr3((-1.0,y,z),(-1.8,y,z),R,2.6,lift=1,ms=15).arr3((.2,y,z),(.5,y,z),R,2.6,lift=1,ms=13).arr3((-.2,y,z),(-.5,y,z),R,2.6,lift=1,ms=13)
            if k==2:
                for a in(1,-1): s.arr3((1.75*a,y,z),(1.05*a,y,z),R,2.6,lift=1,ms=15).arr3((y,1.75*a,z),(y,1.05*a,z),R,2.6,lift=1,ms=15)
    if k==1: s.pt(0,0,0,None,c=O,lift=2,ms=11)
    if k==2: s.pt(0,0,0,None,c=B,lift=2,ms=11)
    W.append(cr(s,.74))
fig(2,'three','No source, a source (orange), a drain (blue).',W,w=11,h=4)

# plane and space
RX=lambda t:1.25*cos(t)+.14*cos(2*t); RY=lambda t:.95*sin(t)+.1*sin(2*t+1)
p=P((-2.1,2.1),(-1.7,1.7),'in the plane',axes=False,eq=True).poly([(RX(t),RY(t)) for t in linspace(0,2*pi,120)],fc='#cfe2f3',ec=B,lw=3)
for t in linspace(0,2*pi,11)[:-1]:
    a,b=(RX(t+.01)-RX(t-.01)),(RY(t+.01)-RY(t-.01)); m=hypot(a,b); p.arr((RX(t),RY(t)),(RX(t)+.55*b/m,RY(t)-.55*a/m),R,2.8)
p.txt(-.1,.05,'$R$',fs=20)
q=S3((-1.6,1.6),(-1.6,1.6),(-1.5,1.5),'in space',box=False,view=(-40,20),scale=(1,1,.95)).psurf(lambda f,t:(sin(f)*cos(t),1.1*sin(f)*sin(t),.95*cos(f)),(0,pi),(0,2*pi),c='#9cc3e6',n=(24,48),al=.8)
for f,t in((.05,0),(pi/2,-2.2),(pi/2,-1.2),(pi/2,-.2),(pi/2,.8),(pi/2,2.0),(pi/2,3.2),(.85,-1.6),(.85,.6),(.85,2.9),(2.3,-1.0),(2.3,-2.4),(2.3,.5)):
    n=array([sin(f)*cos(t),sin(f)*sin(t)/1.1,cos(f)/.95]); n=n/sqrt((n**2).sum()); a=array([sin(f)*cos(t),1.1*sin(f)*sin(t),.95*cos(f)]); v=array([-sin(radians(-40))*cos(radians(20)),-cos(radians(-40))*cos(radians(20)),sin(radians(20))]); s_=float(n@v); q.arr3(tuple(a),tuple(a+.55*n),R,2.8,lift=3 if s_>0 else -3,ms=16)
q.t3(.1,-.4,.05,'$V$',fs=20,bg=False)
fig(3,'both','Through a curve, or through a surface.',[p,cr(q,.92)],w=8.6,h=4)

p=P((-2.9,2.9),(-1.15,1.15),None,axes=False,eq=True).rect(-1.6,-.8,1.6,1.6,'#cfe2f3',B,2.4).rect(0,-.8,1.6,1.6,'#f7dcc0',O,2.4).arr((-1.65,0),(-2.45,0),R,3.4).txt(-2.7,0,'3',c=R,fs=21).arr((1.65,0),(2.45,0),R,3.4).txt(2.7,0,'5',c=R,fs=21).arr((-.38,0),(.38,0),K,3.4).txt(0,.3,'2',fs=21,bg=True).txt(-.95,-.42,'out: 5',fs=16).txt(.95,-.42,'out: 3',fs=16)
fig(4,'pair','The 2 leaves the left box and enters the right one.',[p],w=7.2,h=3.4)

s=S3((0,3.6),(0,1.8),(0,2.6),None,box=False,view=(-122,24),scale=(1,1,1),pad=.05); v=lambda i,j,k:(3*i,j,2*k)
for F,c in((((0,0,0),(1,0,0),(1,1,0),(0,1,0)),'#e8eef4'),(((0,0,0),(1,0,0),(1,0,1),(0,0,1)),'#e8eef4'),(((0,0,0),(0,1,0),(0,1,1),(0,0,1)),'#e8eef4'),(((0,0,1),(1,0,1),(1,1,1),(0,1,1)),'#e8eef4'),(((0,1,0),(1,1,0),(1,1,1),(0,1,1)),'#f7dcc0'),(((1,0,0),(1,1,0),(1,1,1),(1,0,1)),'#f3b9b0')): s.face3([v(*q) for q in F],fc=c,ec=K,lw=1.6,al=1)
s.arr3((3,.5,1),(4.1,.5,1),R,4,lift=5,ms=20).t3(3,.42,1.62,'18',c=R,fs=22,bg=False)
s.arr3((1.5,1,1),(1.5,1.55,1),O,4,lift=5,ms=20).t3(1.5,1,1.55,'6',c='#a85708',fs=22,bg=False).t3(1.5,.5,2,'0',fs=20,bg=False).t3(3.0,.5,-.28,'$x=3$',fs=15,bg=False).t3(1.5,1.1,-.28,'$y=1$',fs=15,bg=False)
fig(5,'sides','Only two of the six sides give something: $18+6=24$.',[cr(s,.9)],w=6.4,h=4.4)

# simple bodies
a=P((-1.7,1.7),(-1.5,1.5),'in once, out once',axes=False,eq=True).ell(0,0,1.0,.8,fc='#cfe2f3',ec=B,lw=2.6).seg((-1.6,.2),(1.6,.2),R,2.4).pt(-.97,.2,None,c=R,ms=9).pt(.97,.2,None,c=R,ms=9)
U_=[(1.15*cos(t),1.25*sin(t)+.55) for t in linspace(pi,2*pi,60)]+[(.45*cos(t),.5*sin(t)+.55) for t in linspace(2*pi,pi,40)]
b=P((-1.7,1.7),(-1.5,1.5),'in twice, out twice',axes=False,eq=True).poly(U_,fc='#cfe2f3',ec=B,lw=2.6).seg((-1.6,.3),(1.6,.3),R,2.4)
for x in(-1.127,-.39,.39,1.127): b.pt(x,.3,None,c=R,ms=9)
c=P((-1.7,1.7),(-1.5,1.5),'cut into two',axes=False,eq=True).poly([(1.15*cos(t)-.12,1.25*sin(t)+.55) for t in linspace(pi,1.5*pi,40)]+[(.45*cos(t)-.12,.5*sin(t)+.55) for t in linspace(1.5*pi,pi,30)],fc='#cfe2f3',ec=B,lw=2.6).poly([(1.15*cos(t)+.12,1.25*sin(t)+.55) for t in linspace(1.5*pi,2*pi,40)]+[(.45*cos(t)+.12,.5*sin(t)+.55) for t in linspace(2*pi,1.5*pi,30)],fc='#f7dcc0',ec=O,lw=2.6)
fig(6,'simple','Bodies, cut open. The bent one is made of two simple ones.',[a,b,c],w=10,h=3.5)

g=lambda x:4-x*x; X=linspace(-2,2,41); s=S3((-2.4,2.4),(0,5.4),(0,4.4),None,box=True,ticks=False,view=(-52,24),scale=(.75,1.05,.75))
for u,v in zip(X[:-1],X[1:]): s.face3([(u,0,g(u)),(v,0,g(v)),(v,5-g(v),g(v)),(u,5-g(u),g(u))],fc='#9cc3e6',ec='#9cc3e6',al=.85)
s.face3([(x,0,g(x)) for x in X],fc='#cfe2f3',ec=B,lw=2,al=.95,lift=.3).face3([(x,5-g(x),g(x)) for x in X],fc=O,ec='#a85708',lw=2,al=.9,lift=.3)
for x in X[4:-3:6]: s.seg3((x,0,g(x)),(x,5-g(x),g(x)),B,.9,lift=.2)
s.t3(-1.1,0,4.35,'$z=4-x^2$',c=B,fs=15).t3(1.7,4.2,3.0,'$y=5-z$',c='#a85708',fs=15)
fig(7,'tunnel','A parabolic tunnel with a slanted end.',[s],w=6.4,h=4.6)

p=P((-2.9,2.9),(-.75,4.5),None,axes=False,eq=True); E=linspace(-2,2,49)
for u,v in zip(E[:-1],E[1:]): m=(u+v)/2; p.poly([(u,0),(v,0),(v,g(v)),(u,g(u))],fc=O if m>0 else B,ec='none',lw=0,al=float(.06+.42*abs(m)))
p.f(g,K,-2,2,2.4).seg((-2,0),(2,0),K,2.4).dash((0,0),(0,4),K,1.6)
for x,z,m in((-1.5,.6,17),(-1.1,1.4,14),(-.65,.7,11),(-.6,2.4,11)): p.txt(x,z,'$-$',c='#0b3c6b',fs=m+6).txt(-x,z,'$+$',c='#8a4300',fs=m+6)
p.txt(-2.0,3.1,'drains',c=B,fs=17).txt(2.0,3.1,'sources',c=O,fs=17).txt(-1.1,-.42,'$-14.67$',c=B,fs=17).txt(1.1,-.42,'$+14.67$',c=O,fs=17)
fig(8,'halves','The divergence is $x$. Left and right cancel.',[p],w=6.4,h=4.9)

p=P((-3.6,3.6),(-1.35,1.45),None,axes=False,eq=True).ell(0,0,1.35,.95,fc='#f7dcc0',ec=K,lw=2.2).arr((-3.3,.35),(-1.35,.35),R,6,ms=26).arr((1.35,-.35),(3.3,-.35),B,6,ms=26).txt(-2.35,.78,'1,000 in',c=R,fs=17).txt(2.35,-.82,'750 out',c=B,fs=17).txt(0,.32,'250 used',fs=17)
for x,y in((-.75,-.2),(-.3,-.45),(.2,-.25),(.65,-.4),(.75,.0),(-.85,.25)): p.pt(x,y,None,c=G,ms=8)
fig(9,'blood','Milliliters of oxygen per minute. The green dots stand for the cells.',[p],w=8,h=3.6)
