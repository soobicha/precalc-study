from numpy import *
sp=lambda p,t:(sin(p)*cos(t),sin(p)*sin(t),cos(p)); V_=dict(box=False,view=(-40,16),scale=(1,1,.8)); C=lambda h:[(cos(t),sin(t),h) for t in linspace(0,2*pi,60)]
s=S3((-1.5,1.5),(-1.5,1.5),(-1,1.6),'taken apart',**V_).psurf(lambda p,t:(sin(p)*cos(t),sin(p)*sin(t),cos(p)+.15),(0,pi/2),(0,2*pi),c='#9cc3e6',n=(16,48),al=.92).face3(C(-.45),fc=O,ec='#a85708',lw=2,al=.9)
q=S3((-1.5,1.5),(-1.5,1.5),(-1,1.6),'closed',**V_).psurf(sp,(0,pi/2),(0,2*pi),c='#9cc3e6',n=(16,48),al=.92).face3(C(0),fc=O,ec='#a85708',lw=2,al=.9,lift=-3).arr3((0,0,-.05),(0,0,-.75),R,3,lift=-4)
for p,t in((0,0),(.8,-.75),(.8,.6),(.8,-2.2)): u=array(sp(p,t)); q.arr3(tuple(u),tuple(u*1.5),R,3,lift=.05)
fig(1,'halfball','Dome and disk. Together they have no edge.',[s,q],w=9,h=4.3)
