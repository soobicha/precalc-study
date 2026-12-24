from numpy import *
r=lambda u,v:(1.7*u-.35*v,.35*u+1.5*v,1.1+.55*sin(1.9*u)+.35*cos(2.1*v)*1.1); a,b,h=-.25,-.75,.25
p=P((-1.35,1.45),(-1.35,1.45),'the sheet',eq=True,xt=[],yt=[],xl='u',yl='v')
for k in arange(-1,1.01,.25): p.seg((k,-1),(k,1),'#8fb4d6',1.4).seg((-1,k),(1,k),'#8fb4d6',1.4)
p.rect(a,b,h,h,O,K,1.6).txt(-.12,-.93,'$du$',fs=16).txt(.2,-.62,'$dv$',fs=16)
s=S3((-2.1,2.1),(-1.9,1.9),(0,2.2),'the surface',box=False,view=(-56,34),scale=(1,1,.62)).psurf(r,(-1,1),(-1,1),n=32,al=.85,mesh=4); s.face3([r(a,b),r(a+h/2,b),r(a+h,b),r(a+h,b+h/2),r(a+h,b+h),r(a+h/2,b+h),r(a,b+h),r(a,b+h/2)],fc=O,ec=K,lw=1.8,lift=3); q=r(a+h/2,b+h/2); s.t3(q[0]+.1,q[1]-.1,q[2]+.55,'$dS$',c=K,fs=18)
fig(1,'map','$dS=|\\vec r_u\\times\\vec r_v|\\,du\\,dv$',[p,s],w=9,h=4.4)
s=S3((-1.3,1.3),(-1.3,1.3),(0,3.2),None,box='axes',ticks=False,view=(-32,20),scale=(.8,.8,1)); T=linspace(0,2*pi,49)
for u,v in zip(T[:-1],T[1:]): s.face3([(cos(u),sin(u),0),(cos(v),sin(v),0),(cos(v),sin(v),2-cos(v)),(cos(u),sin(u),2-cos(u))],fc='#9cc3e6',ec='#9cc3e6',al=.75)
s.face3([(cos(u),sin(u),2-cos(u)) for u in T],fc=O,ec='#a85708',lw=2,al=.85,lift=2).face3([(cos(u),sin(u),0) for u in T],fc='#cfd8df',ec=D,lw=1.4,al=.7,lift=-3).t3(0,0,2,'lid',c=K,fs=15).t3(.6,-1.15,.8,'side',c=K,fs=15).t3(.25,-1.45,-.25,'bottom',c=K,fs=15)
fig(2,'cut','Three parts: bottom, side and lid.',[s],w=5.2,h=5.2)
