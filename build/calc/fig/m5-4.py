from numpy import *
X=lambda t:2*cos(t)+.25*cos(2*t); Y=lambda t:1.25*sin(t)-.42*cos(2*t)+.1; T=linspace(0,2*pi,181); KD=list(zip(X(T),Y(T)))
W_=[P((-2.95,3.0),(-1.75,2.1),t,eq=True,axes=False,xt=[],yt=[]).poly(KD,fc='#e3eef8',ec=K,lw=2.4) for t in('along the border','across the border')]
for v in arange(.15,6.3,.72):
    dx,dy=X(v+.01)-X(v-.01),Y(v+.01)-Y(v-.01); l=hypot(dx,dy); e=(dx/l,dy/l); n=(e[1],-e[0]); q=(X(v),Y(v))
    W_[0].arr((q[0]+.13*n[0]-.33*e[0],q[1]+.13*n[1]-.33*e[1]),(q[0]+.13*n[0]+.33*e[0],q[1]+.13*n[1]+.33*e[1]),B,3.4,ms=16); W_[1].arr((q[0]-.1*n[0],q[1]-.1*n[1]),(q[0]+.6*n[0],q[1]+.6*n[1]),R,3.4,ms=16)
W_[0].txt(.05,.2,'curl',c=B,fs=20); W_[1].txt(.05,.2,'divergence',c=R,fs=20)
fig(0,'twins','The curl belongs to the flow along, the divergence to the flow across.',W_,w=9.6,h=3.7)
p=P((-.7,5.9),(-.6,7.3),None,xt=[1,4],yt=[3,6]).par(lambda t:t*t,lambda t:3*t,0,2.33,K,3).arr((0,0),(1,3),D,2.4,ms=16).arr((0,0),(4,6),D,2.4,ms=16).arr((1,3),(4,6),R,4,ms=22).pt(1,3,None,c=B).pt(4,6,None,c=B).txt(-.36,1.55,'$\\vec r_1$',fs=19).txt(2.85,3.3,'$\\vec r_2$',fs=20).txt(1.95,4.95,'$\\Delta\\vec r$',c=R,fs=20)
q=P((-4.3,1.6),(-.9,4.9),None,eq=True,axes=False,xt=[],yt=[]).arr((0,0),(-3,4),R,4.6,ms=24).arr((0,0),(-3,0),G,3.6,ms=18).arr((-3,0),(-3,4),O,3.6,ms=18).txt(-1.5,-.45,'$dx$: to the left',c=G,fs=17).txt(-3.7,2,'$dy$',c='#a85708',fs=19).txt(-.75,2.4,'$d\\vec r$',c=R,fs=21)
fig(0,'step','Left: two positions and their difference. Right: a tiny step, enlarged.',[p,q],w=9.4,h=4.6)
a,b=3.1,2.2; th=arctan(.75*b/a); q0=array((a*cos(th),b*sin(th))); k=.42; d=array((-3,4))*k; n=array((4,3))*k
p=P((-3.5,5.6),(-2.5,3.6),None,eq=True,axes=False,xt=[],yt=[]).poly([(a*cos(t),b*sin(t)) for t in T],fc='#e3eef8',ec=K,lw=3)
A=tuple(q0); p.arr(A,tuple(q0+d),B,4.4,ms=22).arr(A,tuple(q0+n),R,4.4,ms=22).seg(A,(q0[0]+d[0],q0[1]),G,3,'--').seg((q0[0]+d[0],q0[1]),tuple(q0+d),O,3,'--').seg(A,(q0[0]+n[0],q0[1]),O,3,'--').seg((q0[0]+n[0],q0[1]),tuple(q0+n),G,3,'--').pt(*A,None,ms=10)
p.txt(q0[0]+d[0]/2-.1,q0[1]-.32,'$dx=-3$',c=G,fs=15).txt(q0[0]+d[0]+.44,q0[1]+.3,'$dy=4$',c='#a85708',fs=14).txt(q0[0]+n[0]/2+.1,q0[1]-.32,'$dy=4$',c='#a85708',fs=15).txt(q0[0]+n[0]+.4,q0[1]+.55,'3',c=G,fs=16).txt(q0[0]+n[0]+.1,q0[1]+n[1]+.3,'outward',c=R,fs=17).txt(q0[0]+d[0]+.15,q0[1]+d[1]+.27,'the step',c=B,fs=17).txt(-1.3,-.7,'$R$',fs=20)
fig(1,'normal','The two parts change their places. The new arrow points outward.',[p],w=7.8,h=5.2)
U_=[P((-3.6,3.6),(-3.45,3.45),t,eq=True,axes=False,xt=[],yt=[]).ell(0,0,2,2,fc='#e3eef8',ec=K,lw=2.4) for t in('$(P,\\,Q)$: flux','$(-Q,\\,P)$: circulation')]
for i in range(8):
    v=pi/8+i*pi/4; q=array((2*cos(v),2*sin(v))); f=array((cos(v),sin(v)))+.5*array((-sin(v),cos(v))); g=array((-f[1],f[0])); U_[0].arr(tuple(q),tuple(q+1.15*f),R,3.6,ms=18).pt(*q,None,ms=6); U_[1].arr(tuple(q),tuple(q+1.15*g),B,3.6,ms=18).pt(*q,None,ms=6)
fig(0,'turned','Each arrow makes a quarter turn. Flux becomes circulation.',U_,w=9,h=4.7)
p=P((-.6,4.6),(-.75,2.75),'an inner line',eq=True,axes=False,xt=[],yt=[]).rect(0,0,2,2,'#cfe2f3',B,2.4).rect(2,0,2,2,'#f6e3cf',O,2.4).arr((1.4,1),(2.6,1),K,5,ms=24).txt(.75,1.45,'$+3$',c=B,fs=24).txt(3.3,1.45,'$-3$',c='#a85708',fs=24).txt(.8,.4,'flows out',c=B,fs=15).txt(3.2,.4,'flows in',c='#a85708',fs=15)
g=P((-2.95,3.05),(-1.75,2.1),'the outer border',eq=True,axes=False,xt=[],yt=[]).poly(KD,fc='#e3eef8',ec='none')
def grid(ax,d=.4):
    from matplotlib.patches import Polygon
    k=Polygon(KD,closed=True,fc='none',ec='none',transform=ax.transData); ax.add_patch(k)
    for x in arange(-2.4,2.6,d): ax.plot([x,x],[-2,2],color='#8fa5b8',lw=1.1,zorder=2)[0].set_clip_path(k)
    for y in arange(-2,2.1,d): ax.plot([-3,3],[y,y],color='#8fa5b8',lw=1.1,zorder=2)[0].set_clip_path(k)
g.op(grid).par(X,Y,0,2*pi,K,2.6)
for v in arange(.15,6.3,.72):
    dx,dy=X(v+.01)-X(v-.01),Y(v+.01)-Y(v-.01); l=hypot(dx,dy); n=(dy/l,-dx/l); q=(X(v),Y(v)); g.arr((q[0]-.1*n[0],q[1]-.1*n[1]),(q[0]+.6*n[0],q[1]+.6*n[1]),R,3.4,ms=16)
fig(0,'cells','Inside, plus and minus cancel. Only the border is left.',[p,g],w=9.6,h=3.8)
p=P((-1.9,6.3),(-1.1,4.2),None,eq=True,axes=False,xt=[],yt=[]).rect(0,0,1.2,4,'#f6e3cf','none'); rg=random.default_rng(11); pts=[]
while len(pts)<10:
    c=rg.uniform((-1.6,.2),(1.15,3.85)); 
    if all([hypot(*(c-z))>.75 for z in pts]): pts.append(c)
    elif rg.random()<.002: pts=[]
for c in pts: p.ell(c[0],c[1],.15,.15,fc=(O if c[0]>0 else '#9aa7b2'),ec=K,lw=1).arr((c[0]+.2,c[1]),(c[0]+.75,c[1]),D,1.8,ms=9)
p.seg((1.2,-.35),(1.2,0),K,5).seg((1.2,4),(1.2,4.2),K,5).seg((1.2,0),(1.2,4),R,3,'--').arr((1.75,0),(1.75,4),K,1.8,both=True,ms=13).txt(2.45,2,'4 m',fs=18).arr((0,-.55),(1.2,-.55),K,1.8,both=True,ms=13).txt(.6,-.9,'1.2 m',fs=17).txt(4.6,3.3,'0.5 persons per m²',fs=16).txt(4.6,1.0,'$0.5\\cdot1.2\\cdot4=2.4$\nper second',fs=17,c=R)
fig(0,'exit','Everybody in the strip leaves within the next second.',[p],w=7.6,h=5)
p=P((-.45,2.75),(-.45,2.75),None,xt=[1,2],yt=[1,2],eq=True).poly([(0,0),(2,0),(0,2)],fc='#e3eef8',ec=None)
for i in range(0,6):
    for j in range(0,6):
        x_,y_=.02+.36*i,.18+.36*j
        if x_+y_<1.92: p.arr((x_,y_),(x_+.17*x_*y_,y_+.17*y_*y_+.02),'#7f97ad',2,ms=9)
for v in(.3,.65,1.0,1.35,1.7): y_=v; x_=2-v; p.arr((x_,y_),(x_+.3*x_*y_,y_+.3*y_*y_),R,3.4,ms=16)
p.seg((0,0),(2,0),G,4).seg((0,0),(0,2),G,4).seg((2,0),(0,2),K,3.4).txt(1.0,-.27,'0',c=G,fs=18).txt(-.25,1.0,'0',c=G,fs=18).txt(1.75,1.75,'4',c=R,fs=24).txt(.62,.33,'$3y$',fs=17,bg=True)
fig(0,'triangle','Nothing crosses the axes. All of the 4 leaves on the slanted side.',[p],w=5.8,h=5.4)
F3=[('spring',lambda x,y:(x,y),'along 0, across $2\\pi$'),('whirl',lambda x,y:(-y,x),'along $2\\pi$, across 0'),('spring that turns',lambda x,y:(x-y,x+y),'along $2\\pi$, across $2\\pi$')]; Z3=[]
for ti,F,un in F3:
    p=P((-2.05,2.05),(-2.35,2.0),ti,eq=True,axes=False,xt=[],yt=[]).ell(0,0,1,1,fc='#e3eef8',ec=K,lw=2.6)
    for r_ in(.6,1.35):
        for v in arange(0,6.2,pi/(3 if r_<1 else 5)): q=(r_*cos(v),r_*sin(v)); f=F(*q); m=.36 if ti!='spring that turns' else .27; p.arr(q,(q[0]+m*f[0],q[1]+m*f[1]),(R if ti=='spring' else B if ti=='whirl' else '#7a4ba0'),2.8 if r_>1 else 2.2,ms=13 if r_>1 else 8)
    p.txt(0,-2.18,un,fs=15); Z3.append(p)
fig(0,'both','Curl 0 and divergence 2. Curl 2 and divergence 0. Both 2.',Z3,w=11,h=4.1)
