from numpy import *
def two(t,b,lab,c):
    b=array(b); return P((-3.4,3.6),(-.8,3.4),t,eq=True,axes=False).arr((0,0),(3,0),B,2.8,t='$\\vec b$',at=1,dx=10,dy=2).arr((0,0),tuple(b),R,2.8,t='$\\vec a$',at=1,dx=0,dy=12).txt(.4,-.45,lab,c=c,fs=15)
a=P((-.5,5),(-.6,3.2),'vector',step=1,ystep=1,grid=True,eq=True).seg((0,0),(4,0),D,1.6,'--').seg((4,0),(4,2),D,1.6,'--').arr((0,0),(4,2),R,2.8,t='(4, 2)',at=1,dx=-4,dy=13)
b=P((-.5,5),(-.6,3.2),'dot product',eq=True,axes=False).arr((0,0),(4,0),B,2.8).arr((0,0),(2.6,2.4),R,2.8).ell(0,0,1.1,1.1,ec=G,a=0,b=42.7,lw=2.2).txt(1.5,.55,'$\\theta$',c=G,fs=16)
c=S3((-1,2),(-1,2),(-.5,2),'cross product',box=False,scale=(1,1,.85)).face3([(0,0,0),(1.8,0,0),(2.3,1.6,0),(.5,1.6,0)],'#cfe2f5',B,1,.8).arr3((0,0,0),(1.8,0,0),R).arr3((0,0,0),(.5,1.6,0),B).arr3((0,0,0),(0,0,1.8),G,3)
d=gmap(P((-3.2,3.2),(-2.3,2.3),'matrix',eq=True,axes=False),lambda x,y:(x*1.1-.5*y,.35*x+y),(-2,2),(-2,2),4,B).arr((0,0),(1.1,.35),R,3).arr((0,0),(-.5,1),G,3)
fig(1,'tools','The four tools of this lesson.',[a,b,c,d],w=13,h=3.2,cols=4,ws=.12)
fig(2,'dot','The sign of the dot product tells how well two directions agree.',[two('positive',(2.2,2),'$\\vec a\\cdot\\vec b>0$',G),two('zero',(0,2.8),'$\\vec a\\cdot\\vec b=0$',K),two('negative',(-2,2),'$\\vec a\\cdot\\vec b<0$',O)],w=12,h=2.9,ws=.08)
fig(3,'shadow','The shadow of $\\vec a=(3,4)$ on the horizontal direction has length 3.',[P((-.6,5),(-.7,4.8),None,step=1,grid=True,eq=True).seg((0,0),(3,0),G,6).arr((0,0),(3,4),R,2.8).arr((0,0),(1,0),B,2.8).dash((3,4),(3,0)).txt(1.15,2.35,'$\\vec a$',c=R,fs=18).txt(.6,-.36,'$\\hat u$',c=B,fs=16,bg=True).txt(2.4,.35,'shadow',c=G,fs=14)],w=5.6,h=4.6)
A=array((1.8,.1,.1)); Bb=array((.5,1.7,.3)); C=cross(A,Bb)*.62; q=lambda *v:tuple(sum(v,axis=0))
fig(4,'cross','$\\vec a\\times\\vec b$ stands perpendicular on both arrows.',[S3((-.6,2.4),(-.4,2.2),(-.2,2.3),None,box=False,view=(-62,20)).face3([(0,0,0),tuple(A),q(A,Bb),tuple(Bb)],'#cfe2f5',B,1.2,.8).arr3((0,0,0),tuple(A),R,2.8,t='$\\vec a$').arr3((0,0,0),tuple(Bb),B,2.8,t='$\\vec b$').arr3((0,0,0),tuple(C),G,3,t='$\\vec a\\times\\vec b$').t3(1.25,1.0,.1,'area',c=B,fs=15,dx=8,dy=2,bg=False).t3(1.25,1.0,-.35,'The area is the length of the green arrow.',fs=12.5,dx=-10,dy=-22,bg=False)],w=6.4,h=4.4)
def g(t,m):
    f=lambda x,y:(m[0]*x+m[1]*y,m[2]*x+m[3]*y); p=gmap(P((-4,4),(-3.4,3.4),t,eq=True,xt=[],yt=[]),f,(-2,2),(-2,2),4,'#7ea6cf',cell=(0,0,1)); return p.arr((0,0),f(1,0),R,2.8).arr((0,0),f(0,1),G,2.8)
fig(5,'det','The orange piece was the unit square. The determinant is its new area, with a sign.',[g('det = 3',(2,-1,1,1)),g('det = 0',(1,2,.5,1)),g('det = −1',(0,1,1,0))],w=12,h=3.6,ws=.1)
