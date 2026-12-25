from numpy import *
F=lambda x,y:(1+.25*y,.75*cos(1.2*x)); r=lambda t:(t,.9*sin(1.25*t)); d=lambda t:array((1,1.125*cos(1.25*t)))
p=vfield(P((-2.8,3),(-1.9,2),None,eq=True,axes=False),F,n=10,c='#b9c3cc').par(lambda t:r(t)[0],lambda t:r(t)[1],-2.5,2.6,K,3)
for t in(-2.2,-1.25,.0,1.25,2.2):
    a=array(r(t)); u=d(t)/linalg.norm(d(t)); w=array(F(*a)); p.arr(tuple(a),tuple(a+u*.75),B,3).arr(tuple(a),tuple(a+w*.62),R,2.8).pt(*a,None,ms=5)
fig(0,'wind','Blue: the step. Red: the field. Add up all dot products.',[p],w=7.4,h=5)
S=[]
for (dx,dy),t in(((1,0),'forward: 400'),((.8,.6),'like the force: 500'),((-.6,.8),'across: 0'),((-1,0),'backward: −400')):
    q=P((-4.2,4.8),(-1.1,4.2),t,eq=True,axes=False); a=array((dx,dy))*4.1; k=4*dx+3*dy; s=array((dx,dy))*k
    q.arr((0,0),tuple(a),B,3,ms=20).arr((0,0),(4,3),R,3,ms=20)
    if abs(k)>.01: q.seg((0,0),tuple(s),O,7)
    if abs(k)<4.9: q.dash((4,3),tuple(s),D,1.6)
    S.append(q.pt(0,0,None,ms=6))
fig(0,'sled','Red: the force. Blue: the way. Orange: the shadow of the force on the way.',S,w=12.2,h=3.5,ws=.03)
v=P((-.6,6.6),(-.7,4.9),None,eq=True,xt=[4],yt=[4]).rect(-.4,0,6.6,4,fc='#eaf3fb',ec=None).seg((-.4,0),(6.4,0),K,3).seg((-.4,4),(6.4,4),K,3)
for y in(.5,1,1.5,2,2.5,3,3.5):
    for x0 in(4.55,): v.arr((x0,y),(x0+.4*(4*y-y*y),y),'#9db8d2',2,ms=13)
for i in range(4):
    m=(i+.5,i+.5); v.arr((i,i),(i+1,i+1),B,3,ms=18).arr(m,(m[0]+.4*(4*m[1]-m[1]**2),m[1]),R,2.8,ms=17).pt(*m,None,c=R,ms=5)
fig(0,'river','Blue: the four steps of the swimmer. Red: the current in the middle of each step.',[v.txt(3.2,4.35,'bank',fs=14).txt(5.2,-.4,'bank',fs=14)],w=8,h=5.6)
g=P((-5.8,5.8),(-5.6,5.6),None,eq=True,xt=[],yt=[]).ell(0,0,5.4,5.4,ec='#9db8d2',fc='#eaf3fb',lw=2)
for x in(-4.8,-3.2,-1.6,1.6,3.2,4.8):
    for y in(-4.8,-3.2,-1.6,1.6,3.2,4.8):
        if hypot(x,y)<5.2 and abs(hypot(x,y)-4)>.35: g.arr((x+.11*y,y-.11*x),(x-.11*y,y+.11*x),'#a9bccd',1.8,ms=11)
g.txt(3.72,-.34,'4',fs=15).par(lambda t:4*cos(t),lambda t:4*sin(t),0,2*pi,K,2.4)
for k in range(6):
    t=k*pi/3+.3; a=array((4*cos(t),4*sin(t))); u=array((-sin(t),cos(t))); g.arr(tuple(a),tuple(a+2.3*u),B,3.4,ms=18).arr(tuple(a),tuple(a+1.25*u),R,3.6,ms=17).pt(*a,None,ms=6)
fig(0,'pool','Blue: the step. Red: the current. They always agree.',[g],w=6.2,h=6)
def bk(sg,t):
    q=P((-2.9,3),(-1.4,2.7),t,eq=True,axes=False).par(lambda t:t,lambda t:.09*t*t,-2.7,2.8,K,2.4); f=(1.45,1.9); q.arr((0,0),(2.1*sg,0),B,3.4,ms=22).arr((0,0),f,R,3.2,ms=22).seg((0,-.13),(f[0],-.13),O,6).dash(f,(f[0],-.1),D,1.5).pt(0,0,None,ms=7)
    return q.txt(f[0]+.12,f[1]+.3,'$\\vec{F}$',c=R,fs=19).txt(1.9*sg,-.42,'$d\\vec{r}$' if sg>0 else '$-d\\vec{r}$',c=B,fs=18,ha='left' if sg>0 else 'center').txt(0,-.95,'dot product positive' if sg>0 else 'dot product negative',fs=16)
fig(0,'back','The field is the same. Only the step has turned around.',[bk(1,'forward'),bk(-1,'backward')],w=10.4,h=4)
f=lambda x,y:2.4*exp(-((x-.6)**2+(y-.5)**2)/2.2)+1.3*exp(-((x+1.4)**2+(y+.8)**2)/1.2); A,B_=(-2.2,.6),(1.6,-.9)
def bz(q,c1,c2,c,A=A,B_=B_,lw=3.4): return q.par(lambda t:(1-t)**3*A[0]+3*(1-t)**2*t*c1[0]+3*(1-t)*t*t*c2[0]+t**3*B_[0],lambda t:(1-t)**3*A[1]+3*(1-t)**2*t*c1[1]+3*(1-t)*t*t*c2[1]+t**3*B_[1],0,1,c,lw)
q=cmap(P((-3,3),(-2.2,2.4),None,eq=True,axes=False),f,linspace(.2,2.4,9),lab=False,lw=1.3)
bz(q,(-1.2,3.2),(2.6,2.6),R);bz(q,(-.8,.6),(.4,-.2),K);bz(q,(-3,-2.4),(0,-3),G); q.pt(*A,'$A$',ms=9,dx=-14,dy=8,fs=17).pt(*B_,'$B$',ms=9,dx=12,dy=-6,fs=17)
fig(0,'paths','Three ways, the same difference in height.',[q],w=6.8,h=5)
a,b=(-2,-.6),(2,.5); L1=P((-2.8,2.8),(-2,2.55),'two ways from $A$ to $B$',eq=True,axes=False); L2=P((-2.8,2.8),(-2,2.55),'there on $C_1$, back on $-C_2$',eq=True,axes=False)
def mid(c1,c2): return tuple(.125*array(a)+.375*array(c1)+.375*array(c2)+.125*array(b))
for q,s in((L1,1),(L2,-1)):
    bz(q,(-1.6,2.6),(1.2,2.2),R,a,b); bz(q,(-1,-2.4),(1.6,-1.6),B,a,b); m=mid((-1.6,2.6),(1.2,2.2)); n=mid((-1,-2.4),(1.6,-1.6)); q.arr((m[0]-.12,m[1]),(m[0]+.14,m[1]-.01),R,3,ms=26).arr((n[0]-.13*s,n[1]-.01*s),(n[0]+.13*s,n[1]+.02*s),B,3,ms=26).pt(*a,'$A$',ms=9,dx=-22,dy=-4,fs=17).pt(*b,'$B$',ms=9,dx=10,dy=-4,fs=17).txt(m[0],m[1]+.33,'$C_1$',c=R,fs=17).txt(n[0],n[1]-.4,'$C_2$' if s>0 else '$-C_2$',c=B,fs=17)
fig(0,'loop','Same result on both ways, so 0 around the loop.',[L1,L2],w=10.4,h=4.2)
def sq(F,v,t,tot):
    q=vfield(P((.45,2.6),(.45,2.6),t,eq=True,step=1,ystep=1),F,xs=[.7,1.1,1.5,1.9,2.3],ys=[.7,1.1,1.5,1.9,2.3],c='#b5c0ca',k=.75)
    for s,e in(((1,1),(2,1)),((2,1),(2,2)),((2,2),(1,2)),((1,2),(1,1))): q.arr(s,e,B,3.2,ms=20)
    for (x,y),w in zip(((1.5,.84),(2.24,1.5),(1.5,2.17),(.8,1.5)),v): q.txt(x,y,w,c=R,fs=17,bg=True)
    return q.txt(1.5,1.5,tot,fs=17,bg=True)
fig(0,'square','Around the small square, side by side.',[sq(lambda x,y:(-y,x),('$-1$','$2$','$2$','$-1$'),'$(-y,\\;x)$','sum 2'),sq(lambda x,y:(2*x*y,x*x+1),('$3$','$5$','$-6$','$-2$'),'$(2xy,\\;x^2+1)$','sum 0')],w=9.6,h=5,ws=.12)
m=P((0,10),(0,5.4),None,axes=False).txt(5,4.8,'$f=x^2y+3x-2y^2$',c=K,fs=17).txt(2,.6,'$P=2xy+3$',c=B,fs=17).txt(8,.6,'$Q=x^2-4y$',c=G,fs=17).arr((3.7,4.3),(1.7,1.2),B,2.6).arr((2.5,1.2),(4.4,4.3),B,2.6).arr((6.3,4.3),(8.3,1.2),G,2.6).arr((7.5,1.2),(5.6,4.3),G,2.6).txt(1.5,3,'derive\nby $x$',c=B,fs=13).txt(8.5,3,'derive\nby $y$',c=G,fs=13).txt(4.45,2.2,'integrate\nby $x$',c=B,fs=12).txt(5.75,1.3,'integrate\nby $y$',c=G,fs=12)
fig(0,'reverse','Down: derive. Up: integrate.',[m],w=7,h=4)
