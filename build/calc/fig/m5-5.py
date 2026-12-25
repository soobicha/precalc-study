from numpy import *
def cr(s,k,dx=0,dy=0,ky=None):
    a,b=s.x; m=(a+b)/2+dx; s.x=(m-(b-a)/2*k,m+(b-a)/2*k); a,b=s.y; m=(a+b)/2+dy; s.y=(m-(b-a)/2*(ky or k),m+(b-a)/2*(ky or k)); return s
f=lambda x,y:.55+.5*(1-.55*x*x-.7*y*y)+.2*x; X=lambda t:1.45*cos(t); Y=lambda t:1.15*sin(t)+.12*cos(2*t)
s=S3((-1.6,1.6),(-1.6,1.6),(-.6,1.5),None,box=False,view=(-52,34),scale=(1,1,.62)).psurf(lambda r,t:(r*X(t),r*Y(t),f(r*X(t),r*Y(t))),(0,1),(0,2*pi),c='#9cc3e6',n=(18,60),al=.85,mesh=0).cur(lambda t:(X(t),Y(t),f(X(t),Y(t))),0,2*pi,K,3.4,lift=.2)
for r,t in((0,0),(.58,.3),(.58,1.35),(.58,2.4),(.58,3.45),(.58,4.5),(.58,5.55)):
    x,y=r*X(t),r*Y(t); s.cur(lambda u:(x+.2*cos(u),y+.2*sin(u),f(x+.2*cos(u),y+.2*sin(u))),0,5.4,O,2.2,lift=.3); u=5.4; s.arr3((x+.2*cos(u-.1),y+.2*sin(u-.1),f(x+.2*cos(u-.1),y+.2*sin(u-.1))),(x+.2*cos(u+.35),y+.2*sin(u+.35),f(x+.2*cos(u+.35),y+.2*sin(u+.35))),O,2.2,lift=.4,ms=12)
for t in(4.4,5.9,1.2,2.9): s.arr3((X(t-.05),Y(t-.05),f(X(t-.05),Y(t-.05))),(X(t+.05),Y(t+.05),f(X(t+.05),Y(t+.05))),R,3.4,lift=9,ms=17)
s.t3(X(4.9)+.1,Y(4.9)-.35,f(X(4.9),Y(4.9))-.1,'$C$',c=R,fs=20)
fig(1,'film','Small loops cancel. The edge $C$ is left.',[cr(s,.72,0,0,.66)],w=6.6,h=4.2)

FL_=[(lambda x,y:(1,0),'1: sum 0'),(lambda x,y:(1-y/2,0),'2: sum 8'),(lambda x,y:(1-y/2,x/2-1),'3: sum 16'),(lambda x,y:(1 if y<3 else 1-.75*(y-3),0),'4: sum 3'),(lambda x,y:(1-y if y<2 else y-3,0),'5: sum 0')]; CF=[lambda y:0,lambda y:.5,lambda y:1,lambda y:.75*(y>=3),lambda y:1 if y<2 else -1]; Q5=[]
for (F,ti),cf in zip(FL_,CF):
    p=P((-.45,4.45),(-.45,4.45),ti,eq=True,axes=False,xt=[],yt=[])
    for y0 in arange(0,4,.5):
        c=cf(y0+.25); p.rect(0,y0,4,.5,('#ffffff' if c==0 else (1,1-.28*c,1-.52*c) if c>0 else '#bcd3ec'),'none')
    p.rect(0,0,4,4,'none',K,2.4)
    for x in arange(.5,4,1):
        for y in arange(.4,4,.8):
            u,v=F(x,y)
            if hypot(u,v)>.06: p.arr((x-.36*u,y-.36*v),(x+.36*u,y+.36*v),B,2.4,ms=11)
    p.arr((1.8,0),(2.25,0),R,2.6,ms=17).arr((4,1.8),(4,2.25),R,2.6,ms=17).arr((2.2,4),(1.75,4),R,2.6,ms=17).arr((0,2.2),(0,1.75),R,2.6,ms=17); Q5.append(p)
fig(0,'five','Orange: turns to the left. Blue: turns to the right. The sum around the edge follows.',Q5,w=9.2,h=6.6,cols=3)
Z3=[]
for ti,al in(('level: 3',0),('slanted: 1.5',pi/3),('vertical wall: 0',pi/2)):
    n=array((sin(al),0,cos(al))); e1=array((cos(al),0,-sin(al))); e2=array((0,1,0)); s=S3((-1.5,1.7),(-1.3,1.3),(-1.3,2.1),ti,box=False,view=(-28,16),scale=(1,1,1)); f=lambda a,b:tuple(a*e1+b*e2)
    s.face3([f(-1,-1),f(1,-1),f(1,1),f(-1,1)],fc='#cfe2f3',ec=B,lw=2,al=.9,lift=-2).arr3((0,0,0),(0,0,1.9),R,4.4,lift=9,ms=20).arr3((0,0,0),tuple(1.15*n) if al else (0,0,1.05),G,4,lift=10,ms=18).pt(0,0,0,None,ms=7,lift=11)
    if al: s.t3(*(1.3*n+array((.12,0,.14 if al<1.5 else -.32))),'$\\hat n$',c=G,fs=18)
    else: s.t3(.34,0,.75,'$\\hat n$',c=G,fs=18)
    s.t3(-.3 if al<1.5 else -.35,0,1.95,'curl',c=R,fs=16,ha='right'); s.x=(s.x[0]*.78,s.x[1]*.82); s.y=(s.y[0]*.72,s.y[1]*.98); Z3.append(s)
fig(0,'tilt','The same rotation. What counts depends on how the surface lies in it.',Z3,w=10.4,h=3.9)
g=lambda x,y:1.9+.45*(1-.5*x*x-.6*y*y)+.18*x
s=S3((-1.9,1.9),(-1.7,1.7),(-.2,2.9),None,box=False,view=(-52,24),scale=(1,1,.85)).face3([(X(t),Y(t),0) for t in linspace(0,2*pi,80)],fc='#cfe2f3',ec='none',al=.95,lift=-2).cur(lambda t:(X(t),Y(t),0),0,2*pi,R,3.4,lift=2).psurf(lambda r,t:(r*X(t),r*Y(t),g(r*X(t),r*Y(t))),(0,1),(0,2*pi),c='#f0c088',n=(12,48),al=.75,mesh=0).cur(lambda t:(X(t),Y(t),g(X(t),Y(t))),0,2*pi,R,2.6,lift=.2)
for t in(4.4,5.9,1.2,2.9): s.arr3((X(t-.05),Y(t-.05),0),(X(t+.05),Y(t+.05),0),R,3.2,lift=9,ms=17)
for t in(4.6,5.9): s.arr3((X(t-.05),Y(t-.05),g(X(t-.05),Y(t-.05))),(X(t+.05),Y(t+.05),g(X(t+.05),Y(t+.05))),R,2.6,lift=9,ms=15)
s.arr3((0,0,0),(0,0,.95),G,4,lift=9).t3(.2,0,.8,'$\\hat k$',c=G,fs=19).t3(1.0,1.3,-.05,'Green',fs=19,ha='left').t3(1.0,1.3,2.0,'Stokes',fs=19,ha='left')
fig(0,'flat','Below: flat, Green. Above: bent, Stokes.',[cr(s,.86,.2,0,.84)],w=6.6,h=5)
A1=S3((-1.2,1.2),(-1.2,1.2),(-1.2,1.2),'cap',box=False,view=(-40,20),scale=(1,1,1)); U_=lambda a,q:(sin(a)*cos(q),sin(a)*sin(q),cos(a)); a0=arccos(.6); th_=linspace(0,2*pi,60)
A1.psurf(lambda a,q:U_(a,q),(a0,pi),(0,2*pi),c='#e3e8ec',n=(14,40),al=.3,mesh=0).psurf(lambda a,q:U_(a,q),(0,a0),(0,2*pi),c='#8fb8dd',n=(8,40),al=.95).cur(lambda q:U_(a0,q),0,2*pi,R,4,lift=2)
A2=S3((-1.2,1.2),(-1.6,1.6),(-1.2,1.2),'tube: two edges',box=False,view=(-62,16),scale=(1,1,1)).psurf(lambda v,q:(.8*cos(q),v,.8*sin(q)),(-1.5,1.5),(0,2*pi),c='#8fb8dd',n=(10,40),al=.9).cur(lambda q:(.8*cos(q),1.5,.8*sin(q)),0,2*pi,R,4,lift=9).cur(lambda q:(.8*cos(q),-1.5,.8*sin(q)),0,2*pi,R,4,lift=9)
b0=arccos(.45); V_=lambda a,q:(cos(a),sin(a)*cos(q),sin(a)*sin(q)); A3=S3((-1.2,1.2),(-1.2,1.2),(-1.2,1.2),'cut on the right',box=False,view=(-32,16),scale=(1,1,1)).psurf(V_,(b0,pi),(0,2*pi),c='#8fb8dd',n=(16,40),al=.92).face3([V_(b0,q) for q in th_],fc='#eef4fa',ec='none',al=.65,lift=1).cur(lambda q:V_(b0,q),0,2*pi,R,4,lift=9)
fig(0,'edges','Red: the boundary curve. A tube has two of them.',[A1,A2,A3],w=10.6,h=3.9)
def man(s,o,up,wk,lf):
    o,up,wk,lf=[array(q,float) for q in(o,up,wk,lf)]; T3=lambda q:tuple(q); hip=o+.42*up
    s.seg3(T3(o-.14*wk),T3(hip),K,4,lift=20).seg3(T3(o+.14*wk),T3(hip),K,4,lift=20).seg3(T3(hip),T3(o+.82*up),K,5,lift=20).seg3(T3(o+.62*up-.17*wk),T3(o+.72*up+.17*wk),K,3,lift=20).pt(*(o+1.0*up),None,ms=15,lift=21).arr3(T3(o+.0*up),T3(o+.95*wk),R,4,lift=19,ms=20)
W2=[]
for ti,sg in(('normal up',1),('normal down',-1)):
    s=S3((-1.6,1.9),(-1.6,1.6),(-1.2,2.0),ti,box=False,view=(-38,20),scale=(1,1,1)).psurf(lambda r,q:(1.25*r*cos(q),1.25*r*sin(q),.95*(1-r*r)),(0,1),(0,2*pi),c='#9cc3e6',n=(12,44),al=.9 if sg>0 else .8).cur(lambda q:(1.25*cos(q),1.25*sin(q),0),0,2*pi,R,3.4,lift=2)
    s.arr3((0,0,.95),(0,0,.95+.85*sg) if sg>0 else (0,0,.02),G,4.4,lift=30,ms=20); s.t3(.25,0,1.65 if sg>0 else .3,'$\\hat n$',c=G,fs=20)
    q=-.95; o=(1.25*cos(q),1.25*sin(q),0); man(s,o,(0,0,sg),(-sg*sin(q),sg*cos(q),0),None or (0,0,0)); s.x=(-1.5,1.5); s.y=(-.75,1.85) if sg>0 else (-1.45,1.15); W2.append(s)
fig(0,'walker','Head along $\\hat n$, surface on the left. The two walks are opposite.',W2,w=9.4,h=4.5)
d=S3((-1.6,1.6),(-1.6,1.6),(-.2,2),'tent, outward',box=False,view=(-36,22),scale=(1,1,.95)); C4=[(1.15,0),(0,1.15),(-1.15,0),(0,-1.15)]
for i in range(4): d.face3([(*C4[i],0),(*C4[(i+1)%4],0),(0,0,1.5)],fc='#9cc3e6',ec=B,lw=1.6,al=.92)
for i in range(4): a,b=array(C4[i]),array(C4[(i+1)%4]); d.arr3((*(a+.35*(b-a)),0),(*(a+.7*(b-a)),0),R,3.6,lift=9,ms=20).seg3((*a,0),(*b,0),R,3.6,lift=8)
for i in(0,): a,b=array(C4[i]),array(C4[(i+1)%4]); m=(a+b)/3; nn=array((*(a+b),1.15**2/1.5*1.0)); nn=nn/linalg.norm(nn); d.arr3((*m,.5),tuple(array((*m,.5))+.75*nn),G,4,lift=12,ms=18)
e=S3((-1.75,1.75),(-1.75,1.75),(-.55,1.7),'pot, outward',box=False,view=(-36,30),scale=(1,1,.95)).psurf(lambda z,t:(cos(t),sin(t),z),(0,1.15),(0,2*pi),c='#f0c088',n=(10,48),al=.9).face3([(cos(t),sin(t),0) for t in linspace(0,2*pi,50)],fc='#d9a56b',ec='#a85708',lw=1,lift=-3).cur(lambda t:(cos(t),sin(t),1.15),0,2*pi,R,3.8,lift=.1)
for t in(-2.35,.25): e.arr3((cos(t),sin(t),.55),(1.7*cos(t),1.7*sin(t),.55),G,4,lift=9,ms=18)
for t in(-1.7,-.55,.6,2.2): e.arr3((cos(t+.07),sin(t+.07),1.15),(cos(t-.07),sin(t-.07),1.15),R,3.4,lift=12,ms=19)
for q in(d,e): q.x=(q.x[0]*.8,q.x[1]*.8); q.y=(q.y[0]*.86,q.y[1]*.9)
fig(0,'pot','Seen from above: the tent counterclockwise, the pot clockwise.',[d,e],w=9.4,h=4.3)
a=S3((-1.3,1.3),(-1.3,1.3),(-.2,1.7),'one cup',box=False,view=(-36,22),scale=(1,1,1)).psurf(lambda z,t:(cos(t),sin(t),z),(0,1.4),(0,2*pi),c='#9cc3e6',n=(10,48),al=.85).face3([(cos(t),sin(t),0) for t in linspace(0,2*pi,50)],fc='#f0c088',ec=O,lw=2.4,lift=-3).cur(lambda t:(cos(t),sin(t),1.4),0,2*pi,R,3.6,lift=3).cur(lambda t:(cos(t),sin(t),0),-2.2,1.0,O,3.2,lift=3)
b=S3((-1.3,1.3),(-1.3,1.3),(-1.1,1.7),'two smooth pieces',box=False,view=(-36,22),scale=(1,1,1)).psurf(lambda z,t:(cos(t),sin(t),z),(0.15,1.55),(0,2*pi),c='#9cc3e6',n=(10,48),al=.85).face3([(cos(t),sin(t),-.95) for t in linspace(0,2*pi,50)],fc='#f0c088',ec=O,lw=2.4,lift=-3).t3(1.0,.72,.85,'wall',fs=17,ha='left').t3(1.0,.72,-.95,'bottom',fs=17,ha='left')
b.x=(b.x[0],b.x[1]+.55); a.x=(a.x[0]-.1,a.x[1]+.1)
fig(0,'cup','At the orange line the slope jumps. Each piece alone is smooth.',[a,b],w=8.6,h=4.4)
s=S3((-2.4,2.4),(-2.4,2.4),(0,6),None,ticks=False,box='axes',view=(-35,18),scale=(.75,.75,1)); T=linspace(0,2*pi,49)
for u,v in zip(T[:-1],T[1:]): s.face3([(2*cos(u),2*sin(u),0),(2*cos(v),2*sin(v),0),(2*cos(v),2*sin(v),5.6),(2*cos(u),2*sin(u),5.6)],fc='#dfe6ec',ec='#dfe6ec',al=.4)
s.face3([(2*cos(u),2*sin(u),3-2*cos(u)) for u in T],fc=O,ec=None,al=.75,lift=2).cur(lambda t:(2*cos(t),2*sin(t),3-2*cos(t)),0,2*pi,R,3.6,lift=6)
for t in(-1.3,.7): s.arr3((2*cos(t-.06),2*sin(t-.06),3-2*cos(t-.06)),(2*cos(t+.06),2*sin(t+.06),3-2*cos(t+.06)),R,3.4,lift=9,ms=17)
s.arr3((0,0,3),(1.1,0,4.1),G,3.2,lift=9,t='$\\hat n$',fs=18).t3(-1.55,-1.9,5.2,'$C$',c=R,fs=19)
fig(0,'pole','The slanted disk $z=3-x$ inside the cylinder.',[s],w=5.2,h=5)
q=P((-.35,2.7),(-.7,7.1),None,xt=[1,2],yt=[],xl='r',yl='\\theta').rect(0,0,2,2*pi,'#f6e3cf',O,2.2)
for r_ in(.5,1,1.5): q.seg((r_,0),(r_,2*pi),'#c98a3c',1.2)
for i in range(1,8): q.seg((0,i*pi/4),(2,i*pi/4),'#c98a3c',1.2)
q.txt(-.2,2*pi,'$2\\pi$',fs=15).pt(1.5,pi/4*7,None,c=K,ms=9).arr((1.5,pi/4*7),(1.95,pi/4*7),R,3.6,ms=16).arr((1.5,pi/4*7),(1.5,pi/4*7+.85),B,3.6,ms=16)
s=S3((-2.4,2.6),(-2.4,2.4),(.4,5.6),None,box=False,view=(-35,20),scale=(.8,.8,.8)); Zs=lambda r,t:(r*cos(t),r*sin(t),3-r*cos(t)); s.face3([Zs(2,t) for t in linspace(0,2*pi,60)],fc='#f6c48a',ec=R,lw=2.6,al=.95,lift=-2)
for r_ in(.5,1,1.5): s.cur(lambda t,r_=r_:Zs(r_,t),0,2*pi,'#c98a3c',1.3,lift=1)
for i in range(8): s.seg3(Zs(0,0),Zs(2,i*pi/4),'#c98a3c',1.3,lift=1)
A=array(Zs(1.5,pi/4*7)); c7,s7=cos(pi/4*7),sin(pi/4*7); s.arr3(tuple(A),tuple(A+1.0*array((c7,s7,-c7))),R,4,lift=8,ms=18).arr3(tuple(A),tuple(A+.85*array((-1.5*s7,1.5*c7,1.5*s7))),B,4,lift=8,ms=18).arr3(tuple(A),tuple(A+1.05*array((1,0,1))*1.2),G,4.4,lift=9,ms=20).pt(*A,None,ms=8,lift=10)
s.t3(*(A+array((c7,s7,-c7))*1.25),'$\\vec s_r$',c=R,fs=18).t3(*(A+array((-1.5*s7,1.5*c7,1.5*s7))*1.08),'$\\vec s_\\theta$',c=B,fs=18).t3(*(A+array((1.45,0,1.5))),'$(r,0,r)$',c=G,fs=17,ha='left')
fig(0,'net','The rectangle becomes the slanted disk. The normal points up.',[q,cr(s,.8,.1,-.1,.8)],w=9.6,h=4.9,wr=[1,1.7])
s=S3((-3.6,3.6),(-3.6,3.6),(-.5,9.6),None,box=False,view=(-42,16),scale=(1,1,.42)).psurf(lambda r,t:(r*cos(t),r*sin(t),9-r*r),(0,3),(0,2*pi),c='#9cc3e6',n=(16,48),al=.92).cur(lambda t:(3*cos(t),3*sin(t),0),0,2*pi,R,4.4,lift=3).arr3((0,0,9),(0,0,12.2),G,4.4,lift=9)
for t in(-2.0,-.8,.5): s.arr3((3*cos(t-.06),3*sin(t-.06),0),(3*cos(t+.06),3*sin(t+.06),0),R,3.6,lift=9,ms=20)
s.t3(.75,.6,12.0,'$\\hat n$',c=G,fs=20).t3(1.3,-1.45,-2.6,'here $z=0$: only $(-y,\\,x)$ counts',c=R,fs=16); cr(s,.86,0,-.35,.95)
fig(0,'dome','The curl on the dome is ugly. On the edge everything is easy.',[s],w=7,h=4.8)
