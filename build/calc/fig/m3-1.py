from numpy import *
f=lambda x,y:2.4-.35*x*x-.25*y*y+.25*x; a,b=-.6,-.6; fx=-.7*a+.25; fy=-.5*b; L_=lambda x,y:f(a,b)+fx*(x-a)+fy*(y-b)
s=S3((-2,2),(-2,2),(0,3.6),None,ticks=False,view=(-140,26)).surf(f,n=30,al=.8); q=[(a+i,b+j,L_(a+i,b+j)) for i,j in((-1.1,-1.1),(1.1,-1.1),(1.1,1.1),(-1.1,1.1))]
s.face3(q,fc=O,ec=O,lw=1.4,al=.35).seg3((a-1.1,b,L_(a-1.1,b)),(a+1.1,b,L_(a+1.1,b)),R,3,lift=9).seg3((a,b-1.1,L_(a,b-1.1)),(a,b+1.1,L_(a,b+1.1)),G,3,lift=9).pt(a,b,f(a,b),None,lift=10).t3(a+1.3,b,L_(a+1.3,b)+.12,'$f_x$',c=R,fs=17).t3(a,b+1.35,L_(a,b+1.35)+.15,'$f_y$',c=G,fs=17)
fig(1,'plane','The plane has the height and both slopes of the surface at the point.',[s],w=6.6,h=5)
g=lambda x,y:sin(1.6*x)*cos(1.3*y)+.2*x; u,v=.5,.5; gx=1.6*cos(.8)*cos(.65)+.2; gy=-1.3*sin(.8)*sin(.65); T=lambda x,y:g(u,v)+gx*(x-u)+gy*(y-v); PN=[]
for k,t in((1.6,'zoom 1'),(.5,'zoom 3'),(.16,'zoom 10')):
    z0=g(u,v); p=S3((u-k,u+k),(v-k,v+k),(z0-1.45*k,z0+1.45*k),t,ticks=False,box=False,view=(-62,22)).surf(g,n=26,al=.85); p.face3([(u+i*k*.9,v+j*k*.9,T(u+i*k*.9,v+j*k*.9)) for i,j in((-1,-1),(1,-1),(1,1),(-1,1))],fc=O,ec=O,lw=1.4,al=.3).pt(u,v,z0,None,c=R,lift=10); PN.append(p)
fig(2,'zoom','Close to the point, surface and plane are the same.',PN,w=12,h=4,ws=.02)
n=array([1,2,2])/3; e1=cross(n,[0,0,1]);e1=e1/linalg.norm(e1);e2=cross(n,e1); c=array([1,2,2.])
s=S3((-3.2,4),(-3.2,4.5),(-3.2,4.2),None,box='axes',ticks=False,view=(20,18)).psurf(lambda t,p:(3*sin(p)*cos(t),3*sin(p)*sin(t),3*cos(p)),(0,2*pi),(0,pi),c='#9cc3e6',n=(40,24),al=.85)
s.face3([tuple(c+1.7*(i*e1+j*e2)) for i,j in((-1,-1),(1,-1),(1,1),(-1,1))],fc=O,ec=O,lw=1.4,al=.4).arr3(tuple(c),tuple(c+n*2.4),R,3.6,t='$\\nabla F$',lift=9,dx=12,dy=8).pt(1,2,2,None,lift=10)
fig(3,'sphere','The gradient is perpendicular to the level surface.',[s],w=6.4,h=5.6)
