from numpy import *
def box(s,a,b,c,A,B_,C,fc,ec,al,lw=1.2):
    v=lambda i,j,k:((a,A)[i],(b,B_)[j],(c,C)[k])
    for F in(((0,0,0),(1,0,0),(1,1,0),(0,1,0)),((0,0,1),(1,0,1),(1,1,1),(0,1,1)),((0,0,0),(1,0,0),(1,0,1),(0,0,1)),((0,1,0),(1,1,0),(1,1,1),(0,1,1)),((0,0,0),(0,1,0),(0,1,1),(0,0,1)),((1,0,0),(1,1,0),(1,1,1),(1,0,1))): s.face3([v(*q) for q in F],fc=fc,ec=ec,lw=lw,al=al)
    return s
s=S3((0,3),(0,4),(0,2),None,view=(-62,22),scale=(.9,1.2,.6),step=(1,1,1)); box(s,0,0,0,3,4,2,'#9cc3e6',B,.13,1.6); box(s,1.5,1.8,.9,1.9,2.3,1.3,O,'#a85708',.75); s.t3(1.7,2.05,1.6,'$dV$',c=K,fs=17)
fig(1,'box','One tiny box: $dV=dx\\,dy\\,dz$.',[s],w=6.4,h=4.6)
h=lambda x,y:2-x-y/2; s=S3((0,2.3),(0,4.4),(0,2.4),None,view=(-128,24),scale=(.9,1.1,.8),box='axes',ticks=False); A,B_,C=(2,0,0),(0,4,0),(0,0,2)
s.face3([(0,0,0),A,B_],fc='#cfd8df',ec=D,lw=1.4,al=.9).face3([A,B_,C],fc='#9cc3e6',ec=B,lw=2,al=.4); a,b=.55,1.1; e=.12
box(s,a,b,0,a+e,b+2*e,h(a+e/2,b+e),O,'#a85708',.85); s.pt(*A,'2',dx=-4,dy=-18).pt(*B_,'4',dx=4,dy=-18).pt(*C,'2',dx=-14,dy=4).t3(1.25,.75,.0,'shadow',c=K,fs=13)
fig(2,'tetra','A column from the floor to the plane. Below: the shadow.',[s],w=6.6,h=5)
