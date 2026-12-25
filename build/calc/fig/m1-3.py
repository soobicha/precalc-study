from numpy import *
bowl=lambda x,y:x*x+y*y
fig(0,'floor','The input $(2,1)$ lies on the floor. The output 5 is the height.',[S3((-2.4,2.4),(-2.4,2.4),(0,8),None,view=(-35,20)).surf(bowl,al=.6,n=28).seg3((2,1,0),(2,1,5),K,1.8,'--',lift=9).pt(2,1,0,'(2, 1)',c=B,lift=9,dx=8,dy=-10).pt(2,1,5,'(2, 1, 5)',c=R,lift=9,dx=10)],w=6.4,h=4.8)
fig(0,'walk','The walk to the point (3, 2, 4): along, across, up.',[S3((0,4),(0,4),(0,5),None,box='axes',view=(-50,24)).face3([(0,0,0),(4,0,0),(4,4,0),(0,4,0)],'#f0f0f0','#bbbbbb',.8,.8,-3).seg3((0,0,0),(3,0,0),R,4).seg3((3,0,0),(3,2,0),G,4).seg3((3,2,0),(3,2,4),B,4).seg3((0,0,0),(3,2,0),D,1.2,'--').pt(3,2,0,'(3, 2, 0)',c=D,dy=-10).pt(3,2,4,'(3, 2, 4)').t3(1.5,-.3,0,'3',R,15,dy=-6).t3(3.3,1,0,'2',G,15,dx=6,dy=-4).t3(3,2,2,'4',B,15,dx=13)],w=6.2,h=4.8)
fig(0,'heights','Same floor, other heights: the formula times $\\frac{1}{2}$ and times $\\frac{1}{10}$.',[S3((-2,2),(-2,2),(0,8),t).surf(lambda x,y,k=k:k*bowl(x,y),al=.8,n=24) for t,k in(('$x^2+y^2$',1),('$\\frac{1}{2}(x^2+y^2)$',.5),('$\\frac{1}{10}(x^2+y^2)$',.1))],w=13,h=4.1,ws=.05)
sad=lambda x,y:x*x-y*y
def S(t,w,r,c): return S3((-2,2),(-2,2),(-4,4),t).surf(sad,al=.55,n=28).face3(w,D,D,1,.16,.0).cur(r,-2,2,c,3.6,lift=9)
fig(0,'slices','Two walls cut the saddle $z=x^2-y^2$.',[S('$y=0$ gives $z=x^2$',[(-2,0,-4),(2,0,-4),(2,0,4),(-2,0,4)],lambda t:(t,0,t*t),R),S('$x=0$ gives $z=-y^2$',[(0,-2,-4),(0,2,-4),(0,2,4),(0,-2,4)],lambda t:(0,t,-t*t),G)],w=11,h=4.4)
wv=lambda x,y:y*sin(x)
def W(t,w,r,a,b,c): return S3((0,6.283),(-3,3),(-3,3),t,view=(-62,28),scale=(1.5,1,.8),step=(2,2,2)).surf(wv,al=.55,n=34).face3(w,D,D,1,.16,.0).cur(r,a,b,c,3.6,lift=9)
fig(0,'wave','The surface $z=y\\,\\sin x$: waves in one direction, straight lines in the other.',[W('$y=2$ gives $z=2\\,\\sin x$',[(0,2,-3),(6.283,2,-3),(6.283,2,3),(0,2,3)],lambda t:(t,2,2*sin(t)),0,2*pi,R),W('$x=\\frac{\\pi}{2}$ gives $z=y$',[(pi/2,-3,-3),(pi/2,3,-3),(pi/2,3,3),(pi/2,-3,3)],lambda t:(pi/2,t,t),-3,3,G)],w=12,h=4.5)
a=S3((-2.2,2.2),(-2.2,2.2),(0,5),'cuts at the heights 1 to 4').surf(bowl,n=28,al=.75,mesh=0)
for k in(1,2,3,4): a.cur(lambda t,k=k:(sqrt(k)*cos(t),sqrt(k)*sin(t),k),0,2*pi,tuple(heat((k-1)/3)*.7),2.6,lift=.1)
fig(0,'contour','The cuts, laid down on the floor, are the contour map.',[a,cmap(P((-2.7,2.7),(-2.5,2.5),'seen from above',eq=True,step=1),bowl,[1,2,3,4])],w=11,h=4.6)
T=lambda x,y:9*exp(-((x+1.6)**2+y**2)/1.4)-6*exp(-((x-1.6)**2+(y-.2)**2)/1.6)
fig(0,'read','Rings with growing numbers: a peak. Rings with falling numbers: a low point. Close lines: steep.',[cmap(P((-4,4),(-2.7,2.7),None,eq=True,step=1),T,[-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8],fill=True,lw=1.6,fs=10.5).txt(-1.6,2.35,'peak',c=O,fs=15,bg=True).txt(1.7,2.45,'low point',c=B,fs=15,bg=True)],w=8,h=5.2)
fig(0,'colors','The saddle $x^2-y^2$ from above. Warm is high, cool is low. The lines for 0 cross.',[cmap(P((-3,3),(-3,3),None,eq=True,step=1),sad,[-6,-4,-2,0,2,4,6],fill=True,lw=1.6,fs=11.5)],w=5.6,h=5.4)
f1,f2,f3=(lambda x,y:4-x*x-y*y),(lambda x,y:x+2*y),(lambda x,y:y*y)
fig(0,'match','Three surfaces and their contour maps.',[S3((-2,2),(-2,2),(-4,4),'$4-x^2-y^2$').surf(f1,al=.85,n=24),S3((-2,2),(-2,2),(-6,6),'$x+2y$').surf(f2,al=.85,n=12),S3((-2,2),(-2,2),(0,4),'$y^2$').surf(f3,al=.85,n=24),
 cmap(P((-2.4,2.4),(-2.4,2.4),None,eq=True,step=1),f1,[0,1,2,3]),cmap(P((-2.4,2.4),(-2.4,2.4),None,eq=True,step=1),f2,[-4,-2,0,2,4]),cmap(P((-2.4,2.4),(-2.4,2.4),None,eq=True,step=1),f3,[1,2,3,4])],w=12.6,h=8,cols=3,ws=.14,hs=.12)
