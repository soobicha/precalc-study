from numpy import *
n=array((1,0,.55)); n=n/linalg.norm(n); e1=array((0,1,0)); e2=cross(n,e1); F=array((1.5,0,0)); c=array((0,0,0.)); k=.75; V_=[c+k*(i*e1+j*e2) for i,j in((-1,-1),(1,-1),(1,1),(-1,1))]
s=S3((-1.8,2.3),(-1.5,1.5),(-1.4,1.4),None,box=False,view=(18,16),scale=(1.3,.95,.88))
for y in(-.45,.45):
    for z in(-.35,.35): s.arr3((-1.7,y,z),(2.2,y,z),'#8fa3b3',1.8,lift=-2)
W=[v+F for v in V_]
s.face3([tuple(v) for v in V_],fc=O,ec='#a85708',lw=2,al=.75,lift=1).face3([tuple(v) for v in W],fc='#cfe2f3',ec=B,lw=1.4,al=.5)
for i in range(4): s.seg3(tuple(V_[i]),tuple(W[i]),B,1.4,lift=1)
s.arr3((0,0,0),tuple(F),B,3.6,lift=9).arr3((0,0,0),tuple(n*1.25),R,3.6,lift=9).t3(1.62,0,-.16,'$\\vec F$',c=B,fs=20).t3(*(n*1.42),'$\\hat n$',c=R,fs=20).t3(-.45,0,-.95,'net',c=K,fs=15)
fig(1,'net','What passes in one second is a slanted box: base times $\\vec F\\cdot\\hat n$.',[s],w=7,h=4.6)
