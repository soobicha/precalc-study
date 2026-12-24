import numpy as np
f=lambda x:1/x
a=P((0,6.8),(0,1.5),step=1,ystep=.5).area(f,1,6.3,B,.18).f(f,B,.7,6.5,lw=3).rect(2.92,0,.16,1/3,'#fbe3cd',O,2).txt(3.35,.42,'$r=\\frac{1}{x}$',c=O,fs=17,ha='left').dash((1,0),(1,1))
b=P((0,6.8),(-1.35,1.35),axes=False).sol(f,1,6.3,n=8).disc(3,1/3).seg((0,0),(.8,0),K,1.2).arr((6.4,0),(6.8,0),K,1.2).txt(3,.68,'$V=\\pi$',c=B,fs=18)
fig(1,'horn','Infinitely long, but the volume is only $\\pi\\approx3.14$.',[a,b],w=11,h=3.5)
t=np.linspace(0,1,80)
c=P((0,3.4),(-.35,1.3),step=1,ystep=.5).op(lambda ax:ax.fill_betweenx(t,0,np.exp(t),color=B,alpha=.18,lw=0)).f(lambda x:log(x),B,.72,3.3,lw=3).seg((0,1),(2.72,1),D,1.6).rect(0,.46,np.exp(.5),.08,'#fbe3cd',O,2).txt(.8,.66,'$r=e^{y}$',c=O,fs=17)
d=P((-3.4,3.4),(-.6,1.7),axes=False).sol(lambda y:np.exp(y),0,1,n=3,k=.13,horiz=False).arr((0,1.36),(0,1.68),K,1.2).txt(.25,1.6,'$y$',fs=15)
fig(2,'cup','Around the $y$-axis the radius is $x=e^{y}$.',[c,d],w=10.4,h=3.5)
