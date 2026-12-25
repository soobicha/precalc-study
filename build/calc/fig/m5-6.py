from numpy import *
def cr(s,k,dx=0,dy=0,ky=None):
    a,b=s.x; m=(a+b)/2+dx; s.x=(m-(b-a)/2*k,m+(b-a)/2*k); a,b=s.y; m=(a+b)/2+dy; s.y=(m-(b-a)/2*(ky or k),m+(b-a)/2*(ky or k)); return s
V_=dict(box=False,view=(-40,22),scale=(1,1,1)); N=[]
for t,k in(('flat disk',0),('dome',1),('deep bag',2)):
    s=S3((-1.4,1.4),(-1.4,1.4),(-1.4,1.4),t,**V_)
    if k==0: s.psurf(lambda r,t:(r*cos(t),r*sin(t),0),(0,1),(0,2*pi),c='#9cc3e6',n=(10,48),al=.95)
    if k==1: s.psurf(lambda p,t:(sin(p)*cos(t),sin(p)*sin(t),cos(p)),(0,pi/2),(0,2*pi),c='#f0c088',n=(16,48),al=.92)
    if k==2: s.psurf(lambda p,t:((1+.35*sin(2*p))*sin(p)*cos(t),(1+.35*sin(2*p))*sin(p)*sin(t),-1.25*cos(p)),(0,pi/2),(0,2*pi),c='#a9cfae',n=(16,48),al=.92)
    s.cur(lambda t:(cos(t),sin(t),0),0,2*pi,R,3.6,lift=.15); N.append(cr(s,.7,0,(0,.12,-.12)[k],.7))
fig(1,'same','One edge, three surfaces, one flux of the curl.',N,w=10.4,h=3.9)

# drone in the wind
def drone(p,x,y):
    p.rect(x-.3,y-.1,.6,.2,K,K,1); 
    for d in(-.42,.42): p.seg((x+d*.6,y+.08),(x+d,y+.22),K,2.4).seg((x+d-.22,y+.24),(x+d+.22,y+.24),K,3)
    p.seg((x-.22,y-.12),(x-.3,y-.26),K,2).seg((x+.22,y-.12),(x+.3,y-.26),K,2); return p
W=[]
for sg,t in((1,'the wind helps: $+$'),(-1,'the wind hinders: $-$')):
    p=P((-1.6,1.9),(-1.1,1.1),t,axes=False,eq=True)
    for x,y in((-1.15,.75),(-.05,.8),(1.05,.75),(-1.2,-.7),(-.1,-.75),(1.0,-.7),(-1.25,.05)): p.arr((x-.32*sg,y),(x+.32*sg,y),B,2.6)
    drone(p,-.25,0); p.arr((.3,0),(1.35,0),R,3.4).txt(1.5,0,'$d\\vec r$',c=R,fs=17,ha='left'); W.append(p)
p=P((-42,130),(-26,76),'one loop, 300 m',axes=False,eq=True).seg((0,0),(100,0),R,3).seg((100,0),(100,50),R,3).seg((100,50),(0,50),R,3).seg((0,50),(0,0),R,3)
for a,b in(((45,0),(58,0)),((100,20),(100,33)),((58,50),(45,50)),((0,33),(0,20))): p.arr(a,b,R,3,ms=18)
p.txt(50,-15,'$+300$',fs=15).txt(118,25,'0',fs=15).txt(50,64,'$-100$',fs=15).txt(-23,25,'$+100$',fs=15).txt(50,25,'sum $+300$',c=R,fs=16); W.append(p)
fig(2,'flight','Blue: the wind. Red: the way of the drone.',W,w=11,h=3.1,wr=[1.15,1.15,1.1])

# floor and wall
s=S3((0,2),(0,3),(0,4),None,box=False,view=(-58,22),scale=(1.15,1,.62),pad=.12)
s.face3([(0,0,0),(2,0,0),(2,3,0),(0,3,0)],fc='#f7dcc0',ec=K,lw=1.6,al=1).face3([(0,0,0),(0,3,0),(0,3,4),(0,0,4)],fc='#d3e5f5',ec=K,lw=1.6,al=1)
F=[(.13,.16,0),(1.86,.16,0),(1.86,2.84,0),(.13,2.84,0)]; H=[(0,.16,.3),(0,2.84,.3),(0,2.84,3.75),(0,.16,3.75)]
def loop(s,L,c):
    for i in range(4):
        a,b=array(L[i],float),array(L[(i+1)%4],float); s.seg3(tuple(a),tuple(b),c,3,lift=5); m=a+(b-a)*.44; n=a+(b-a)*.6; s.arr3(tuple(m),tuple(n),c,3,lift=6,ms=19)
loop(s,F,O); loop(s,H,B)
s.t3(1.0,1.5,0,'12',c=O,fs=20,bg=False).t3(0,1.5,2.05,'36',c=B,fs=20,bg=False)
s.t3(2.0,1.4,-.75,'$x=2$: $+15$',fs=14).t3(0,3.5,2.0,'$+36$',fs=14).t3(0,1.5,4.4,'$-3$',fs=14)
fig(3,'corner','On the common line: $-3$ and $+3$.',[s],w=6.6,h=5.2)

# one tile
g=lambda x,y:.9-.28*x*x-.2*y*y+.12*x*y
s=S3((-1.7,1.7),(-1.7,1.7),(-.6,1.4),'the whole surface',box=False,view=(-38,34),scale=(1,1,.7)).surf(g,c='#9cc3e6',x=(-1.5,1.5),y=(-1.5,1.5),n=26,al=.9,mesh=0)
for k in linspace(-1.5,1.5,11): s.cur(lambda t:(k,t,g(k,t)),-1.5,1.5,'#5f86ab',1.1,lift=.12).cur(lambda t:(t,k,g(t,k)),-1.5,1.5,'#5f86ab',1.1,lift=.12)
a,b=.3,-.9; s.face3([(a,b,g(a,b)),(a+.3,b,g(a+.3,b)),(a+.3,b+.3,g(a+.3,b+.3)),(a,b+.3,g(a,b+.3))],fc=O,ec=K,lw=1.6,al=1,lift=.4)
q=S3((-1.4,1.4),(-1.4,1.4),(-.4,1.9),'one tile, nearly flat',box=False,view=(-38,26),scale=(1,1,.85)).face3([(-1,-1,0),(1,-1,0),(1,1,0),(-1,1,0)],fc='#f7cfa4',ec=K,lw=1.6,al=1)
q.cur(lambda t:(.62*cos(t),.62*sin(t),0),-2.6,2.7,O,3.4,lift=.4).arr3((.62*cos(2.6),.62*sin(2.6),0),(.62*cos(2.95),.62*sin(2.95),0),O,3.4,lift=.5,ms=18)
q.arr3((0,0,0),(0,0,1.25),G,4,lift=3).t3(-.2,-.2,1.45,'$\\hat n$',c=G,fs=19).arr3((0,0,0),(.75,.55,1.35),R,4,lift=2).t3(1.05,.8,1.5,'curl',c=R,fs=17)
fig(4,'tile','A small tile is nearly flat. Only the part of the curl along $\\hat n$ counts.',[cr(s,.82),cr(q,.86)],w=9.4,h=4.3)

# three rings
Y=[]
for k,(t,c) in enumerate((('normal $+z$',lambda u:(cos(u),sin(u),0)),('normal $+x$',lambda u:(0,cos(u),sin(u))),('normal $+y$',lambda u:(sin(u),0,cos(u))))):
    e=[(0,0,1),(1,0,0),(0,1,0)][k]; s=S3((-1.25,1.5),(-1.25,1.5),(-1.25,1.5),t,box=False,view=(-135,24),scale=(1,1,1))
    for v,n in(((1.75,0,0),'$x$'),((0,1.75,0),'$y$'),((0,0,1.75),'$z$')): s.arr3((0,0,0),v,D,1.6,lift=1,ms=13).t3(v[0]*1.16,v[1]*1.16,v[2]*1.13,n,fs=15,bg=False)
    pts=[tuple(.98*array(c(u))) for u in linspace(0,2*pi,49)[:-1]]; s.face3(pts,fc='#d3e5f5',ec='#d3e5f5',lw=.5,al=.75,lift=.02).cur(c,0,2*pi,R,3.6,lift=2)
    for u in(.75,2.85,4.95): s.arr3(c(u-.1),c(u+.1),R,3.6,lift=3,ms=19)
    s.arr3((0,0,0),tuple(1.15*array(e)),G,5,lift=5,ms=20); Y.append(cr(s,.72))
fig(5,'face','Green: the normal. Look back from its tip: each ring goes counterclockwise.',Y,w=10.6,h=3.9)

# cans
Z=[]
for h,t in((1,'height 1: $8\\pi+4\\pi$'),(3,'height 3: $0+12\\pi$'),(5,'height 5: $-8\\pi+20\\pi$')):
    s=S3((-2.4,2.4),(-2.9,2.9),(-.3,6.2),t,box=False,view=(-62,16),scale=(1,1,.62)).psurf(lambda z,u:(2*cos(u),2*sin(u),z),(0,h),(0,2*pi),c='#9cc3e6',n=(6,40),al=.72,mesh=0).psurf(lambda r,u:(r*cos(u),r*sin(u),h),(0,2),(0,2*pi),c='#f0c088',n=(6,40),al=.9,mesh=0,lift=.1)
    s.cur(lambda u:(2*cos(u),2*sin(u),0),0,2*pi,R,3.6,lift=2).cur(lambda u:(2*cos(u),2*sin(u),h),0,2*pi,O,1.6,lift=1.5)
    for y in(-1.4,0,1.4): 
        d=.42
        if abs(3-h)+abs(y)>.1: s.arr3((0,y,h),(0,y+d*y,h+d*(3-h)),G,2.8,lift=6,ms=15)
    for u in(-1.45,1.45):
        for z in linspace(.35,h-.35,int(h)) if h>1 else(.5,): y=2*sin(u); s.arr3((2*cos(u),y,z),(2*cos(u),y+.32*y,z+.32*(3-z)),G,2.4,lift=6,ms=13)
    Z.append(cr(s,.62,0,-.1,.82))
fig(6,'can','Green: the curl. The lid (orange) and the wall (blue) together always give $12\\pi$.',Z,w=10.6,h=4.6)

# closed can taken apart
s=S3((-1.6,1.6),(-1.6,1.6),(-2.2,3.1),None,box=False,view=(-40,17),scale=(1,1,.8)).psurf(lambda r,u:(r*cos(u),r*sin(u),2.0),(0,1),(0,2*pi),c='#f0c088',n=(6,40),al=.95,mesh=0).psurf(lambda z,u:(cos(u),sin(u),z),(0,1.05),(0,2*pi),c='#9cc3e6',n=(6,40),al=.85,mesh=0).psurf(lambda r,u:(r*cos(u),r*sin(u),-1.0),(0,1),(0,2*pi),c='#a9cfae',n=(6,40),al=.95,mesh=0)
for z,c in((2.0,O),(1.05,B),(0,B),(-1.0,G)): s.cur(lambda u:(cos(u),sin(u),z),0,2*pi,c,2,lift=1)
s.arr3((0,0,2.0),(0,0,2.75),K,3,lift=5).arr3((0,0,-1.0),(0,0,-1.75),K,3,lift=5)
for u in(-1.9,.25): s.arr3((cos(u),sin(u),.5),(1.6*cos(u),1.6*sin(u),.5),K,3,lift=5)
s.t3(1.35,1.35,2.0,'lid $+8\\pi$',c=O,fs=17,ha='left',bg=False).t3(1.35,1.35,.42,'wall $+4\\pi$',c=B,fs=17,ha='left',bg=False).t3(1.35,1.35,-1.0,'bottom $-12\\pi$',c=G,fs=17,ha='left',bg=False)
fig(7,'closed','A closed can, taken apart. The sum is 0.',[cr(s,1.0,.55,0,.96)],w=6.6,h=4.9)

# nets
M=[]
for d,sag,t in((.75,0,'a shallow net'),(2.3,.55,'a deep net')):
    s=S3((-1.3,2.5),(0,3),(-.6,2.2),t,box=False,view=(-52,22),scale=(1,1,1),pad=.08)
    b=lambda u,v:(16*u*(1-u)*v*(1-v))**.55
    s.psurf(lambda u,v:(d*b(u,v),3*u+0*v,2*v-sag*b(u,v)),(0,1),(0,1),c='#a9cfae',n=(26,18),al=.62,mesh=1)
    C4=[(0,0,0),(0,3,0),(0,3,2),(0,0,2)]
    for i in range(4): a,e=array(C4[i],float),array(C4[(i+1)%4],float); s.seg3(tuple(a),tuple(e),R,4.4,lift=9); s.arr3(tuple(a+(e-a)*.42),tuple(a+(e-a)*.58),R,4.4,lift=9.5,ms=20)
    for y in(.8,1.7,2.6): s.arr3((-.95,y,1.3),(-.95+.5*y,y,1.3),B,3.2,lift=8,ms=17)
    s.t3(0,1.5,2.35,'$x=0$',c=R,fs=15,bg=False); M.append(s)
fig(8,'net','Blue: the water. The same red frame, so the same flux: 1.8.',M,w=9.8,h=4.3)

# tilted plane
n=array([2,3,6])/7.; u=array([3,-2,0])/sqrt(13); v=cross(n,u); c0=array([1.5,1.5,.75])
f=lambda t:1+.16*cos(2*t+.5)+.13*sin(3*t); tt=linspace(0,2*pi,400); k=sqrt(14/(.5*trapezoid(f(tt)**2,tt))); X=lambda t:tuple(c0+k*f(t)*(cos(t)*u+sin(t)*v))
s=S3((-1.6,4.4),(-1.6,4.4),(-1.6,3.6),None,box=False,view=(-62,34),scale=(1,1,.9),pad=.02)
pl=lambda a,b:tuple(c0+a*u+b*v); s.face3([pl(-3,-3),pl(3,-3),pl(3,3),pl(-3,3)],fc='#e8eef4',ec='#9fb2c4',lw=1.4,al=1).face3([X(t) for t in tt[:-1:4]],fc='#f7cfa4',ec='#f7cfa4',lw=.5,al=1,lift=.1).cur(X,0,2*pi,R,4,lift=.5)
for t in(4.6,.2,2.4): s.arr3(X(t-.06),X(t+.06),R,4,lift=1,ms=19)
s.arr3(tuple(c0),tuple(c0+1.9*n),G,4.4,lift=5).t3(*tuple(c0+2.25*n+array([-.1,-.15,0])),'$\\hat n$',c=G,fs=19).arr3(tuple(c0),tuple(c0+.42*array([5,2,4])),B,4.4,lift=4).t3(*tuple(c0+.47*array([5,2,4])),'curl',c=B,fs=17).t3(*tuple(c0-.9*u-.8*v),'area 14',fs=16,bg=False)
fig(9,'tilted','The curl is the same everywhere. So only the area and the tilt matter.',[cr(s,.86)],w=6.8,h=4.8)

a=P((-1.5,1.5),(-1.2,1.2),'interval',eq=True,axes=False).seg((-1.1,0),(1.1,0),B,5).pt(-1.1,0,None,c=R,ms=12).pt(1.1,0,None,c=R,ms=12)
b=P((-1.5,1.5),(-1.2,1.2),'flat region',eq=True,axes=False).poly([(1.15*cos(t)+.12*cos(2*t),.85*sin(t)) for t in linspace(0,2*pi,80)],fc='#cfe2f3',ec=R,lw=4)
c=S3((-1.3,1.3),(-1.3,1.3),(-.5,1.5),'bent surface',box=False,view=(-45,26),scale=(1,1,.75)).psurf(lambda p,t:(sin(p)*cos(t),sin(p)*sin(t),1.1*cos(p)),(0,pi/2),(0,2*pi),c='#9cc3e6',n=(14,44),al=.92).cur(lambda t:(cos(t),sin(t),0),0,2*pi,R,4,lift=.15)
d=S3((-1.3,1.3),(-1.3,1.3),(-1.3,1.3),'body',box=False,view=(-45,20),scale=(1,1,1)).psurf(lambda p,t:(sin(p)*cos(t),sin(p)*sin(t),cos(p)),(0,pi),(0,2*pi),c='#d98a80',n=(20,44),al=.95)
fig(10,'ladder','Blue: the inside. Red: the edge.',[a,b,c,d],w=11,h=3.2)

p=P((-2.3,2.3),(-1.5,2.25),None,axes=False,eq=True); Q3={'A':(0,1.7),'B':(1.75,-.95),'C':(-1.75,-.95)}
for a,b in(('A','B'),('B','C'),('C','A')): a1,b1=array(Q3[a]),array(Q3[b]); e=(b1-a1)/hypot(*(b1-a1)); p.arr(tuple(a1+.42*e),tuple(b1-.42*e),B,3.4,ms=20)
for m,(x,y) in Q3.items(): p.ell(x,y,.33,.33,fc='#cfe2f3',ec=B,lw=2).txt(x,y,m,fs=19)
p.txt(1.3,.55,'$+4$',fs=18).txt(0,-1.28,'$+3$',fs=18).txt(-1.35,.55,'$-5$',fs=18).txt(0,-.02,'around: 2',c=R,fs=18)
fig(11,'network','If all three comparisons fit together, the sum would be 0.',[p],w=5.6,h=4.2)
