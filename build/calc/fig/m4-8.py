from numpy import *
def G_(F,x,y,t,xl='x',yl='y',xs=None):
    p=P(x,y,t,eq=True,xl=xl,yl=yl,step=1,ystep=1)
    for k in arange(-2,2.01,.5): p.par(lambda t,k=k:F(k,t)[0],lambda t,k=k:F(k,t)[1],-2,2,'#8fb4d6',1.3).par(lambda t,k=k:F(t,k)[0],lambda t,k=k:F(t,k)[1],-2,2,'#e0b48a',1.3)
    p.poly([F(*q) for q in((0,0),(1,0),(1,1),(0,1))],fc=O,ec=K,lw=1.6,al=.6); return p.arr(F(0,0),F(1,0),B,3).arr(F(0,0),F(0,1),R,3)
fig(0,'grids','$x=2u+v$, $y=u-v$. The square has the area 1, the parallelogram 3.',[G_(lambda u,v:(u,v),(-2.4,2.6),(-2.4,2.6),'$u$ and $v$','u','v'),G_(lambda u,v:(2*u+v,u-v),(-3.4,4.4),(-2.6,2.6),'$x$ and $y$')],w=10.4,h=4.4)
a=P((-.6,2.6),(-2.6,3.4),'$y=3x-2$',step=1,ystep=1).f(lambda x:3*x-2,B,-.15,1.75,3).pt(1,1,None,c=O,ms=10).pt(0,-2,None,c=G,ms=10).txt(1.35,.8,'$(1,1)$',fs=15).txt(.55,-2.1,'$(0,-2)$',fs=15)
b=P((-1.6,3.2),(-.9,2),'$u+2v=2$',eq=True,step=1,ystep=1,xl='u',yl='v').f(lambda u:1-u/2,B,-1.5,3.1,3).pt(2,0,None,c=O,ms=10).pt(-1,1.5,None,c=G,ms=10).txt(2.15,.35,'$(2,0)$',fs=15).txt(-1.05,1.05,'$(-1,\\;1.5)$',fs=15)
fig(1,'curve','The same line in both pairs of letters. Equal colors belong together.',[a,b],w=11,h=4.8,wr=[1,1.5])
p=P((0,3.4),(-.3,2.9),None,eq=True,axes=False).rect(.7,.6,1.6,1.3,'#f6d7b6',K,1.8).arr((.7,.6),(2.3,.6),B,3.2).arr((.7,.6),(.7,1.9),R,3.2).txt(1.5,.3,'$du$',c=B,fs=19).txt(.35,1.25,'$dv$',c=R,fs=19)
a,b,c=array((.5,.6)),array((2.1,.55)),array((.75,1.5)); q=P((0,4.6),(-.3,2.9),None,eq=True,axes=False).poly([tuple(a),tuple(a+b),tuple(a+b+c),tuple(a+c)],fc='#f6d7b6',ec=K,lw=1.8).arr(tuple(a),tuple(a+b),B,3.2).arr(tuple(a),tuple(a+c),R,3.2).txt(2.3,.42,'$(x_u,\\,y_u)\\,du$',c=B,fs=18).txt(.52,2.45,'$(x_v,\\,y_v)\\,dv$',c=R,fs=18)
fig(2,'factor','Area of the parallelogram: $|\\det J|\\,du\\,dv$.',[p,q],w=9.4,h=4)
F=lambda u,v:(u*u-v*v,2*u*v); Q=((.5,.25,G),(1.25,.75,O),(2.25,1.25,R)); T=linspace(0,1,25)
def H(F,x,y,t,xl,yl,**k):
    p=P(x,y,t,eq=True,xl=xl,yl=yl,**k)
    for i in arange(0,3.01,.25): p.par(lambda t,i=i:F(i,t)[0],lambda t,i=i:F(i,t)[1],0,2,'#b7c9d9',1.1)
    for i in arange(0,2.01,.25): p.par(lambda t,i=i:F(t,i)[0],lambda t,i=i:F(t,i)[1],0,3,'#b7c9d9',1.1)
    for u,v,c in Q: d=.25; p.poly([F(u+d*s,v) for s in T]+[F(u+d,v+d*s) for s in T]+[F(u+d-d*s,v+d) for s in T]+[F(u,v+d-d*s) for s in T],fc=c,ec=c,lw=1.6,al=.65)
    return p
fig(3,'places','Three equal squares. Their images are not equal.',[H(lambda u,v:(u,v),(-.25,3.3),(-.25,2.3),'$u$ and $v$','u','v',step=1,ystep=1),H(F,(-4.4,9.6),(-.9,12.4),'$x$ and $y$','x','y',step=2,ystep=4)],w=11,h=5,wr=[1.15,1])
t=linspace(0,2*pi,120)
def E(a,b,x,y,tt,xl,yl):
    p=P(x,y,tt,eq=True,xl=xl,yl=yl,xt=[-a,a],yt=[-b,b]).poly([(a*cos(s),b*sin(s)) for s in t],fc='#cfe2f3',ec=B,lw=2.8,al=1)
    return p.poly([(a*u,b*v) for u,v in((.2,.2),(.5,.2),(.5,.5),(.2,.5))],fc=O,ec=K,lw=1.4,al=.8)
fig(4,'ellipse','$x=3u$, $y=2v$. Every area becomes 6 times as large.',[E(1,1,(-3.4,3.6),(-2.4,2.6),'area $\\pi$','u','v'),E(3,2,(-3.4,3.6),(-2.4,2.6),'area $6\\pi$','x','y')],w=11,h=4.4)
a=P((-1.6,1.75),(-1.45,1.6),'$x$ and $y$',eq=True,xt=[-1,1],yt=[-1,1]).poly([(1,0),(0,1),(-1,0),(0,-1)],fc='#cfe2f3',ec=None).seg((1,0),(0,1),R,3.4).seg((-1,0),(0,-1),R,3.4).seg((0,1),(-1,0),G,3.4).seg((0,-1),(1,0),G,3.4).txt(1.02,.72,'$x+y=1$',c=R,fs=14).txt(-1.02,-.75,'$x+y=-1$',c=R,fs=14).txt(-1.02,.75,'$x-y=-1$',c=G,fs=14).txt(1.02,-.75,'$x-y=1$',c=G,fs=14)
b=P((-1.6,1.75),(-1.45,1.6),'$u=x+y$ and $v=x-y$',eq=True,xt=[-1,1],yt=[-1,1],xl='u',yl='v').poly([(1,1),(-1,1),(-1,-1),(1,-1)],fc='#cfe2f3',ec=None).seg((1,-1),(1,1),R,3.4).seg((-1,-1),(-1,1),R,3.4).seg((-1,-1),(1,-1),G,3.4).seg((-1,1),(1,1),G,3.4).txt(.55,.35,'$u=1$',c=R,fs=14).txt(-.5,.35,'$u=-1$',c=R,fs=14).txt(.5,1.22,'$v=1$',c=G,fs=14).txt(.5,-1.22,'$v=-1$',c=G,fs=14)
fig(5,'diamond','The new letters come from the edges.',[a,b],w=10.4,h=4.9)
rg=random.default_rng(5); U,V_=rg.standard_normal((2,260))
def N(M,t,xl,yl):
    p=P((-3.3,3.4),(-3.1,3.2),t,eq=True,step=1,ystep=1,xl=xl,yl=yl)
    p.op(lambda ax:ax.plot(M[0][0]*U+M[0][1]*V_,M[1][0]*U+M[1][1]*V_,'o',ms=3.4,color='#7aa7cf',zorder=1.5,alpha=.8))
    for k,c in((1,R),(2,O)): p.par(lambda s,k=k:k*(M[0][0]*cos(s)+M[0][1]*sin(s)),lambda s,k=k:k*(M[1][0]*cos(s)+M[1][1]*sin(s)),0,2*pi,c,2.8)
    return p
fig(6,'normal','$x=u$, $y=0.6u+0.8v$. The area inside each ring shrinks to 0.8 of what it was.',[N(((1,0),(0,1)),'$u$ and $v$','u','v'),N(((1,0),(.6,.8)),'$x$ and $y$','x','y')],w=10.4,h=5)
