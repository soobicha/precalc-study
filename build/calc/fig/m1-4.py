from numpy import *
sp=P((-6,7.4),(-6,3),'curve: only the outputs',eq=True,step=2).par(lambda t:t*cos(t),lambda t:t*sin(t),0,6.28,R,2.8)
for t,dx,dy in((0,-16,-10),(2,-8,8),(4,-8,-8),(6,8,-10)): sp.pt(t*cos(t),t*sin(t),'$t=%d$'%t,c=R,dx=dx,dy=dy)
fig(1,'two','Two pictures for functions whose output is a pair of numbers.',[sp,vfield(P((-3,3),(-3,3),'field: an arrow at each input',eq=True,step=1),lambda x,y:(-y,x),n=7)],w=10.6,h=4.4)
def ci(k,t):
    p=P((-1.6,1.6),(-1.45,1.45),t,eq=True,xt=[],yt=[]).par(cos,sin,0,2*pi,B,2.6)
    for i in range(4): p.pt(cos(k*i),sin(k*i),'$t=%d$'%i,c=R,dx=14*cos(k*i)*1.2,dy=15*sin(k*i) if i else 13,ha='center' if abs(cos(k*i))<.5 else None)
    return p
fig(2,'speed','The same circle, walked at two speeds.',[ci(1,'$(\\cos t,\\sin t)$'),ci(2,'$(\\cos 2t,\\sin 2t)$')],w=9.6,h=4.3)
cone=S3((-2.2,2.2),(-2.2,2.2),(0,2.2),None,view=(-55,20)).psurf(lambda u,v:(u*cos(v),u*sin(v),u),(0,2),(0,2*pi),c='#8fbbe0',n=(16,48),al=.6)
for u in(1,2): cone.cur(lambda t,u=u:(u*cos(t),u*sin(t),u),0,2*pi,R,3,lift=.1)
cone.cur(lambda t:(t,0,t),0,2,G,4,lift=9).t3(2,0,2,'$v=0$',G,15,dx=26,dy=4).t3(-2,0,2,'$u=2$',R,15,dx=-22,dy=10).t3(-1,0,1,'$u=1$',R,15,dx=-26)
fig(3,'cone','Freeze $u$: circles. Freeze $v$: straight lines. Together they show a cone.',[cone],w=6.4,h=4.6)
def F3(t,F,k,pts):
    s=S3((-2,2),(-2,2),(-2,2),t,box='axes',scale=(1,1,1),ticks=False)
    for q in pts:
        v=array(F(*q),float)*k; m=linalg.norm(v)
        if m>.01: s.arr3(q,tuple(array(q)+v),B if v[0]>=0 else R,1.7,ms=9,lift=.02)
    return s
g=(-1.4,0,1.4); P3_=[(a,b,c) for a in g for b in g for c in g]
fig(4,'field3','Two vector fields in space. Red arrows point toward negative $x$.',[F3('$(y,0,0)$',lambda x,y,z:(y,0,0),.6,P3_),F3('$(x,y,z)$',lambda x,y,z:(x,y,z),.42,P3_)],w=10.6,h=4.8)
