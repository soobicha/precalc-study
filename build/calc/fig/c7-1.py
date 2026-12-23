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
