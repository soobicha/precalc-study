cb=lambda x:np.sign(x-2)*abs(x-2)**(1/3)
q=lambda t:P((-.4,4.4),(-.5,4.6),t,step=1,ystep=1)
fig(1,'fail','What can happen at $x=2$. Only (a) has one slope from both sides.',
 [q('(a) smooth').f(lambda x:.5*(x-1.2)**2+1,G,a=0,b=4).pt(2,1.32,c=G),q('(b) break').f(lambda x:.5*x+.6,R,a=0,b=2).f(lambda x:.5*x+1.9,R,a=2,b=4).pt(2,1.6,c=R).hole(2,2.9,c=R),q('(c) corner').f(lambda x:abs(x-2)+1,R,a=0,b=4).pt(2,1,c=R),q('(d) vertical tangent').f(lambda x:2+1.3*cb(x),R,a=0,b=4,n=2001).dash((2,.4),(2,3.7)).pt(2,2,c=R)],cols=4,w=14,h=3.5)
def zm(fn,w,c,t): return P((1-w,1+w),(1-w,1+w),t,xt=[(1-w/2,num(1-w/2)),(1,'1'),(1+w/2,num(1+w/2))],yt=[(1,'1')]).f(fn,c,n=1201,lw=2.4).pt(1,1,ms=6)
fig(2,'zoom','Under the microscope. Top: $y=x^2$ becomes a straight line with slope 2. Bottom: the corner of $y=|x-1|+1$ stays a corner.',
 [zm(lambda x:x*x,w,G,t) for w,t in((1,'zoom 1'),(.1,'zoom 10'),(.01,'zoom 100'))]+[zm(lambda x:abs(x-1)+1,w,R,t) for w,t in((1,'zoom 1'),(.1,'zoom 10'),(.01,'zoom 100'))],cols=3,w=11,h=7)
from scipy.interpolate import CubicHermiteSpline as CH
s1=CH([-7,-5,-3,-1],[1.4,3.4,4.6,.8],[.9,1.1,0,-2.9]); s2=CH([-1,1,2],[.8,2.35,2.75],[2.2,0,.75])
p=P((-7.8,9),(-.6,7),step=1,ystep=1,grid=True).f(s1,B,a=-7,b=-1).f(s2,B,a=-1,b=2).f(lambda x:4.1-1.35*abs(x-3)**(1/3),B,a=2,b=3,n=2000).f(lambda x:4.1+1.35*abs(x-3)**(1/3),B,a=3,b=6,n=2000).f(lambda x:1.5+.5*(x-6),B,a=6,b=8).pt(6,4.1+1.35*3**(1/3),c=B).hole(6,1.5,c=B).hole(-5,3.4,c=B).pt(-5,1.3,c=B)
for x,y,t in((-5,4.2,'hole'),(-3,5.15,'level top'),(-1.15,.35,'corner'),(1.0,1.75,'level for a moment'),(3.25,3.2,'vertical\ntangent'),(6.9,3.6,'jump')): p.txt(x,y,t,c=R if t not in('level top','level for a moment') else G,bg=True,fs=12,ha='left' if x==3.25 else 'right' if x==-1.15 else 'center')
fig(3,'graph','The graph of $g$. Red: not differentiable. Green: differentiable with derivative 0.',[p],w=9.4,h=4.3)
z=lambda t,x,y:P(x,y,t,step=1,ystep=2)
fig(4,'three','Two rules meet. (a) Same height, same slope. (b) Same height, different slopes. (c) Different heights, although both slopes are 6.',
 [z('(a) both',(-.5,3.7),(-1.5,11)).f(lambda x:x*x+1,B,a=0,b=2).f(lambda x:4*x-3,R,a=2,b=3.4).pt(2,5,'(2, 5)',dx=10,dy=-8),z('(b) continuous, not differentiable',(-.8,2.7),(-1.8,5)).f(lambda x:x*x-1,B,a=-.7,b=1).f(lambda x:3*x-3,R,a=1,b=2.5).pt(1,0,'(1, 0)',dx=10,dy=-10),z('(c) neither',(1.4,4.4),(0,17)).f(lambda x:x*x,B,a=1.5,b=3).f(lambda x:6*x-8,R,a=3,b=4.1).hole(3,9,c=B).pt(3,10,'(3, 10)',c=R,dx=-10,dy=6)],h=4)
