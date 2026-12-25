from numpy import *
import builtins
def cr(s,k,dx=0,dy=0,ky=None):
    a,b=s.x; m=(a+b)/2+dx; s.x=(m-(b-a)/2*k,m+(b-a)/2*k); a,b=s.y; m=(a+b)/2+dy; s.y=(m-(b-a)/2*(ky or k),m+(b-a)/2*(ky or k)); return s
sp=lambda p,t:(sin(p)*cos(t),sin(p)*sin(t),cos(p)); V_=dict(box=False,view=(-40,16),scale=(1,1,.8)); C=lambda h,R_=1:[(R_*cos(t),R_*sin(t),h) for t in linspace(0,2*pi,60)]
s=S3((-1.5,1.5),(-1.5,1.5),(-1,1.6),'taken apart: open',**V_).psurf(lambda p,t:(sin(p)*cos(t),sin(p)*sin(t),cos(p)+.15),(0,pi/2),(0,2*pi),c='#9cc3e6',n=(16,48),al=.92).face3(C(-.45),fc=O,ec='#a85708',lw=2,al=.9)
q=S3((-1.5,1.5),(-1.5,1.5),(-1,1.6),'together: closed',**V_).psurf(sp,(0,pi/2),(0,2*pi),c='#9cc3e6',n=(16,48),al=.92).face3(C(0),fc=O,ec='#a85708',lw=2,al=.9,lift=-3).arr3((0,0,-.05),(0,0,-.75),R,3,lift=-4)
for p,t in((0,0),(.8,-.75),(.8,.6),(.8,-2.2)): u=array(sp(p,t)); q.arr3(tuple(u),tuple(u*1.5),R,3,lift=.05)
fig(1,'halfball','Dome and disk. Together they have no edge.',[cr(s,.86),cr(q,.86)],w=9,h=4.3)

# museum
p=P((-1.6,10.6),(-1.0,3.5),None,axes=False,eq=True)
for k,(fc,n) in enumerate((('#cfe2f3','hall 1'),('#f7dcc0','hall 2'),('#d5ead7','hall 3'))): p.rect(3*k,0,3,2.4,fc,'none',0).txt(3*k+1.5,1.85,n,fs=16)
W=dict(c=K,lw=4)
for a,b in(((0,0),(0,.9)),((0,1.5),(0,2.4)),((0,2.4),(4.2,2.4)),((4.8,2.4),(9,2.4)),((9,2.4),(9,1.5)),((9,.9),(9,0)),((9,0),(0,0)),((3,0),(3,.9)),((3,1.5),(3,2.4)),((6,0),(6,.9)),((6,1.5),(6,2.4))): p.seg(a,b,K,4)
p.arr((.45,1.2),(-.6,1.2),R,4,ms=24).txt(-.85,1.62,'A $+7$',c=R,fs=17,ha='center').arr((4.5,3.15),(4.5,2.0),B,4,ms=24).txt(4.75,2.95,'B $-6$',c=B,fs=16,ha='left').arr((8.55,1.2),(9.6,1.2),R,4,ms=24).txt(9.85,1.62,'C $+4$',c=R,fs=17,ha='center')
p.arr((3.45,1.2),(2.55,1.2),D,3.4,ms=20).txt(3.0,-.4,'5',fs=17).arr((5.55,1.2),(6.45,1.2),D,3.4,ms=20).txt(6.0,-.4,'3',fs=17)
for x,t in((1.5,'$+2$'),(4.5,'$+2$'),(7.5,'$+1$')): p.txt(x,.5,t,c=G,fs=20)
fig(2,'rooms','Red and blue: doors to the street. Gray: inner doors. Green: each hall alone.',[p],w=9.8,h=4.2)

p=P((-1.9,4.1),(-3.5,3.6),None,axes=False,eq=True)
for x in range(-1,4): p.seg((x,-3),(x,3),L,1)
for y in range(-3,4): p.seg((-1,y),(3,y),L,1)
p.arr((0,0),(3,1),K,4,ms=22).txt(3.45,1.15,'$(3,1)$',fs=17).arr((0,0),(-1,3),B,4,ms=22).txt(-1.0,3.35,'$(-1,3)$',c=B,fs=17).arr((0,0),(1,-3),R,4,ms=22).txt(1.1,-3.32,'$(1,-3)$',c=R,fs=17).txt(1.7,2.2,'left',c=B,fs=16,bg=True).txt(2.0,-1.5,'right',c=R,fs=16,bg=True)
p.par(lambda t:1.3*cos(t),lambda t:1.3*sin(t),.42,1.72,B,2).par(lambda t:1.3*cos(t),lambda t:1.3*sin(t),.22,-1.07,R,2)
fig(3,'turn','Swap the numbers and give one of them a minus.',[p],w=5,h=5.4)

# six surfaces
A6=[]; V6=dict(box=False,view=(-40,24),scale=(1,1,1))
def base(t): return S3((-1.2,1.2),(-1.2,1.2),(-1.2,1.2),t,**V6)
a=base('ball: closed').psurf(sp,(0,pi),(0,2*pi),c='#9cc3e6',n=(20,44),al=.95)
b=base('bowl with a lid: closed').psurf(lambda p,t:(1.1*sin(p)*cos(t),1.1*sin(p)*sin(t),.35-1.1*cos(p)),(0,pi/2),(0,2*pi),c='#9cc3e6',n=(14,44),al=.95).face3(C(.36,1.1),fc=O,ec='#a85708',lw=2,al=.95,lift=2)
c=base('swimming ring: closed').psurf(lambda u,v:((.8+.36*cos(v))*cos(u),(.8+.36*cos(v))*sin(u),.36*sin(v)),(0,2*pi),(0,2*pi),c='#9cc3e6',n=(60,24),al=.95)
d=base('bowl: open').psurf(lambda p,t:(1.1*sin(p)*cos(t),1.1*sin(p)*sin(t),.35-1.1*cos(p)),(0,pi/2),(0,2*pi),c='#f0c088',n=(14,44),al=.95).cur(lambda t:(1.1*cos(t),1.1*sin(t),.35),0,2*pi,R,4,lift=2)
f_=lambda x,y:.28*sin(2*x)+.12*y; e=base('sheet: open').surf(f_,c='#f0c088',x=(-1,1),y=(-1,1),n=20,al=.95)
for c1,c2 in((lambda t:(t,-1,f_(t,-1)),0),(lambda t:(t,1,f_(t,1)),0),(lambda t:(-1,t,f_(-1,t)),0),(lambda t:(1,t,f_(1,t)),0)): e.cur(c1,-1,1,R,4,lift=2)
g=base('half ball without a floor: open').psurf(lambda p,t:(1.05*sin(p)*cos(t),1.05*sin(p)*sin(t),1.05*cos(p)-.4),(0,pi/2),(0,2*pi),c='#f0c088',n=(14,44),al=.95).cur(lambda t:(1.05*cos(t),1.05*sin(t),-.4),0,2*pi,R,4,lift=2)
fig(4,'closed','Blue: closed. Orange: open, with a red edge.',[cr(k,.72) for k in(a,b,c,d,e,g)],w=10,h=6,cols=3)

# crumbs
s=S3((-1.9,1.9),(-1.9,1.9),(-1.7,1.7),None,box=False,view=(-52,20),scale=(1,1,.95)); m_=.5
def cube(s,c,h,fc,ec):
    v=lambda i,j,k:(c[0]+i*h,c[1]+j*h,c[2]+k*h)
    for F in(((-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)),((-1,-1,-1),(1,-1,-1),(1,-1,1),(-1,-1,1)),((1,-1,-1),(1,1,-1),(1,1,1),(1,-1,1)),((-1,-1,-1),(1,-1,-1),(1,1,-1),(-1,1,-1)),((-1,1,-1),(1,1,-1),(1,1,1),(-1,1,1)),((-1,-1,-1),(-1,1,-1),(-1,1,1),(-1,-1,1))): s.face3([v(*q) for q in F],fc=fc,ec=ec,lw=1,al=.96)
for i in(-1,0,1):
    for j in(-1,0,1):
        for k in(-1,0,1):
            if abs(i)+abs(j)+abs(k)<3: cube(s,(i*.78,j*.78,k*.78),.24,'#cfe2f3' if (i+j+k)%2 else '#f7dcc0',K)
for i,j,k in((1,-1,0),(1,0,1),(0,-1,1),(1,0,-1),(0,-1,-1),(1,1,0),(-1,-1,0),(0,0,1),(1,0,0),(0,-1,0)):
    u=array((i,j,k),float); u=u/sqrt((u**2).sum()); c0=.78*array((i,j,k),float); s.arr3(tuple(c0+.3*u),tuple(c0+.74*u),R,2.6,lift=6,ms=15)
fig(5,'crumbs','Each crumb sends out: divergence times its volume.',[cr(s,.9)],w=6,h=4.9)

s=S3((-2.2,2.2),(-2.2,2.2),(0,4.3),None,box=False,view=(-40,18),scale=(1,1,.9)).psurf(lambda z,u:(2*cos(u),2*sin(u),z),(0,3),(0,2*pi),c='#9cc3e6',n=(6,48),al=.85).face3(C(3,2),fc='#f7cfa4',ec=O,lw=2.4,al=.95,lift=1).arr3((0,0,3),(0,0,4.2),R,4,lift=5,ms=20)
for u in(-1.9,.25): s.arr3((2*cos(u),2*sin(u),1.5),(2.8*cos(u),2.8*sin(u),1.5),R,4,lift=5,ms=20)
s.t3(2.3,2.3,3.2,'lid $60\\pi$',c='#a85708',fs=18,ha='left',bg=False).t3(2.3,2.3,1.3,'wall $24\\pi$',c=B,fs=18,ha='left',bg=False).t3(2.3,2.3,-.35,'bottom 0',fs=18,ha='left',bg=False)
fig(6,'cylinder','Together $84\\pi$, like the triple integral.',[cr(s,1.3,.75,0,.98)],w=6.8,h=4.6)

p=P((-2.2,2.2),(-1.75,1.75),None,axes=False,eq=True).ell(0,0,1.1,1.1,fc='#e9f1f8',ec=B,lw=3)
for t in(.5,1.6,2.75,3.9,5.3): p.arr((0,0),(1.1*cos(t),1.1*sin(t)),B,2.4).arr((1.1*cos(t),1.1*sin(t)),(1.65*cos(t),1.65*sin(t)),R,3.4)
p.pt(0,0,None,c=K,ms=8).txt(1.72*cos(.5)+.12,1.72*sin(.5)+.1,'$\\hat n$',c=R,fs=20).txt(.42,.52,'$(x,y,z)$',c=B,fs=15,bg=True)
fig(7,'skin','The normal goes on in the direction of the position.',[p],w=5.4,h=4.6)

# mesh
Rl=lambda f,t:1+.13*sin(3*f+.7)*cos(2*t)+.1*cos(3*t)*sin(f); M=lambda f,t:array((Rl(f,t)*sin(f)*cos(t),Rl(f,t)*sin(f)*sin(t),.92*Rl(f,t)*cos(f)))
s=S3((-1.3,1.3),(-1.3,1.3),(-1.2,1.2),'the surface of a scan',box=False,view=(-40,20),scale=(1,1,1)); Fs=linspace(0,pi,11); Ts=linspace(0,2*pi,19)
for i in range(10):
    for j in range(18):
        q=[M(Fs[i],Ts[j]),M(Fs[i+1],Ts[j]),M(Fs[i+1],Ts[j+1]),M(Fs[i],Ts[j+1])]
        for T_ in((q[0],q[1],q[2]),(q[0],q[2],q[3])):
            if abs(T_[0]-T_[1]).sum()>1e-6 and abs(T_[1]-T_[2]).sum()>1e-6 and abs(T_[0]-T_[2]).sum()>1e-6: s.face3([tuple(k) for k in T_],fc='#e3b7ae',ec='#8c3b30',lw=.9,al=1)
q=S3((-1.3,1.3),(-1.3,1.3),(-1.2,1.2),'one triangle, one pyramid',box=False,view=(-40,20),scale=(1,1,1)); a,b,c=1.0*array((1.05,-.55,.1)),array((.75,.55,-.25)),array((.55,-.1,.95)); o=(0,0,0)
for F in((o,a,b),(o,b,c),(o,a,c)): q.face3([tuple(k) for k in F],fc='#cfe2f3',ec=B,lw=2,al=.55)
q.face3([tuple(a),tuple(b),tuple(c)],fc='#e3b7ae',ec='#8c3b30',lw=2.6,al=.8,lift=2).pt(0,0,0,None,c=K,ms=9,lift=4).t3(-.12,-.12,-.16,'origin',fs=15,bg=False).t3(*tuple(a*1.13),'$\\vec a$',fs=19,bg=False).t3(*tuple(b*1.15),'$\\vec b$',fs=19,bg=False).t3(*tuple(c*1.12),'$\\vec c$',fs=19,bg=False)
fig(8,'mesh','Thousands of thin pyramids add up to the volume.',[cr(s,.72),cr(q,.46,.36,.1)],w=9.2,h=4.6)

s=S3((-3.4,3.4),(-3.4,3.4),(-3.2,12.5),None,box=False,view=(-40,14),scale=(1,1,.42)).psurf(lambda r,t:(r*cos(t),r*sin(t),9-r*r),(0,3),(0,2*pi),c='#9cc3e6',n=(16,48),al=.55).face3(C(0,3),fc=O,ec='#a85708',lw=2.4,al=.75,lift=-3)
for x,y in((-1.2,-.9),(1.2,-.3),(-1.4,1.0),(.9,1.6)): s.arr3((x,y,-2.9),(x,y,1.6),G,3.4,lift=4,ms=18)
for r,t in((0,0),(1.9,-2.2),(1.9,-.6),(1.9,.7)):
    n=array([2*r*cos(t),2*r*sin(t),1.0]); a=array([r*cos(t),r*sin(t),9-r*r]); s.arr3(tuple(a),tuple(a+array([.32*n[0],.32*n[1],3.0])),R,3.4,lift=5,ms=18)
s.t3(3.6,3.6,8,'out $18\\pi$',c=R,fs=18,ha='left',bg=False).t3(3.6,3.6,-1.6,'in $18\\pi$',c=G,fs=18,ha='left',bg=False)
fig(9,'dome','Nothing is made inside. So both must be equal.',[cr(s,.95,.55,0,.95)],w=6.6,h=4.8)

p=P((-3.6,5.2),(-2.7,2.7),None,axes=False,eq=True).poly([((2.05+.25*sin(3*t)+.15*cos(5*t))*cos(t),(2.0+.25*sin(3*t)+.15*cos(5*t))*sin(t)) for t in linspace(0,2*pi,160)],fc='#eef4fa',ec=B,lw=2.8).ell(0,0,.75,.75,fc='#ffffff',ec=O,lw=2.8)
for t in linspace(0,2*pi,13)[:-1]: p.arr((.2*cos(t+.13),.2*sin(t+.13)),(1.15*cos(t+.13),1.15*sin(t+.13)),R,1.8,ms=12).arr((1.5*cos(t+.13),1.5*sin(t+.13)),(2.65*cos(t+.13),2.65*sin(t+.13)),R,1.8,ms=12)
p.pt(0,0,None,c=R,ms=12).ell(4.2,.6,.65,.85,fc='#eceff1',ec=D,lw=2.8).arr((3.05,.42),(5.1,.72),R,1.8,ms=12).txt(4.2,-.75,'flux 0',fs=17,c=D).txt(-1.6,-2.5,'flux $4\\pi$',fs=17,c=B)
fig(10,'charge','The same light goes through the small and the large surface.',[p],w=8,h=4.9)
