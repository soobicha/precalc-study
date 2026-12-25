from numpy import *
t_=linspace(0,2*pi,300); bx=lambda t:2.55*cos(t)+.35*cos(2*t)-.15*sin(3*t); by=lambda t:1.55*sin(t)+.28*sin(2*t)+.12*cos(3*t)
Path=__import__('matplotlib.path',fromlist=['x']).Path; pg=Path(c_[bx(t_),by(t_)])
p=P((-3.2,3.5),(-2.15,2.2),None,eq=True,axes=False,xt=[],yt=[]).poly(list(zip(bx(t_),by(t_))),fc='#dcebf7',ec='none')
for i in range(-6,7):
    for j in range(-4,5):
        c=(.47*i+.1,.47*j)
        if all(pg.contains_points([(c[0]+.2*cos(a),c[1]+.2*sin(a)) for a in arange(0,6.3,.5)])):
            p.par(lambda t,c=c:c[0]+.15*cos(t),lambda t,c=c:c[1]+.15*sin(t),-.6,4.6,'#6f8aa3',1.7).arr((c[0]+.15*cos(4.5),c[1]+.15*sin(4.5)),(c[0]+.15*cos(5.1),c[1]+.15*sin(5.1)),'#6f8aa3',1.7,ms=9)
p.par(bx,by,0,2*pi,R,4.4)
for a in(.7,2.2,3.7,5.2): p.arr((bx(a-.03),by(a-.03)),(bx(a+.03),by(a+.03)),R,4,ms=28)
p.txt(3.2,1.35,'$C$',c=R,fs=22).txt(2.75,-1.55,'$R$: the inside',fs=15)
fig(1,'lake','All the small circles inside together give the walk around the shore.',[p],w=7.4,h=4.9)
W=[('all three',lambda p:p.par(lambda t:1.1*cos(t)+.2*cos(2*t),lambda t:.8*sin(t),0,2*pi,B,3)),('all three',lambda p:p.poly([(-.9,-.8),(.9,-.8),(.9,.8),(-.9,.8)],fc='white',ec=B,lw=3)),('not simple',lambda p:p.par(lambda t:1.2*sin(t),lambda t:.75*sin(2*t),0,2*pi,R,3)),('not closed',lambda p:p.par(lambda t:t,lambda t:.7*sin(1.8*t),-1.1,1.1,R,3).pt(-1.1,.7*sin(-1.98),None,c=R).pt(1.1,.7*sin(1.98),None,c=R))]
fig(2,'words','Closed, simple, piecewise smooth?',[f(P((-1.5,1.5),(-1.1,1.1),t,eq=True,axes=False)) for t,f in W],w=11,h=2.9)
H=[P((-1.5,1.5),(-1.1,1.1),t,eq=True,axes=False) for t in('no hole: yes','a hole: no','two pieces: no')]
H[0].par(lambda t:1.2*cos(t),lambda t:.85*sin(t)+.15*cos(2*t),0,2*pi,B,2.6); H[0].poly([(1.2*cos(t),.85*sin(t)+.15*cos(2*t)) for t in linspace(0,2*pi,80)],fc='#cfe2f3',ec=B,lw=2.6); H[1].ell(0,0,1.2,.9,fc='#cfe2f3',ec=B,lw=2.6).ell(.1,.05,.38,.3,fc='white',ec=B,lw=2.6).par(lambda t:.1+.75*cos(t),lambda t:.05+.57*sin(t),0,2*pi,R,2.4,'--'); H[2].ell(-.75,.1,.55,.6,fc='#cfe2f3',ec=B,lw=2.6).ell(.75,-.1,.5,.7,fc='#cfe2f3',ec=B,lw=2.6)
fig(3,'holes','Simply connected? The red loop is stuck at the hole.',H,w=9.6,h=3)
def lf(sg,ti,c):
    p=P((-1.75,1.75),(-1.35,1.35),ti,eq=True,axes=False,xt=[],yt=[]); p.poly([(1.25*cos(t),.85*sin(t)) for t in t_],fc='#e3edf6',ec=c,lw=3.6)
    for a in(.35,1.9,3.5,5.05): d=.04*sg; p.arr((1.25*cos(a-d),.85*sin(a-d)),(1.25*cos(a+d),.85*sin(a+d)),c,3.4,ms=24)
    a=-pi/2+.02; q=(1.25*cos(a),.85*sin(a)); p.pt(*q,None,ms=13,c=K).arr((q[0]+.09*sg,q[1]),(q[0]+.62*sg,q[1]),K,3.4,ms=18).arr((q[0],q[1]+.1),(q[0],q[1]+.62),G,3.4,ms=18).txt(q[0]+.1,q[1]+.78,'left' if sg>0 else 'right',c=G,fs=16)
    return p
fig(0,'left','The inside on the left: plus. The inside on the right: minus.',[lf(1,'counterclockwise: plus',B),lf(-1,'clockwise: minus',R)],w=9.4,h=3.9)
p=P((-.9,4.1),(-.75,2.8),None,xt=[3],yt=[2],eq=True).rect(0,0,3,2,'#e3edf6','none')
for a,b,c in(((0,0),(3,0),G),((3,0),(3,2),R),((3,2),(0,2),O),((0,2),(0,0),G)): p.arr(a,b,c,4.4,ms=22)
p.txt(1.5,-.3,'0',c=G,fs=19).txt(3.32,1,'18',c=R,fs=19).txt(1.5,2.28,'9',c='#a85708',fs=19).txt(-.3,1,'0',c=G,fs=19).txt(1.5,1,'inside: 27',fs=18)
fig(0,'rect','$0+18+9+0=27$, the same as the curl inside.',[p],w=6.6,h=4.4)
lo=lambda x:1.05-.75*sqrt(maximum(0,1-((x-2.2)/1.5)**2))+.12*sin(2*x); hi=lambda x:1.05+1.25*sqrt(maximum(0,1-((x-2.2)/1.5)**2))+.12*sin(2*x); X=2.2-1.5*cos(linspace(0,pi,90))
p=P((-.2,4.4),(-.2,2.9),None,eq=True,xt=[],yt=[]).poly([(x,lo(x)) for x in X]+[(x,hi(x)) for x in X[::-1]],fc='#eef4fa',ec=None).par(lambda t:2.2-1.5*cos(t),lambda t:lo(2.2-1.5*cos(t)),0,pi,B,3.4).par(lambda t:2.2-1.5*cos(t),lambda t:hi(2.2-1.5*cos(t)),0,pi,R,3.4).arr((2.1,lo(2.1)),(2.25,lo(2.25)),B,3,ms=24).arr((2.3,hi(2.3)),(2.15,hi(2.15)),R,3,ms=24).txt(3.15,.28,'$y_1(x)$',c=B,fs=16).txt(3.35,2.35,'$y_2(x)$',c=R,fs=16).seg((.7,0),(.7,1.05),D,1.2,'--').seg((3.7,0),(3.7,1.05),D,1.2,'--').txt(.7,-.16,'$a$',fs=15).txt(3.7,-.16,'$b$',fs=15).txt(2.2,1.3,'$R$',fs=18)
fig(1,'proof','Blue: from $a$ to $b$. Red: back from $b$ to $a$.',[p],w=6.4,h=4.6)
C_x=array([2.2-1.5*cos(t) if t<=pi else 2.2-1.5*cos(2*pi-t) for t in t_]); C_y=array([lo(x) if t<=pi else hi(x) for t,x in zip(t_,C_x)]); i0,i1=argmin(C_y),argmax(C_y); rgt=slice(i0,i1+1); lft=concatenate([arange(i1,300),arange(0,i0+1)])
q=P((-.2,4.4),(-.2,2.9),None,eq=True,xt=[],yt=[]).poly(list(zip(C_x,C_y)),fc='#eef4fa',ec=None); q.op(lambda ax:ax.plot(C_x[rgt],C_y[rgt],color=B,lw=3.4,zorder=4)).op(lambda ax:ax.plot(C_x[lft],C_y[lft],color=R,lw=3.4,zorder=4))
k=argmin(abs(t_-3.0)); m=argmin(abs(t_-.12)); q.arr((3.665,1.2),(3.685,1.34),B,3,ms=24); q.arr((.735,1.45),(.715,1.3),R,3,ms=24)
q.seg((0,C_y[i0]),(C_x[i0],C_y[i0]),D,1.2,'--').seg((0,C_y[i1]),(C_x[i1],C_y[i1]),D,1.2,'--').txt(4.0,1.75,'right,\nup',c=B,fs=15).txt(.42,1.8,'left,\ndown',c=R,fs=15).txt(2.2,1.3,'$R$',fs=18)
fig(0,'proofq','The right border counts plus, the left border minus.',[q],w=6.4,h=4.6)
p=P((-.6,3.1),(-.55,4.5),None,xt=[2],yt=[4],eq=True); heat_=__import__('c3d').heat; n_=48
for j in range(n_):
    y0,y1=4*j/n_,4*(j+1)/n_; p.poly([(y0/2,y0),(2,y0),(2,y1),(y1/2,y1)],fc=tuple(array(heat_(.45+.55*(y0+y1)/8))*.75+.25),ec='none')
for a,b in(((0,0),(2,0)),((2,0),(2,4)),((2,4),(0,0))): p.arr(a,b,K,3.4,ms=22)
p.txt(1.42,.42,'$2y=1$',fs=15).txt(1.52,2.2,'$2y=4$',fs=15).txt(.55,2.35,'$y=2x$',fs=16)
fig(0,'triangle','The curl is $2y$. It is strongest at the top corner.',[p],w=4.8,h=5.6)
rg=random.default_rng(12); nx,ny=16,10; g_=clip(.5+.32*sin(arange(nx)/2.3)[None,:]*cos(arange(ny)/1.9)[:,None]+rg.normal(0,.07,(ny,nx)),.1,.95)
p=P((-.4,17.6),(-.9,11),None,eq=True,axes=False,xt=[],yt=[])
for i in range(nx):
    for j in range(ny): p.rect(i,j,1,1,(g_[j,i],)*3,'white',.6)
p.rect(5,3,7,4,'none',O,5)
for x,y,t,dx,dy,c in((12,7,'90',.85,.75,G),(5,7,'40',-.85,.75,R),(12,3,'35',.85,-.75,R),(5,3,'15',-.85,-.75,G)): p.pt(x,y,None,ms=11,c=c).txt(x+dx,y+dy,t,c=c,fs=19,bg=True)
fig(0,'image','$90-40-35+15=30$. Four corners are enough.',[p],w=6.8,h=4.6)
