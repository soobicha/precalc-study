from numpy import *
bowl=lambda x,y:x*x+y*y
fig(1,'floor','The input $(1,2)$ lies on the floor. The output 5 is the height.',[S3((-2.2,2.2),(-2.2,2.2),(0,8),None,view=(-125,20)).surf(bowl,al=.6,n=28).seg3((1,2,0),(1,2,5),K,1.8,'--',lift=9).pt(1,2,0,'(1, 2)',c=B,lift=9,dx=-8,dy=-10).pt(1,2,5,'(1, 2, 5)',c=R,lift=9,dx=-10)],w=6.4,h=4.8)
fig(2,'walk','The walk to the point (3, 2, 4): along, across, up.',[S3((0,4),(0,4),(0,5),None,box='axes',view=(-50,24)).face3([(0,0,0),(4,0,0),(4,4,0),(0,4,0)],'#f0f0f0','#bbbbbb',.8,.8,-3).seg3((0,0,0),(3,0,0),R,4).seg3((3,0,0),(3,2,0),G,4).seg3((3,2,0),(3,2,4),B,4).seg3((0,0,0),(3,2,0),D,1.2,'--').pt(3,2,0,'(3, 2, 0)',c=D,dy=-10).pt(3,2,4,'(3, 2, 4)').t3(1.5,-.3,0,'3',R,15,dy=-6).t3(3.3,1,0,'2',G,15,dx=6,dy=-4).t3(3,2,2,'4',B,15,dx=13)],w=6.2,h=4.8)
sad=lambda x,y:x*x-y*y
def S(t,w,r,c): return S3((-2,2),(-2,2),(-4,4),t).surf(sad,al=.55,n=28).face3(w,D,D,1,.16,.0).cur(r,-2,2,c,3.6,lift=9)
fig(3,'slices','Two walls cut the saddle $z=x^2-y^2$.',[S('$y=0$ gives $z=x^2$',[(-2,0,-4),(2,0,-4),(2,0,4),(-2,0,4)],lambda t:(t,0,t*t),R),S('$x=0$ gives $z=-y^2$',[(0,-2,-4),(0,2,-4),(0,2,4),(0,-2,4)],lambda t:(0,t,-t*t),G)],w=11,h=4.4)
a=S3((-2.2,2.2),(-2.2,2.2),(0,5),'cuts at the heights 1 to 4').surf(bowl,n=28,al=.75,mesh=0)
for k in(1,2,3,4): a.cur(lambda t,k=k:(sqrt(k)*cos(t),sqrt(k)*sin(t),k),0,2*pi,tuple(heat((k-1)/3)*.7),2.6,lift=.1)
fig(4,'contour','The cuts, laid down on the floor, are the contour map.',[a,cmap(P((-2.7,2.7),(-2.5,2.5),'seen from above',eq=True,step=1),bowl,[1,2,3,4])],w=11,h=4.6)
T=lambda x,y:9*exp(-((x+1.6)**2+y**2)/1.4)-6*exp(-((x-1.6)**2+(y-.2)**2)/1.6)
fig(5,'read','Rings with growing numbers: a peak. Rings with falling numbers: a low point. Close lines: steep.',[cmap(P((-4,4),(-2.7,2.7),None,eq=True,step=1),T,[-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8],fill=True,lw=1.6,fs=10.5).txt(-1.6,2.35,'peak',c=O,fs=15,bg=True).txt(1.7,2.45,'low point',c=B,fs=15,bg=True)],w=8,h=5.2)
