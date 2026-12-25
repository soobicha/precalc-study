from numpy import *
g=lambda x:x*x/2
def ch(n,t):
    X=linspace(0,4,n+1); p=P((-.5,4.7),(-.6,8.7),t,eq=True,xt=[2,4],yt=[4,8]).f(g,'#9cc3e6',0,4,lw=5.5)
    for a,b in zip(X[:-1],X[1:]): p.seg((a,g(a)),(b,g(b)),R,2.4)
    for a in X: p.pt(a,g(a),None,c=R,ms=6)
    return p
fig(0,'polygon','The more pieces, the closer the sum comes to 9.294.',[ch(1,'1 piece: 8.944'),ch(2,'2 pieces: 9.153'),ch(4,'4 pieces: 9.253')],w=10.4,h=6.2,ws=.05)
p=P((-.5,4.7),(-.6,8.7),None,eq=True,xt=[2,4],yt=[4,8]).f(g,B,0,4,lw=3).ell(3,4.5,.42,.42,ec=O,lw=2.6)
q=P((-.5,4.4),(-.5,5.4),None,eq=True,axes=False).ell(1.95,2.4,2.35,2.75,ec=O,fc='#fffdf7',lw=2.6).f(lambda x:.6+1.1*(x-.7)+.06*(x-.7)**2,B,.05,3.75,lw=4).seg((.9,.83),(2.9,.83),K,2.4).seg((2.9,.83),(2.9,3.3),K,2.4).seg((.9,.83),(2.9,3.3),R,3.2).txt(1.95,.42,'$dx$',fs=20).txt(3.3,2.0,'$dy$',fs=20).txt(1.3,3.75,'$ds=\\sqrt{dx^2+dy^2}$',c=R,fs=17,ha='center').pt(.9,.83,None,ms=7).pt(2.9,3.3,None,ms=7)
fig(0,'zoom','Under the magnifying glass the curve is almost a straight line.',[p,q],w=8.4,h=5.6,wr=(.75,1.1))
c=P((-1.75,1.75),(.62,1.85),None,axes=False,eq=True).f(cosh,B,-1,1,lw=4).seg((-1,.72),(-1,cosh(1)),K,5).seg((1,.72),(1,cosh(1)),K,5).dash((-1,cosh(1)),(1,cosh(1)),D,1.8).txt(0,1.66,'straight across: 2 m',c=D,fs=16).txt(0,.84,'chain: 2.35 m',c=B,fs=17).seg((-1.6,.72),(1.6,.72),D,1.5)
fig(0,'hanging','$y=\\frac{1}{2}(e^x+e^{-x})$ between two poles.',[c],w=7.6,h=3.4)
C=[R,B]
def half(T,t):
    s=P((-2.5,2.5),(-.45,2.45),t,eq=True,xt=[-2,2],yt=[])
    for i in range(len(T)-1): s.par(lambda u:-2*cos(u),lambda u:2*sin(u),T[i],T[i+1],C[i%2],5)
    for u in T: s.seg((-2*cos(u),0),(-2*cos(u),2*sin(u)),D,1) if 'axis' in t else s.seg((0,0),(-2*cos(u),2*sin(u)),D,1)
    return s
fig(0,'walkers','The circle is the same. Only the way to walk is different.',[half(arccos(-linspace(-1,1,11)),'equal steps on the $x$-axis'),half(linspace(0,pi,11),'equal steps of the angle')],w=11,h=3.7,ws=.06)
a=P((-.6,4.9),(-4.7,4.7),'to the right: two halves',eq=True,xt=[4],yt=[-4,4]).f(lambda x:2*sqrt(x),R,0,4,lw=3.4).f(lambda x:-2*sqrt(x),G,0,4,lw=3.4).arr((1.7,2.6),(2.1,2.9),R,3,ms=22).arr((1.7,-2.6),(2.1,-2.9),G,3,ms=22).txt(1.2,3.35,'$y=2\\sqrt{x}$',c=R,fs=15).txt(1.2,-3.4,'$y=-2\\sqrt{x}$',c=G,fs=15)
b=P((-.6,4.9),(-4.7,4.7),'from the bottom to the top',eq=True,xt=[4],yt=[-4,4]).par(lambda y:y*y/4,lambda y:y,-4,4,B,3.6).arr((.62,-1.57),(.36,-1.2),B,3,ms=24).arr((1.35,2.32),(1.62,2.55),B,3,ms=24).txt(2.35,.35,'$x=\\frac{1}{4}y^2$',c=B,fs=17).pt(4,-4,None).pt(4,4,None)
fig(0,'reflector','One walk upward replaces two halves.',[a,b],w=8.6,h=6.2,ws=.12)
f=P((-.6,5.3),(-3.1,3.1),None,eq=True,step=1).par(lambda t:t*t,lambda t:t**3-3*t,-2,2,B,3.2)
for t,dx,dy,ha in((-2,8,-4,'left'),(-1,-10,8,'right'),(0,-8,6,'right'),(1,-10,-16,'right'),(2,8,0,'left')): f.pt(t*t,t**3-3*t,f'$t={t}$',dx=dx,dy=dy,ha=ha,fs=14)
x0,y0=2.25,1.5**3-4.5; f.seg((x0,y0),(x0+.6,y0),K,2.2).seg((x0+.6,y0),(x0+.6,y0+.75),K,2.2).arr((x0,y0),(x0+.6,y0+.75),R,3,ms=18).txt(x0+.3,y0-.22,'$dx$',fs=15).txt(x0+.84,y0+.2,'$dy$',fs=15).pt(x0,y0,None,c=R,ms=7)
fig(0,'loop','$x=t^2$ and $y=t^3-3t$. The step at $t=1.5$ is drawn much too large.',[f],w=6.6,h=6)
w=P((-1.2,7.6),(-.55,2.75),None,eq=True,axes=False).seg((-1.2,0),(7.6,0),D,2).par(lambda t:t-sin(t),lambda t:1-cos(t),0,2*pi,R,3.4)
for t in(0,2.2,2*pi):
    w.ell(t,1,1,1,ec=B,fc='none',lw=2.2).seg((t,1),(t-sin(t),1-cos(t)),B,1.8).pt(t-sin(t),1-cos(t),None,c=O,ms=10).pt(t,1,None,c=B,ms=4)
w.txt(pi,2.3,'path of the lamp: 8',c=R,fs=16).arr((pi-.75,-.28),(0,-.28),K,1.6).arr((pi+.75,-.28),(2*pi,-.28),K,1.6).txt(pi,-.28,'road: 6.28',fs=15)
fig(0,'wheel','One turn of a wheel with radius 1.',[w],w=9.6,h=3.9)
n=P((0,5),(-1.2,1.6),'time',axes=False).arr((.2,0),(4.8,0),K,1.8).seg((1.6,-.13),(1.6,.13),K,2.4).seg((3.2,-.13),(3.2,.13),K,2.4).txt(1.6,-.42,'$t$',fs=17).txt(3.2,-.42,'$t+dt$',fs=17).arr((1.6,.3),(3.2,.3),R,2.8,ms=20).txt(2.4,.6,'$dt$',c=R,fs=17)
o=P((-.4,2.9),(-.4,2.3),'plane',eq=True,xt=[2],yt=[2]).par(lambda t:2*cos(t),lambda t:2*sin(t),0,1.35,B,3.2).arr((2,0),(2,1),R,3.2,ms=22).dash((0,0),(2,1),D,1.4).pt(2,0,None,ms=7).pt(2*cos(.5),2*sin(.5),None,c=B,ms=8).txt(2.42,.5,"$\\vec{r}^{\\,\\prime}dt$",c=R,fs=17).txt(1.25,1.12,'curve',c=B,fs=14)
fig(0,'nudge','A push $dt$ in time becomes a step in the plane. Here $dt=0.5$ to make the gap visible.',[n,o],w=9.4,h=4.4,wr=(1,1.05))
h=P((-.4,6.4),(-.4,6.4),'dust on the map',eq=True,xt=[5],yt=[5]); cmap(h,lambda x,y:2*x+y,[3,6,9,12,15],D,fill='YlOrBr',fs=13,lw=1)
h.par(lambda t:5*cos(t),lambda t:5*sin(t),0,pi/2,B,4.6).arr((3.64,3.43),(3.43,3.64),B,3.4,ms=26).pt(5,0,None,c=B,ms=8).pt(0,5,None,c=B,ms=8)
v=lambda s:10*cos(s/5)+5*sin(s/5); L_=5*pi/2
k=P((-.4,8.6),(0,13),'dust along the ride',xt=[],yt=[5,10],xl='s',yl='f').area(v,0,L_,B,.22).f(v,B,0,L_,lw=3.2).dash((0,75/L_),(L_,75/L_),R,2.4).txt(2.3,75/L_-.95,'average 9.55',c=R,fs=15).txt(L_,-.75,'7.85 km',fs=14,ha='center').txt(3.4,3.2,'sum 75',c=B,fs=17)
fig(0,'road','The ride along the ring road.',[h,k],w=10.6,h=4.9,wr=(1,1.15),ws=.16)
W=[(0,3),(.7,.6),(1.2,1.8),(2.1,.6),(2.7,1.4),(3,1)]; z=P((-.5,3.7),(.1,3.4),None,eq=True,xt=[],yt=[],xl='w_1',yl='w_2')
for (i,(a_,b_)),l,(dx,dy) in zip(enumerate(zip(W[:-1],W[1:])),('2.5','1.3','1.5','1','0.5'),((-.18,-.1),(-.2,.12),(.22,.1),(-.14,.14),(.24,.06))): z.arr(a_,b_,B,3,ms=18).txt((a_[0]+b_[0])/2+dx,(a_[1]+b_[1])/2+dy,l,c=B,fs=15)
z.dash(W[0],W[-1],R,2.4).txt(1.62,2.32,'straight: 3.61',c=R,fs=15).pt(0,3,'start',dx=8,dy=6,fs=15).pt(3,1,'end',dx=8,dy=-4,fs=15)
fig(0,'winding','The way of the weights in five training steps, 6.8 long.',[z],w=6.8,h=5.4)
