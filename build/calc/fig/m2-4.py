from numpy import *
X=lambda t:.6+1.5*t; Y=lambda t:1+1.6*sin(1.1*t)+.25*t
p=P((-.4,6.4),(-.4,3.9),None,eq=True,xt=[],yt=[]).par(X,Y,0,3.4,B,2.8).arr((0,0),(X(1.1),Y(1.1)),D,2).arr((X(1.1),Y(1.1)),(X(1.1)+1.5,Y(1.1)+1.6*1.1*cos(1.21)+.25),R,3).pt(X(1.1),Y(1.1),None).txt(1.45,1.05,"$\\vec r(t)$",c=D,fs=17).txt(3.15,3.55,"$\\vec r\\,'(t)$",c=R,fs=17)
fig(1,'bird','The position is measured from the origin. The velocity is attached to the point.',[p],w=6.6,h=4.4)
q=P((-.3,6),(.2,3.9),None,eq=True,axes=False).par(X,Y,0,3.4,B,2.6); a=.5
for h,c in((1.5,G),(.8,O),(.3,R)): q.arr((X(a),Y(a)),(X(a+h),Y(a+h)),c,2.6).txt(X(a+h)+(.2 if h>1 else -.55 if h>.5 else .55),Y(a+h)+(.28 if h>1 else .2 if h>.5 else -.25),'$h=%s$'%h,c=c,fs=14)
d=(1.5,1.6*1.1*cos(.55)+.25); q.seg((X(a)-d[0]*.45,Y(a)-d[1]*.45),(X(a)+d[0]*1.05,Y(a)+d[1]*1.05),K,1.4,'--').pt(X(a),Y(a),'$\\vec r(t)$',dx=10,dy=-12)
fig(2,'secant','The smaller $h$ is, the closer the arrow is to the dashed tangent line.',[q],w=6.6,h=4.3)
h=S3((-5,5),(-5,5),(0,24),None,view=(-55,18),scale=(.8,.8,1)).cur(lambda t:(4*cos(t),4*sin(t),3*t),0,7.6,B,3)
for t in(.6,3.3,5.9): h.arr3((4*cos(t),4*sin(t),3*t),(4*cos(t)-4*sin(t)*.95,4*sin(t)+4*cos(t)*.95,3*t+3*.95),R,3,lift=.3).pt(4*cos(t),4*sin(t),3*t,None,lift=.4)
fig(3,'helix','The direction of the velocity changes, its length is always 5.',[h],w=5.8,h=5.2)
