import numpy as np
f=lambda x:1/x
a=P((0,6.8),(0,1.5),step=1,ystep=.5).area(f,1,6.3,B,.18).f(f,B,.7,6.5,lw=3).rect(2.92,0,.16,1/3,'#fbe3cd',O,2).txt(3.35,.42,'$r=\\frac{1}{x}$',c=O,fs=17,ha='left').dash((1,0),(1,1))
b=P((0,6.8),(-1.35,1.35),axes=False).sol(f,1,6.3,n=8).disc(3,1/3).seg((0,0),(.8,0),K,1.2).arr((6.4,0),(6.8,0),K,1.2).txt(3,.68,'$V=\\pi$',c=B,fs=18)
fig(1,'horn','Infinitely long, but the volume is only $\\pi\\approx3.14$.',[a,b],w=11,h=3.5)
t=np.linspace(0,1,80)
c=P((0,3.4),(-.35,1.3),step=1,ystep=.5).op(lambda ax:ax.fill_betweenx(t,0,np.exp(t),color=B,alpha=.18,lw=0)).f(lambda x:log(x),B,.72,3.3,lw=3).seg((0,1),(2.72,1),D,1.6).rect(0,.46,np.exp(.5),.08,'#fbe3cd',O,2).txt(.8,.66,'$r=e^{y}$',c=O,fs=17)
d=P((-3.4,3.4),(-.6,1.7),axes=False).sol(lambda y:np.exp(y),0,1,n=3,k=.13,horiz=False).arr((0,1.36),(0,1.68),K,1.2).txt(.25,1.6,'$y$',fs=15)
fig(3,'cup','Around the $y$-axis the radius is $x=e^{y}$.',[c,d],w=10.4,h=3.5)
tr=lambda x:x*x/2
a=P((-.2,2.7),(-.4,2.6),title='the strip',step=1,ystep=1).area(tr,0,2,B,.18).f(tr,B,0,2.2,lw=3).rect(1.42,0,.16,1.125,'#fbe3cd',O,2).txt(1.2,1.35,'$r=\\frac{x^2}{2}$',c=O,fs=16,ha='right').txt(1.5,-.27,'$dx$',c=O,fs=14)
b=P((-.4,2.9),(-2.4,2.4),title='the coin',axes=False).sol(tr,0,2,n=6).disc(1.5,1.125).seg((-.3,0),(0,0),K,1.2).arr((2.35,0),(2.85,0),K,1.2)
fig(2,'coins','The strip turns around the $x$-axis and becomes a coin with the radius $\\frac{x^2}{2}$.',[a,b],w=10,h=3.8)
v=lambda y:np.sqrt(3*y)
a=P((-.3,3.7),(-.3,3.5),step=1,ystep=1,title='flat strips').op(lambda ax:ax.fill_betweenx(np.linspace(1,3,80),0,v(np.linspace(1,3,80)),color=B,alpha=.18,lw=0)).f(lambda x:x*x/3,B,0,3.15,lw=3).seg((0,1),(3**.5,1),D,1.6).seg((0,3),(3,3),D,1.6).rect(0,1.95,6**.5,.1,'#fbe3cd',O,2).txt(1.15,2.35,'$r=\\sqrt{3y}$',c=O,fs=16)
b=P((-3.6,3.6),(.2,3.9),axes=False,title='flat coins').sol(v,1,3,n=3,k=.12,horiz=False).disc(2,6**.5,d=.12,k=.12,horiz=False).arr((0,3.4),(0,3.85),K,1.2)
fig(4,'bowl','Around the $y$-axis the coins lie on top of each other, $dy$ thick.',[a,b],w=10,h=3.7)
Q=[]
for sh,tt in(('sq','squares: 8'),('semi','half circles: $\\pi$')):
    q=P3((-.4,5.4),(-1.4,3.2),tt).base(sqrt,lambda x:0,0,4).cur(lambda x:(x,sqrt(x),0),0,4,B,2)
    for i in range(1,10): q.slx(i*.42,0,sqrt(i*.42),sh,d=.1)
    Q.append(q)
Q.append(P((-.6,5),(-2.4,2.4),title='turned around the $x$-axis: $8\\pi$',axes=False).sol(sqrt,0,4,n=6).disc(2.6,sqrt(2.6)).seg((-.5,0),(0,0),K,1.2).arr((4.4,0),(5,0),K,1.2))
fig(5,'twosolids','One region, one integral $\\int_0^4x\\,dx=8$, three numbers in front.',Q,w=12,h=3.8)
