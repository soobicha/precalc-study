from numpy import *
def box(s,a,b,c,A,B_,C,fc,ec,al,lw=1.2,lift=0):
    v=lambda i,j,k:((a,A)[i],(b,B_)[j],(c,C)[k])
    for F in(((0,0,0),(1,0,0),(1,1,0),(0,1,0)),((0,0,1),(1,0,1),(1,1,1),(0,1,1)),((0,0,0),(1,0,0),(1,0,1),(0,0,1)),((0,1,0),(1,1,0),(1,1,1),(0,1,1)),((0,0,0),(0,1,0),(0,1,1),(0,0,1)),((1,0,0),(1,1,0),(1,1,1),(1,0,1))): s.face3([v(*q) for q in F],fc=fc,ec=ec,lw=lw,al=al,lift=lift)
s=S3((-1.9,1.9),(-1.9,1.9),(-1.7,1.7),None,box=False,view=(-58,22),scale=(1,1,.9)); box(s,-1,-1,-1,1,1,1,'#9cc3e6',B,.22,2)
for q in((1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1)): u=array(q,float); s.arr3(tuple(u*.25),tuple(u*.75),O,2.2,lift=0).arr3(tuple(u*1.02),tuple(u*1.75),R,3.4,lift=1)
s.pt(0,0,0,None,c=O,lift=2,ms=11).t3(.3,-.5,-.3,'source',c=O,fs=15)
fig(1,'box','What the source sends out must leave through the sides.',[s],w=5.8,h=4.8)
g=lambda x:4-x*x; X=linspace(-2,2,41); s=S3((-2.4,2.4),(0,5.4),(0,4.4),None,box=True,ticks=False,view=(-52,24),scale=(.75,1.05,.75))
for u,v in zip(X[:-1],X[1:]): s.face3([(u,0,g(u)),(v,0,g(v)),(v,5-g(v),g(v)),(u,5-g(u),g(u))],fc='#9cc3e6',ec='#9cc3e6',al=.85)
s.face3([(x,0,g(x)) for x in X],fc='#cfe2f3',ec=B,lw=2,al=.95,lift=.3).face3([(x,5-g(x),g(x)) for x in X],fc=O,ec='#a85708',lw=2,al=.9,lift=.3)
for x in X[4:-3:6]: s.seg3((x,0,g(x)),(x,5-g(x),g(x)),B,.9,lift=.2)
s.t3(-1.1,0,4.35,'$z=4-x^2$',c=B,fs=15).t3(1.7,4.2,3.0,'$y=5-z$',c='#a85708',fs=15)
fig(2,'tunnel','A parabolic tunnel with a slanted end.',[s],w=6.4,h=4.6)
