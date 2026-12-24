from numpy import *
p=P((0,8.4),(0,5.2),None,axes=False)
for i,(a,b,t,c,s) in enumerate(((1.8,2.6,'$P_x$',B,'stretch'),(4.8,2.6,'$P_y$',O,'turn, shear'),(1.8,.5,'$Q_x$',O,'turn, shear'),(4.8,.5,'$Q_y$',B,'stretch'))): p.rect(a,b,2.8,1.9,fc='#eaf1f8' if c==B else '#fdf0e2',ec='white',lw=2).txt(a+1.4,b+1.15,t,c=c,fs=22).txt(a+1.4,b+.42,s,c=c,fs=13)
p.txt(3.2,4.85,'by $x$',fs=15).txt(6.2,4.85,'by $y$',fs=15).txt(.9,3.55,'$P$',fs=18).txt(.9,1.45,'$Q$',fs=18)
fig(1,'table','Divergence: $P_x+Q_y$ (blue). Curl: $Q_x-P_y$ (orange).',[p],w=6.6,h=4.3)
q=P((-4.2,7.2),(.2,4),None,axes=False)
for y,v,t in((3.4,(-1,0,1),'$P=0$'),(2.2,(.5,1.1,1.7),'$P>0$'),(1,(-1.7,-1.1,-.5),'$P<0$')):
    for x,u in zip((-2.2,1,4.2),v):
        q.pt(x,y,None,ms=5)
        if u: q.arr((x,y),(x+u,y),R if x==1 else B,3.4)
    q.txt(6.7,y,t,fs=16)
fig(2,'cases','The middle point and its two neighbors. In all rows more goes out than in.',[q],w=8.4,h=3.2)
c=P((-2.4,2.6),(-2,2),None,eq=True,axes=False).seg((-1.2,0),(1.2,0),G,5).seg((0,-1.2),(0,1.2),B,5).arr((1.2,0),(1.2,1.1),G,3).arr((-1.2,0),(-1.2,-1.1),G,3).arr((0,1.2),(-1.1,1.2),B,3).arr((0,-1.2),(1.1,-1.2),B,3).txt(1.75,.6,'$Q_x$',c=G,fs=18).txt(-.55,1.62,'$-P_y$',c=B,fs=18).pt(0,0,None)
fig(3,'cross','Each bar has its own angular speed. The curl is the sum.',[c],w=5.6,h=4.6)
s=S3((-2,2),(-2,2),(0,2.2),None,box=False,view=(-60,20))
for z in(0,1,2):
    s.face3([(-1.8,-1.8,z),(1.8,-1.8,z),(1.8,1.8,z),(-1.8,1.8,z)],fc='#eef3f8',ec='#c4d0db',lw=1,al=.5)
    for r,n in((.7,5),(1.4,8)):
        for k in range(n): a=2*pi*k/n; s.arr3((r*cos(a),r*sin(a),z),(r*cos(a)-r*sin(a)*.45,r*sin(a)+r*cos(a)*.45,z),B,2)
s.arr3((0,0,0),(0,0,2.9),R,3.6,t='$\\nabla\\times F$',lift=9,dx=26,dy=0)
fig(4,'flat','The same field on every level.',[s],w=6,h=5.4)
