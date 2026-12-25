from math import *
q=P((0,12),(0,4.6),axes=False)
W=[(1.75,'the number $P$\ngrows at a rate',B,'#cfe2f5',r'$\frac{dP}{dt}$',26),(5.0,'that is',K,'#eceff2','$=$',24),(7.35,'proportional\nto',O,'#fbe3cd',r'$k\,\cdot$',24),(10.2,'the number $P$',G,'#dcefdc','$P$',24)]
for x,t,c,l,s,fs in W:
    w=2.9 if x in(1.75,10.2) else (1.7 if x==5.0 else 2.1); q.rect(x-w/2,3.05,w,1.25,l,c,1.6).txt(x,3.68,t,c=c,fs=14).arr((x,2.95),(x,1.75),c,2.2).txt(x,.9,s,c=c,fs=fs)
fig(1,'map','Piece by piece from the sentence to the equation.',[q],w=7.8,h=3.1)
a=P((-5,5),(-1,1.6),'$x^2=9$: two numbers',axes=False).seg((-4.6,0),(4.6,0),K,2)
for i in range(-4,5): a.seg((i,-.07),(i,.07),K,1.6).txt(i,-.33,('−'+str(-i)) if i<0 else str(i),fs=14)
a.pt(-3,0,None,c=R,ms=12).pt(3,0,None,c=R,ms=12)
b=P((-3,3),(-4,4),r"$\frac{dy}{dx}=\frac{y}{2}$: a family of curves",step=1,ystep=2)
for C_,c in((.5,G),(1,B),(2,O),(-.5,G),(-1,B),(-2,O)): b.f(lambda x,C_=C_:C_*exp(x/2),c,-3,min(2.85,2*log(4/abs(C_))),lw=2.6)
fig(2,'family','The solution of a differential equation is a function, and usually there are infinitely many.',[a,b],w=9,h=3.4,wr=[1,1.1])
c=P((0,5),(0,5),r'proportional: $\frac{dP}{dt}=k\,P$',xt=[(2,'2'),(4,'4')],yt=[],xl='P',yl='rate').f(lambda x:x,B,0,4.7,lw=3).dash((2,0),(2,2),O).dash((0,2),(2,2),O).dash((4,0),(4,4),R).dash((0,4),(4,4),R).pt(2,2,None,c=O).pt(4,4,None,c=R).txt(.15,3.0,'twice the amount:\ntwice the rate',fs=13,ha='left')
d=P((0,5),(0,5),r'inversely proportional: $\frac{dP}{dt}=\frac{k}{P}$',xt=[(2,'2'),(4,'4')],yt=[],xl='P',yl='rate').f(lambda x:4/x,B,.84,4.8,lw=3).dash((2,0),(2,2),O).dash((0,2),(2,2),O).dash((4,0),(4,1),R).dash((0,1),(4,1),R).pt(2,2,None,c=O).pt(4,1,None,c=R).txt(4.9,3.9,'twice the amount:\nhalf the rate',fs=13,ha='right')
fig(3,'prop','On the horizontal axis stands the amount $P$, on the vertical axis its rate of change.',[c,d],w=8.8,h=3.6)
q=P((0,12),(0,5),axes=False).rect(4.3,.8,3.4,3.2,'#cfe2f5',B,2.4).txt(6,2.75,'$N$',c=B,fs=30).txt(6,1.6,'cells',c=B,fs=16).arr((.6,2.4),(4.1,2.4),G,4).arr((7.9,2.4),(11.4,2.4),R,4).txt(2.2,3.05,'$0.03\\,N$ per hour',c=G,fs=15).txt(9.7,3.05,'500 per hour',c=R,fs=15).txt(2.2,1.65,'depends on $N$',c=G,fs=13).txt(9.7,1.65,'always the same',c=R,fs=13)
fig(4,'flow','What comes in, minus what goes out.',[q],w=7.4,h=2.9)
_a=P((-2.7,2.9),(-2.6,6.6),r'$\frac{dy}{dx}=2x$: moved',step=1,ystep=2)
for _c,_k in ((-2,V),(0,B),(2,G)): _a.f(lambda x,_c=_c:x*x+_c,_k,-sqrt(6.2-_c) if 6.2-_c<6.3 else -2.5,sqrt(6.2-_c) if 6.2-_c<6.3 else 2.5,lw=2.8)
_b=P((-2.7,2.9),(-2.6,6.6),r'$\frac{dy}{dx}=\frac{y}{2}$: stretched',step=1,ystep=2)
for _c,_k in ((.6,V),(1.2,B),(1.9,G)): _b.f(lambda x,_c=_c:_c*exp(x/2),_k,-2.6,min(2.6,2*log(6.2/_c)),lw=2.8)
fig(0,'plusc','Only $x$ on the right: the family is moved. Only $y$ on the right: it is stretched.',[_a,_b],w=8.6,h=3.6)
def _r(t,f,c,xt=(),z=None):
    p=P((0,5),(-2.2,3),t,xt=list(xt),yt=[],xl='A',yl='rate').f(f,c,0,4.6,lw=3)
    for u in (z or []): p.pt(u,0,None,c=R,ms=8)
    return p
fig(0,'rates','The rate for each amount. Red: nothing changes there.',[_r('fixed amount',lambda x:-1.2,B),_r('percentage',lambda x:.55*x,G,z=[0]),_r('difference',lambda x:-.9*(x-2.4),O,xt=[(2.4,'$M$')],z=[2.4]),_r('product',lambda x:.5*x*(4.2-x),V,xt=[(4.2,'$N$')],z=[0,4.2])],w=8.4,h=5.4,cols=2)
_L=lambda w:(w-3)**2
_d=P((0,8.4),(-1.2,19),None,step=1,ystep=4,xl='w',yl='L').f(_L,B,0,7.25,lw=3)
_W=[7,6.2,5.56,5.048]
for _i,_w in enumerate(_W): _d.pt(_w,_L(_w),None,c=R,ms=8)
for _i in range(3): _d.arr((_W[_i],_L(_W[_i])),(_W[_i+1],_L(_W[_i+1])),O,2)
_d.pt(3,0,None,c=G,ms=9).txt(3,2,'the goal',c=G,fs=14).txt(7.35,14.2,'start: 7',c=R,fs=14)
fig(0,'descent','Each step goes against the slope and is shorter than the last one.',[_d],w=6.6,h=3.8)
