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
X=lambda t:t**3-6*t*t+9*t
a=P((-.5,5.4),(-.8,3.7),'the path',axes=False).seg((-.3,0),(5.2,0),K,1.8)
for n in range(6): a.seg((n,-.09),(n,.09),K,1.6).txt(n,-.45,str(n),fs=14)
a.arr((0,.75),(4,.75),B,2.6).txt(2,1.0,'first second',c=B,fs=13).arr((4,1.65),(0,1.65),R,2.6).txt(2,1.9,'the next two seconds',c=R,fs=13).arr((0,2.55),(4,2.55),G,2.6).txt(2,2.8,'fourth second',c=G,fs=13)
b=P((0,4.6),(-.5,4.9),'the graph',step=1,ystep=1,xl='t',yl='x').f(X,B,0,1,lw=3).f(X,R,1,3,lw=3).f(X,G,3,4.05,lw=3).pt(0,0,None,c=K).pt(1,4,'turns',c=K,dx=8,dy=5,ha='left').pt(2,2,None,c=K).pt(3,0,None,c=K).txt(3,.55,'turns',fs=13).pt(4,4,None,c=K)
fig(0,'path','The same motion as a path and as a graph. Up on the graph is right on the path.',[a,b],w=9,h=3.6)
s=P((-1.5,4.9),(-.2,3.9),None,axes=False)
for y,n,c0,L in((2.6,'$v$',R,((0,1,'+'),(1,3,'−'),(3,4.5,'+'))),(1.5,'$a$',G,((0,2,'−'),(2,4.5,'+')))):
    s.txt(-.45,y+.35,n,c=c0,fs=19)
    for p,q,w in L: s.rect(p,y,q-p,.75,'#e3edf8' if w=='+' else '#fbe5e2',K).txt((p+q)/2,y+.33,w,fs=20)
for p,q,w,c0 in((0,1,'right,\nslower',B),(1,2,'left,\nfaster',R),(2,3,'left,\nslower',R),(3,4.5,'right,\nfaster',B)): s.txt((p+q)/2,.72,w,c=c0,fs=13.5)
for n in range(5): s.txt(n,3.55,str(n),fs=14)
s.txt(-.45,3.55,'$t$',fs=17).txt(-.75,.72,'motion',fs=14)
fig(0,'signs','Compare the two sign strips: same sign means faster.',[s],w=7.6,h=3.6)
e_=lambda t:5*t*exp(-t/2); w_=lambda t:5*exp(-t/2)*(1-t/2)
r=P((0,8.6),(-1.3,5.5),None,xt=[(1,'1'),(2,'2'),(4,'4')],ystep=1,xl='t',yl='s,\\ v').f(e_,B,0,8.2,lw=2.8).f(w_,R,0,8.2,lw=2.8).dash((2,0),(2,e_(2))).seg((6,-.07),(6,.07),K,1.2).txt(6,.33,'6',fs=13).pt(2,e_(2),'stops at 3.68',c=B,dx=4,dy=9,ha='left').pt(2,0,None,c=R).pt(0,5,'initial velocity 5',c=R,dx=9,dy=2,ha='left').txt(5.6,2.5,'position $s$',c=B,ha='left',fs=14.5).txt(4.4,-1.05,'velocity $v<0$: drifts back',c=R,ha='left',fs=13.5)
fig(0,'story','One story in two graphs: to the right until 2, then a slow drift back.',[r],w=7.2,h=4.2)
