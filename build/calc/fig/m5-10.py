from numpy import *
def cr(s,k,dx=0,dy=0,ky=None):
    a,b=s.x; m=(a+b)/2+dx; s.x=(m-(b-a)/2*k,m+(b-a)/2*k); a,b=s.y; m=(a+b)/2+dy; s.y=(m-(b-a)/2*(ky or k),m+(b-a)/2*(ky or k)); return s
BL,OR,GR='#9cc3e6','#f4c89c','#9fce9f'
sp=lambda p,t:(sin(p)*cos(t),sin(p)*sin(t),cos(p)); s=S3((-1.9,1.9),(-1.9,1.9),(-1.8,1.8),None,box=False,view=(-62,24),scale=(1,1,.95)).psurf(sp,(0,pi),(0,2*pi),c=BL,n=(20,44),al=.55)
for a,b,c,t in(((.3,-.2,-1.7),(.3,-.2,1.7),R,'I'),((-1.8,.25,.3),(1.8,.25,.3),B,'II'),((.25,-1.8,-.3),(.25,1.8,-.3),G,'III')): s.seg3(a,b,c,4.6,lift=.0).t3(*(1.13*x for x in b),t,c=c,fs=21,bg=False)
fig(1,'types','Each stick enters once and leaves once: type I, II and III.',[cr(s,.88)],w=5.6,h=4.8)

# the plane: one piece, a ring, the ring cut
X=linspace(-1.5,1.5,80); up=lambda x:1.1+.35*cos(1.6*x); lo=lambda x:-.9+.45*sin(1.7*x)
a=P((-2.3,2.3),(-2.4,2.4),'one piece',axes=False,eq=True).poly([(x,lo(x)) for x in X]+[(x,up(x)) for x in X[::-1]],fc='#cfe2f3',ec=B,lw=2.6).seg((.5,-2.2),(.5,2.2),D,2).seg((.5,lo(.5)),(.5,up(.5)),R,6)
b=P((-2.3,2.3),(-2.4,2.4),'a ring: two pieces',axes=False,eq=True).ell(0,0,2,2,fc=OR,ec=O,lw=2.6).ell(0,0,1,1,fc='white',ec=O,lw=2.6).seg((0,-2.35),(0,2.35),D,2).seg((-2.3,0),(2.3,0),D,2).seg((0,1),(0,2),R,6).seg((0,-2),(0,-1),R,6).seg((1,0),(2,0),B,6).seg((-2,0),(-1,0),B,6)
c=P((-2.3,2.3),(-2.4,2.4),'cut: one piece each',axes=False,eq=True)
for q,f,e in((1,'#cfe2f3',B),(-1,'#d5ead5',G)):
    c.poly([(2*cos(t),q*(2*sin(t)+.22)) for t in linspace(0,pi,70)]+[(cos(t),q*(sin(t)+.22)) for t in linspace(pi,0,50)],fc=f,ec=e,lw=2.6)
c.seg((.5,-2.35),(.5,2.35),D,2).seg((.5,.22+sqrt(.75)),(.5,.22+sqrt(3.75)),R,6).seg((.5,-.22-sqrt(.75)),(.5,-.22-sqrt(3.75)),R,6)
fig(2,'plane','The same question in the plane.',[a,b,c],w=10,h=3.8)

# can with a curved lid
g=lambda x,y:5-x*x/4
s=S3((-2.4,2.4),(-2.4,2.4),(0,5.4),None,box=False,view=(-40,18),scale=(1,1,1.15)).face3([(2*cos(t),2*sin(t),0) for t in linspace(0,2*pi,80)],fc='#f6d7b6',ec=O,lw=2.6,al=.9,lift=-4)
s.psurf(lambda t,k:(2*cos(t),2*sin(t),1+k*(g(2*cos(t),0)-1)),(0,2*pi),(0,1),c=BL,n=(48,8),al=.45).face3([(2*cos(t),2*sin(t),1) for t in linspace(0,2*pi,80)],fc=GR,ec=G,lw=2.4,al=.8).psurf(lambda r,t:(r*cos(t),r*sin(t),g(r*cos(t),0)),(0,2),(0,2*pi),c='#e98f84',n=(8,48),al=.85,lift=.2).cur(lambda t:(2*cos(t),2*sin(t),g(2*cos(t),0)),0,2*pi,R,3,lift=.5)
s.seg3((.6,-.5,0),(.6,-.5,1),D,2.2,'--',lift=2).seg3((.6,-.5,1),(.6,-.5,g(.6,0)),K,4.6,lift=6).seg3((.6,-.5,g(.6,0)),(.6,-.5,5.7),D,2.2,lift=8)
s.t3(2.55,1.5,4.35,'$f_2$',c=R,fs=22,bg=False).t3(2.55,1.5,1.0,'$f_1$',c=G,fs=22,bg=False).t3(2.6,1.6,0,'$D$',c='#a85708',fs=22,bg=False)
fig(3,'can','Between a lower and an upper surface, above the shadow $D$.',[cr(s,.84)],w=5.8,h=5)

# hourglass
def hg(s,ax=2,al=.55,c=OR,ec=O,h=2,lw=2.4):
    o=lambda r,t,z:{2:(r*cos(t),r*sin(t),z),0:(z,r*cos(t),r*sin(t)),1:(r*sin(t),z,r*cos(t))}[ax]
    s.psurf(lambda z,t:o(abs(z),t,z),(-h,h),(0,2*pi),c=c,n=(12,44),al=al)
    for z in(-h,h): s.face3([o(h,t,z) for t in linspace(0,2*pi,60)],fc=c,ec=ec,lw=lw,al=al*.8,lift=.1)
    return s
s=hg(S3((-2.4,2.4),(-2.4,2.4),(-2.6,2.6),'upright',box=False,view=(-52,16),scale=(1,1,1.08)))
s.seg3((1,0,-2.8),(1,0,2.8),D,2.2,lift=4).seg3((1,0,-2),(1,0,-1),R,6,lift=6).seg3((1,0,1),(1,0,2),R,6,lift=6)
p=P((-2.9,3.4),(-2.7,2.7),'from the side',yt=[(-2,'$-2$'),(-1,'$-1$'),(1,'1'),(2,'2')],xt=[(1,'1')],xl='x',yl='z',eq=True).poly([(-2,2),(2,2),(0,0)],fc=OR,ec=O,lw=2.4,al=.8).poly([(-2,-2),(2,-2),(0,0)],fc=OR,ec=O,lw=2.4,al=.8).seg((1,-2.6),(1,2.6),D,2).seg((1,1),(1,2),R,6).seg((1,-2),(1,-1),R,6).txt(1.75,.02,'air',fs=17,bg=True)
fig(4,'hourglass','Beside the middle the stick has two pieces.',[cr(s,.8),p],w=9,h=4.4)

# three shadows
def room(t):
    s=S3((-2.6,2.6),(-2.6,2.6),(-2.6,2.6),t,box=False,view=(-52,22),scale=(1,1,1)); L=2.6
    s.face3([(-L,-L,-L),(L,-L,-L),(L,L,-L),(-L,L,-L)],fc='#f3f3f3',ec=D,lw=1,al=1,lift=-20).face3([(-L,-L,-L),(-L,L,-L),(-L,L,L),(-L,-L,L)],fc='#f8f8f8',ec=D,lw=1,al=1,lift=-20).face3([(-L,L,-L),(L,L,-L),(L,L,L),(-L,L,L)],fc='#f8f8f8',ec=D,lw=1,al=1,lift=-20); return s
L=2.6; W=[]
s=room('cylinder'); r_=1.35; H=1.5
s.face3([(r_*cos(t),r_*sin(t),-L) for t in linspace(0,2*pi,60)],fc=R,ec=R,al=.45,lift=-10).face3([(-L,-r_,-H),(-L,r_,-H),(-L,r_,H),(-L,-r_,H)],fc=B,ec=B,al=.45,lift=-10).face3([(-r_,L,-H),(r_,L,-H),(r_,L,H),(-r_,L,H)],fc=G,ec=G,al=.45,lift=-10)
s.psurf(lambda t,z:(r_*cos(t),r_*sin(t),z),(0,2*pi),(-H,H),c='#d8d8d8',n=(44,6),al=.9).face3([(r_*cos(t),r_*sin(t),H) for t in linspace(0,2*pi,60)],fc='#ececec',ec=K,lw=1.4,al=1,lift=1); W.append(cr(s,.96))
s=room('hourglass'); q=.72
s.face3([(2*q*cos(t),2*q*sin(t),-L) for t in linspace(0,2*pi,60)],fc=R,ec=R,al=.45,lift=-10)
for z in(1,-1): s.face3([(-L,0,0),(-L,2*q,2*q*z),(-L,-2*q,2*q*z)],fc=B,ec=B,al=.45,lift=-10).face3([(0,L,0),(2*q,L,2*q*z),(-2*q,L,2*q*z)],fc=G,ec=G,al=.45,lift=-10)
hg(s,2,.9,'#d8d8d8',K,2*q,1.4); W.append(cr(s,.96))
fig(5,'shadows','Red: shadow for type I. Blue: type II. Green: type III.',W,w=9,h=4.4)

# turned
W=[]
for ax,t in((2,'upright: not type I'),(0,'along $x$: not type II'),(1,'along $y$: not type III')):
    s=hg(S3((-2.6,2.6),(-2.6,2.6),(-2.6,2.6),t,box=False,view=(-52,20),scale=(1,1,1)),ax); o=lambda v:{2:(1.05,-.35,v),0:(v,-.35,1.05),1:(1.05,v,.35)}[ax]; m=sqrt(1.05**2+.35**2)
    s.seg3(o(-2.9),o(2.9),D,2.2,lift=4).seg3(o(-2),o(-m),R,5.5,lift=6).seg3(o(m),o(2),R,5.5,lift=6); W.append(cr(s,.74))
fig(6,'turned','The stick along the long axis has two pieces.',W,w=10.5,h=4)

# swimming ring
def tor(s,a=0,b=2*pi,c=BL,al=.9,dx=0,dy=0,R0=3,r0=1,n=60): return s.psurf(lambda t,u:((R0+r0*cos(u))*cos(t)+dx,(R0+r0*cos(u))*sin(t)+dy,r0*sin(u)),(a,b),(0,2*pi),c=c,n=(n,20),al=al)
s=tor(S3((-4.6,4.6),(-4.6,4.6),(-2.6,2.6),'flat on the floor',box=False,view=(-52,30),scale=(1,1,.565)),al=.6)
s.seg3((3,0,-2),(3,0,2.6),D,2.2,lift=6).seg3((3,0,-1),(3,0,1),G,6,lift=8).seg3((0,-5.4,0),(0,5.4,0),D,2.2,lift=0).seg3((0,-4,0),(0,-2,0),R,6,lift=8).seg3((0,2,0),(0,4,0),R,6,lift=8)
p=P((-5.2,5.2),(-4.7,4.7),'from above',axes=False,eq=True).ell(0,0,4,4,fc='#cfe2f3',ec=B,lw=2.6).ell(0,0,2,2,fc='white',ec=B,lw=2.6).seg((-5,0),(5,0),D,2).seg((-4,0),(-2,0),R,6).seg((2,0),(4,0),R,6).seg((-5,3),(5,3),D,2).seg((-sqrt(7),3),(sqrt(7),3),G,6).txt(-4.35,-.62,'$-4$',fs=15).txt(-1.45,-.62,'$-2$',fs=15).txt(1.6,-.62,'2',fs=15).txt(4.3,-.62,'4',fs=15).txt(0,.55,'air',fs=16)
fig(7,'ring','Red: two pieces. Green: one piece.',[cr(s,.72),p],w=9.4,h=4.4,wr=(1.15,1))

# sofa
s=S3((0,3.4),(0,2.6),(0,2.6),None,box=False,view=(-52,24),scale=(1.1,.85,.85),pad=.05); Lp=[(0,0),(2,0),(2,2),(1.2,2),(1.2,.9),(0,.9)]
for x in(0,3): s.face3([(x,y,z) for y,z in Lp],fc=BL,ec=B,lw=2,al=.55,lift=1 if x else -1)
for (y0,z0),(y1,z1) in zip(Lp,Lp[1:]+Lp[:1]): s.face3([(0,y0,z0),(3,y0,z0),(3,y1,z1),(0,y1,z1)],fc=BL,ec=B,lw=1.6,al=.4)
s.seg3((2.2,1.6,-.4),(2.2,1.6,2.6),D,2,lift=4).seg3((2.2,1.6,0),(2.2,1.6,2),R,5.5,lift=6).seg3((-.4,.5,.45),(3.6,.5,.45),D,2,lift=4).seg3((0,.5,.45),(3,.5,.45),B,5.5,lift=6).seg3((1.1,-.5,.45),(1.1,2.5,.45),D,2,lift=4).seg3((1.1,0,.45),(1.1,2,.45),G,5.5,lift=6)
e=lambda t:(.35,.2+1.35*t,.45+1.35*t)
s.seg3(e(-.45),e(1.45),D,2,'--',lift=8).seg3(e(-.148),e(.333),O,5.5,lift=9).seg3(e(.741),e(1.148),O,5.5,lift=9)
fig(8,'sofa','Red, blue, green: one piece. Orange, slanted: two pieces.',[cr(s,1.06,-.04,0)],w=6.4,h=4.8)

# cuts
s=S3((-2.6,2.6),(-2.6,2.6),(-2.9,2.9),'two cones',box=False,view=(-52,18),scale=(1,1,1.1))
for z,c,e in((1,'#9cc3e6',B),(-1,'#f4c89c',O)):
    s.psurf(lambda r,t:(r*cos(t),r*sin(t),z*(r+.4)),(0,2),(0,2*pi),c=c,n=(10,44),al=.85).face3([(2*cos(t),2*sin(t),z*2.4) for t in linspace(0,2*pi,60)],fc=c,ec=e,lw=2.2,al=.9,lift=1 if z>0 else -1)
q=S3((-5.4,5.4),(-5.4,5.4),(-2.6,2.6),'four quarters',box=False,view=(-52,38),scale=(1,1,.48))
for k,c in enumerate((BL,OR,GR,'#e3b1ab')):
    a=k*pi/2; dx,dy=(.85*cos(a+pi/4),.85*sin(a+pi/4)); tor(q,a,a+pi/2,c,1,dx,dy,n=18)
    for b in(a,a+pi/2): q.face3([((3+cos(u))*cos(b)+dx,(3+cos(u))*sin(b)+dy,sin(u)) for u in linspace(0,2*pi,40)],fc=c,ec=K,lw=1.6,al=1,lift=.12)
fig(9,'cuts','Each piece is simple.',[cr(s,.8),cr(q,.74)],w=9.4,h=4.4,wr=(1,1.3))

# dike
s=S3((0,10),(0,6),(0,3.2),None,box=False,view=(-58,22),scale=(1.45,1,.55),pad=.05); T=[(0,0),(6,0),(4,2),(2,2)]
for x in(0,10): s.face3([(x,y,z) for y,z in T],fc='#c9b28a',ec='#7a5c2e',lw=2.2,al=.7,lift=1 if x else -1)
for (y0,z0),(y1,z1) in zip(T,T[1:]+T[:1]): s.face3([(0,y0,z0),(10,y0,z0),(10,y1,z1),(0,y1,z1)],fc='#d9c7a3',ec='#7a5c2e',lw=1.8,al=.5)
s.seg3((5,-.9,1),(5,6.9,1),D,2,lift=5).seg3((5,1,1),(5,5,1),G,5.5,lift=7).seg3((8,3.2,-.5),(8,3.2,3),D,2,lift=5).seg3((8,3.2,0),(8,3.2,2),R,5.5,lift=7).seg3((-1,3,1.45),(11.2,3,1.45),D,2,lift=5).seg3((0,3,1.45),(10,3,1.45),B,5.5,lift=6)
s.t3(5,7.4,1.02,'III',c=G,fs=19,bg=False).t3(8,3.2,3.35,'I',c=R,fs=19,bg=False).t3(11.8,3,1.45,'II',c=B,fs=19,bg=False).t3(10.6,3,-.35,'6 m',fs=16,bg=False).t3(10.2,3,2.28,'2 m',fs=16,bg=False)
fig(10,'dike','Three directions, three ways to add up the same volume.',[cr(s,1.06,0,-.03)],w=7.4,h=4.4)

# beams
A=radians(50); arc=lambda r,a,b:[(r*cos(t),r*sin(t)) for t in linspace(a,b,90)]
p=P((-3.6,3.6),(-3.0,3.0),None,axes=False,eq=True).poly([(3.3*cos(t),2.75*sin(t)) for t in linspace(0,2*pi,120)],fc='#fbf1e6',ec='#b48a5a',lw=2.4)
p.poly(arc(1.75,A,2*pi-A)+[((1.32+.43*cos(t))*cos(-A)*1.0+0,(1.32+.43*cos(t))*sin(-A)) for t in linspace(0,pi,10)]+arc(.92,2*pi-A,A),fc='#e98f84',ec=R,lw=2.4).poly([(.12+.6*cos(t),.6*sin(t)) for t in linspace(0,2*pi,60)],fc='#dfe7ef',ec=K,lw=2)
p.arr((0,2.95),(0,-2.95),B,3,ms=22).seg((0,1.75),(0,.92),B,8).seg((0,-.92),(0,-1.75),B,8).arr((-1.32,2.95),(-1.32,-2.95),G,3,ms=22).seg((-1.32,sqrt(1.75**2-1.32**2)),(-1.32,-sqrt(1.75**2-1.32**2)),G,8)
p.txt(.2,2.3,'two pieces',c=B,fs=16,ha='left').txt(-2.38,1.2,'one\npiece',c=G,fs=16).txt(1.85,.0,'cord',fs=16,ha='left').seg((.76,0),(1.75,0),K,1.4)
fig(11,'beam','Red: the tumor. The blue beam also meets the healthy cord.',[p],w=6.2,h=5.2)
