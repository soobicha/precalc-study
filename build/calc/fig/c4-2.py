g=lambda f,t,c,yl,ys:P((0,4.4),yl,None,step=1,ystep=ys,xl='t',yl=t).f(f,c,0,4.2,lw=2.7)
a=g(lambda t:t**3/3-2*t*t+3*t,'x',B,(-.7,2.4),1).pt(1,4/3,'turns',c=B,dy=9).pt(3,0,None,c=B).txt(3,.5,'turns',c=B,fs=12).txt(2.6,2.1,'position',c=B,fs=14); b=g(lambda t:t*t-4*t+3,'v',R,(-1.7,4.2),1).pt(1,0,None,c=R).pt(3,0,None,c=R).txt(2.3,3.4,'velocity',c=R,fs=14).txt(2,.6,'negative:\nmoving left',c=R,fs=11.5); c=g(lambda t:2*t-4,'a',G,(-4.6,4.6),2).pt(2,0,None,c=G).txt(1.6,3,'acceleration',c=G,fs=14)
fig(1,'idea','One motion, three functions. Where the velocity is 0, the point turns around.',[a,b,c],w=10.6,h=3.6,cols=3)
f=lambda t:-.45*(t-2.4)**2+3.2
def s(t,yl,c,L):
    q=P((0,5.2),(-.4,4.4),t,xt=[],yt=[],xl='t',yl=yl).f(f,c,.15,4.9,lw=2.8)
    for x0,n,w,dx,ha in((1,'A',L[0],10,'left'),(2.4,'B',L[1],0,None),(3.8,'C',L[2],9,'left')): q.pt(x0,f(x0),n+': '+w,c=K,dx=dx,dy=(-13 if n=='A' else 9) if ha else 11,ha=ha,ms=7)
    return q
fig(2,'two','The same curve, two meanings. Read the label of the vertical axis first.',[s('this is position','x',B,('forward','at rest','backward')),s('this is velocity','v',R,('forward','forward','forward'))],w=9.6,h=3.7,cols=2)
from math import *
v=lambda t:2.6*sin(t*pi/3)
r=P((0,6.5),(-3.4,3.4),None,xt=[],yt=[],xl='t',yl='v')
for a0,b0,c,w,y in((0,1.5,G,'speeding\nup',2.0),(1.5,3,R,'slowing\ndown',2.0),(3,4.5,G,'speeding\nup',-2.45),(4.5,6,R,'slowing\ndown',-2.45)): r.f(v,c,a0,b0,lw=3.6).txt({0:.42,1.5:2.75,3:3.32,4.5:5.88}[a0],y,w,c=c,fs=12.5)
fig(3,'speed','Away from the axis: speeding up. Toward the axis: slowing down.',[r],w=7.4,h=3.8)
