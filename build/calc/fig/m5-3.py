from numpy import *
X=lambda t:2*cos(t)+.25*cos(2*t); Y=lambda t:1.25*sin(t)-.42*cos(2*t)+.1; T=linspace(0,2*pi,361); KD=list(zip(X(T),Y(T))); PT=__import__('matplotlib.path',fromlist=['x']).Path; KP=PT(array(KD))
def ar(p,a,c,lw=3,ms=24,sg=1): return p.arr((X(a-.03*sg),Y(a-.03*sg)),(X(a+.03*sg),Y(a+.03*sg)),c,lw,ms=ms)
def clipper(ax,pts):
    from matplotlib.patches import Polygon
    g=Polygon(pts,closed=True,fc='none',ec='none',transform=ax.transData); ax.add_patch(g); return g
a_=P((-2.9,2.9),(-1.9,2.1),'Green',eq=True,axes=False).poly(KD,fc='#dcebf7',ec=R,lw=3.4)
for v in(.5,2.6,3.9,5.6): ar(a_,v,R,3)
b_=P((-2.9,2.9),(-1.9,2.1),'divergence, plane',eq=True,axes=False).poly(KD,fc='#dcebf7',ec=B,lw=2.6)
for v in arange(.2,6.2,.75):
    dx,dy=X(v+.01)-X(v-.01),Y(v+.01)-Y(v-.01); l=hypot(dx,dy); n=(dy/l,-dx/l); b_.arr((X(v)-.1*n[0],Y(v)-.1*n[1]),(X(v)+.62*n[0],Y(v)+.62*n[1]),R,3.2,ms=15)
s=S3((-1.3,1.3),(-1.3,1.3),(-.2,1.5),'Stokes',box=False,view=(-60,22),scale=(1,1,1)).psurf(lambda r,q:(r*cos(q),r*sin(q),1.1*(1-r*r)*(1+.18*r*cos(q))),(0,1),(0,2*pi),c='#8fb8dd',n=(12,36),al=.95).cur(lambda t:(cos(t),sin(t),0),0,2*pi,R,3.6,lift=9)
for v in(-1.2,.2,3.6): s.arr3((cos(v-.08),sin(v-.08),0),(cos(v+.08),sin(v+.08),0),R,3,lift=9,ms=18)
u=S3((-1.4,1.4),(-1.4,1.4),(-1.4,1.4),'divergence, space',box=False,view=(-60,22),scale=(1,1,1)).psurf(lambda a,q:(.95*sin(a)*cos(q),.95*sin(a)*sin(q),.95*cos(a)),(0,pi),(0,2*pi),c='#8fb8dd',n=(18,36),al=.95)
for a,q in((.05,0),(1.1,-1.9),(1.1,-.3),(1.2,1.0),(1.2,2.9),(2.1,-1.1),(2.2,-2.6),(2.2,.6)): d=array((sin(a)*cos(q),sin(a)*sin(q),cos(a))); u.arr3(tuple(.95*d),tuple(1.55*d),R,3.2,lift=3,ms=15)
fig(0,'family','Four theorems, one idea: the border knows the inside.',[a_,b_,s,u],w=8,h=6.2,cols=2)
p=P((-3.1,3.3),(-1.95,2.15),None,eq=True,axes=False,xt=[],yt=[]).poly(KD,fc='#e3eef8',ec=K,lw=3)
for i,yy in enumerate(arange(-1.7,2.1,.42)):
    for xx in arange(-2.9+.25*(i%2),2.9,.72): p.arr((xx,yy),(xx+.38,yy+.05*sin(2*xx)),'#a9bccc',1.8,ms=9)
def boat(p,v,c):
    dx,dy=X(v+.01)-X(v-.01),Y(v+.01)-Y(v-.01); l=hypot(dx,dy); e=array((dx,dy))/l; n=array((-e[1],e[0])); o=array((X(v),Y(v))); f=lambda a,b:tuple(o+a*e+b*n)
    p.op(lambda ax,q=[f(-.34,-.12),f(.2,-.12),f(.42,0),f(.2,.12),f(-.34,.12)]:ax.fill([z[0] for z in q],[z[1] for z in q],fc=c,ec=K,lw=1.6,zorder=7))
    p.arr(f(.5,0),f(1.05,0),c,4,ms=20)
boat(p,4.55,G); boat(p,1.75,R)
p.txt(-.15,-1.75,'the water helps: $\\vec F\\cdot d\\vec r>0$',c=G,fs=16,bg=True).txt(.35,1.98,'against you: $\\vec F\\cdot d\\vec r<0$',c=R,fs=16,bg=True)
for v in(.45,3.3,5.6): ar(p,v,K,2.6)
p.txt(1.95,1.05,'$C$',fs=19).txt(.2,.2,'$R$',fs=19,bg=True)
fig(0,'boat','One trip around. The sum says whether the water was a help.',[p],w=7.4,h=4.9)
xc=.1; ps=KD; up=[t for t in T if t<pi]; lo_=[t for t in T if t>pi]; t1=min(up,key=lambda t:abs(X(t)-xc)) if False else sorted(up,key=lambda t:abs(X(t)-xc))[0]; t2=sorted(lo_,key=lambda t:abs(X(t)-xc))[0]
p=P((-2.4,2.7),(-1.6,1.9),None,eq=True,axes=False).poly([q for q in ps if q[0]<=xc],fc='#cfe2f3',ec=None).poly([q for q in ps if q[0]>=xc],fc='#f6e3cf',ec=None).par(X,Y,0,2*pi,K,3)
p.arr((xc-.13,Y(t2)+.15),(xc-.13,Y(t1)-.15),B,3).arr((xc+.13,Y(t1)-.15),(xc+.13,Y(t2)+.15),O,3).txt(-1.15,.1,'$R_1$',c=B,fs=19).txt(1.3,.25,'$R_2$',c=O,fs=19)
for v in(.5,2.6,3.9,5.6): ar(p,v,K,2.6,22)
fig(1,'cuts','Along the cut: once up, once down.',[p],w=6,h=4.4)
p=P((-.75,4.35),(-.62,2.6),None,eq=True,axes=False,xt=[],yt=[]).rect(0,0,1,2,'#cfe2f3','none').rect(1.6,0,2,2,'#f6e3cf','none')
for a,b,c in(((0,0),(1,0),B),((1,0),(1,2),B),((1,2),(0,2),B),((0,2),(0,0),B),((1.6,0),(3.6,0),O),((3.6,0),(3.6,2),O),((3.6,2),(1.6,2),O),((1.6,2),(1.6,0),O)): p.arr(a,b,c,4,ms=20)
for x,y,t,c in((.5,-.25,'0',B),(1.2,1.0,'+2',R),(.5,2.25,'+1',B),(-.22,1,'0',B),(2.6,-.25,'0',O),(3.95,1,'+18',O),(2.6,2.25,'+8',O),(1.4,.55,'$-2$',R)): p.txt(x,y,t,c=c if c!=O else '#a85708',fs=18)
p.txt(.5,1,'3',fs=24,c=B).txt(2.6,1,'24',fs=24,c='#a85708')
fig(0,'numbers','The cut gives $+2$ and $-2$. The rest gives $3+24=27$.',[p],w=7.4,h=4.6)
Q3=[P((-2.3,2.5),(-1.45,1.75),t,eq=True,axes=False) for t in('two cuts','many cuts')]
g=.09; cy=.15
Q3[0].poly(KD,fc='#e3eef8',ec=K,lw=2.4)
xs_=sorted(X(t) for t,u_ in zip(T[:-1],T[1:]) if (Y(t)-cy)*(Y(u_)-cy)<=0); xl,xr=xs_[0],xs_[-1]
for q in Q3[:1]:
    q.arr((xc-g,Y(t2)+.1),(xc-g,cy-g),B,2.8,ms=15).arr((xc-g,cy-g),(xl+.05,cy-g),B,2.8,ms=15)
    q.arr((xc+g,cy-g),(xc+g,Y(t2)+.1),O,2.8,ms=15).arr((xr-.08,cy-g),(xc+g,cy-g),O,2.8,ms=15)
    q.arr((xc+g,Y(t1)-.1),(xc+g,cy+g),G,2.8,ms=15).arr((xc+g,cy+g),(xr-.08,cy+g),G,2.8,ms=15)
    q.arr((xc-g,cy+g),(xc-g,Y(t1)-.1),R,2.8,ms=15).arr((xl+.05,cy+g),(xc-g,cy+g),R,2.8,ms=15)
    for x,y,t,c in((-1.0,-.38,'$R_1$',B),(1.2,-.38,'$R_2$','#a85708'),(1.15,.75,'$R_3$',G),(-1.05,.75,'$R_4$',R)): q.txt(x,y,t,c=c,fs=17)
for q in Q3[:1]:
    for v in(.55,2.6,3.9,5.6): ar(q,v,K,2.2,18)
q=Q3[1]; q.poly(KD,fc='#e3eef8',ec='none'); d=.36
def grid(ax,d=d,c='#7f97ad'):
    k=clipper(ax,KD)
    for x in arange(-2.52,2.6,d): ax.plot([x,x],[-2,2],color=c,lw=1.1,zorder=2)[0].set_clip_path(k)
    for y in arange(-1.8,2,d): ax.plot([-3,3],[y,y],color=c,lw=1.1,zorder=2)[0].set_clip_path(k)
q.op(grid).par(X,Y,0,2*pi,K,2.6)
for i in range(-7,8):
    for j in range(-5,6):
        c=(d*i+d/2,d*j+d/2)
        if all(KP.contains_points([(c[0]+w*.42*d,c[1]+z*.42*d) for w in(-1,1) for z in(-1,1)])): q.par(lambda t,c=c:c[0]+.09*cos(t),lambda t,c=c:c[1]+.09*sin(t),-.5,4.4,O,1.4).arr((c[0]+.09*cos(4.3),c[1]+.09*sin(4.3)),(c[0]+.09*cos(5.0),c[1]+.09*sin(5.0)),O,1.4,ms=7)
for v in(.55,2.6,3.9,5.6): ar(q,v,K,2.4,18)
fig(0,'four','Four boats, many boats. All of them turn the same way.',Q3,w=9.8,h=3.9)
p=P((-2.5,6.1),(-1.75,2.0),None,eq=True,axes=False,xt=[],yt=[]).poly(KD,fc='#e3eef8',ec='none').op(grid).par(X,Y,0,2*pi,K,2.6)
c0=(1.08,.36); p.rect(c0[0],c0[1],d,d,'#f6c48a',O,2.4); A0=(3.6,-1.1); L0=2.3
p.seg((c0[0]+d,c0[1]+d),(A0[0],A0[1]+L0),D,1.3,'--').seg((c0[0]+d,c0[1]),(A0[0],A0[1]),D,1.3,'--').rect(A0[0],A0[1],L0,L0,'#fbe5cd','none')
for a,b in(((0,0),(1,0)),((1,0),(1,1)),((1,1),(0,1)),((0,1),(0,0))): p.arr((A0[0]+a[0]*L0,A0[1]+a[1]*L0),(A0[0]+b[0]*L0,A0[1]+b[1]*L0),O,4,ms=20)
p.pt(A0[0]+.95,A0[1]+1.4,None,ms=10).txt(A0[0]+1.15,A0[1]+1.75,'$(x_k,\\,y_k)$',fs=17).txt(A0[0]+1.15,A0[1]+.55,'area $|R_k|$',fs=17,c='#a85708').txt(A0[0]+1.15,A0[1]+L0+.3,'$C_k$',c='#a85708',fs=19).txt(-.9,.0,'$R$',fs=20,bg=True)
for v in(.55,2.6,3.9,5.6): ar(p,v,K,2.4,20)
fig(0,'zoom','Around a tiny piece: circulation $\\approx$ curl times area.',[p],w=8.4,h=4.1)
f,g_=lambda x:x*x-3*x,lambda x:x; X_=linspace(0,4,80)
q=P((-1.1,5.2),(-3,5.2),None,xt=[2,4],yt=[-2,2,4]).poly([(x,f(x)) for x in X_]+[(x,g_(x)) for x in X_[::-1]],fc='#dcebf7',ec=None).f(f,B,0,4,lw=3.6).f(g_,R,0,4,lw=3.6).f(f,B,-.35,0,lw=1.4).f(f,B,4,4.3,lw=1.4)
q.arr((1.7,1.7),(2.1,2.1),R,3,ms=26).arr((2.6,f(2.6)),(2.35,f(2.35)),B,3,ms=26).arr((3.0,f(3.0)+.12),(3.0,2.9),G,3,ms=20).txt(1.25,2.6,'$y=x$',c=R,fs=18).txt(3.55,-1.5,'$y=x^2-3x$',c=B,fs=18).pt(0,0,None).pt(4,4,None)
fig(0,'between','Up along the line, back along the parabola: clockwise.',[q],w=6,h=5.2)
W=linspace(0,2*pi,120); p=P((-.7,7.1),(-.55,2.9),None,eq=True,xt=[],yt=[1,2]).poly([(t-sin(t),1-cos(t)) for t in W]+[(0,0)],fc='#dcebf7',ec=None).par(lambda t:t-sin(t),lambda t:1-cos(t),0,2*pi,R,3.6).arr((.15,0),(6.1,0),G,3.6,ms=20)
tt=2.1; p.ell(tt,1,1,1,ec=D,lw=2.2).seg((tt,1),(tt-sin(tt),1-cos(tt)),D,2).pt(tt-sin(tt),1-cos(tt),None,c=R,ms=10).pt(tt,1,None,c=D,ms=5).arr((4.6-sin(4.6),1-cos(4.6)),(4.45-sin(4.45),1-cos(4.45)),R,3,ms=24).txt(3.6,.75,'$3\\pi$',fs=22,bg=False).txt(6.0,1.9,'back',c=R,fs=16).txt(3.1,-.32,'the ground gives 0',c=G,fs=15)
r_=lambda t:2+cos(3*t); q=P((-3.1,3.6),(-3,3),None,eq=True,xt=[],yt=[]).poly([(r_(t)*cos(t),r_(t)*sin(t)) for t in T],fc='#cfe2f3',ec=B,lw=3.4).poly([(0,0)]+[(r_(t)*cos(t),r_(t)*sin(t)) for t in linspace(.32,.55,9)],fc='#f6c48a',ec=O,lw=2).txt(2.0,1.75,'$\\frac{1}{2}r^2\\,d\\theta$',c='#a85708',fs=19).txt(1.7,-.36,'$\\approx14.14$',fs=15)
fig(0,'arch','An arch of a wheel, and a pond with three bays.',[p,q],w=10.6,h=3.9,wr=[1.75,1])
S_=[P((-.5,4.7),(-.5,3.7),t,eq=True,xt=[1,4],yt=[1,3]) for t in('minus','plus')]
S_[0].poly([(0,0),(1,1),(4,1)],fc='#f3c6bf',ec=R,lw=1.8).poly([(0,0),(1,3),(1,1)],fc='#f3c6bf',ec=R,lw=1.8).arr((1,1),(4,1),R,4,ms=20).arr((1,3),(1,1),R,4,ms=20).txt(2.6,.42,'$-1.5$',c=R,fs=17).txt(1.62,1.95,'$-1$',c=R,fs=17)
S_[1].poly([(0,0),(4,1),(4,3)],fc='#bcd6ef',ec=B,lw=1.8).poly([(0,0),(4,3),(1,3)],fc='#d5e6f5',ec=B,lw=1.8).arr((4,1),(4,3),B,4,ms=20).arr((4,3),(1,3),B,4,ms=20).txt(3.15,1.55,'$+4$',c=B,fs=19).txt(1.75,2.3,'$+4.5$',c=B,fs=19)
for q in S_: q.rect(1,1,3,2,'none',K,2.2).pt(0,0,None)
fig(0,'shoelace','$4+4.5-1.5-1=6$. Exactly the rectangle is left.',S_,w=9.4,h=4)
P5=[(2,1),(8,2),(9,7),(5,9),(1,6)]; rg=random.default_rng(3); PP=PT(array(P5)); p=P((-.4,12.4),(-.3,10.3),None,eq=True,axes=False,xt=[],yt=[])
for i in range(24):
    for j in range(20):
        c=(.25+i*.5,.25+j*.5); k=PP.contains_point(c,radius=-.05) or PP.contains_point(c,radius=.12); v=(.36 if k else .8)+rg.normal(0,.05); p.op(lambda ax,i=i,j=j,v=v:ax.add_patch(__import__('matplotlib.patches',fromlist=['x']).Rectangle((i*.5,j*.5),.5,.5,fc=(clip(v,0,1),)*3,ec='none',lw=0,zorder=.5)))
p.poly(P5,fc='none',ec=O,lw=4)
for a,(dx,dy) in zip(P5,((-.2,-.62),(.9,-.35),(1.0,.35),(0,.7),(-.15,.75))): p.pt(*a,None,ms=11,c=O).txt(a[0]+dx,a[1]+dy,'(%d, %d)'%a,fs=15,bg=True)
fig(0,'tumor','Five points are enough for the area: 45 square pixels.',[p],w=6.8,h=5.6)
p=P((-3.3,3.3),(-2.75,2.75),None,eq=True,axes=False,xt=[],yt=[])
for sg,c,fc in((1,O,'#f6e3cf'),(-1,B,'#cfe2f3')):
    o=lambda r,a,sg=sg:(sg*.16+sg*r*sin(a),r*cos(a)); A_=linspace(0,pi,60); p.poly([o(2.4,a) for a in A_]+[o(1.0,a) for a in A_[::-1]],fc=fc,ec=c,lw=3.2)
    for r,a,s_ in((2.4,.7,-1),(2.4,2.3,-1),(1.0,1.57,1)):
        s_=s_*sg; p.arr(o(r,a-.05*s_),o(r,a+.05*s_),c,3,ms=24)
    for y0,y1 in((2.25,1.2),(-1.2,-2.25)) if sg==1 else ((1.2,2.25),(-2.25,-1.2)): p.arr((sg*.16,y0),(sg*.16,y1),c,3.4,ms=18)
p.txt(0,0,'hole',fs=17,c=D)
fig(0,'ring','Outside counterclockwise, inside clockwise. The cuts cancel.',[p],w=5.8,h=5.2)
