import numpy as np
a=P((-.2,2.9),(-.4,4.9),step=1,ystep=1).area(lambda x:4,0,2,B,.18,g=lambda x:x*x).f(lambda x:x*x,B,0,2.15,lw=3).seg((-.2,4),(2.8,4),R,2.6).rect(.94,1,.12,3,'#fbe3cd',O,2).txt(.47,2.75,'$r=4-x^2$',c=O,fs=15).txt(2.5,3.65,'axis $y=4$',c=R,fs=14)
b=P((-1.6,3.4),(-.6,8.6),axes=False).sol(lambda x:4-x*x,0,2,axis=4,n=5,k=.13).disc(1,3,axis=4,d=.12,k=.13).seg((-1.5,4),(-.55,4),R,2.2).seg((2,4),(3.1,4),R,2.2).txt(2.75,4.5,'$y=4$',c=R,fs=15)
fig(1,'above','The strip hangs from the axis down to the curve. It becomes the radius.',[a,b],w=10,h=4.1)
t=np.linspace(1,np.e,80)
c=P((-2.7,1.9),(-.3,3.5),step=1,ystep=1).op(lambda ax:ax.fill_betweenx(t,-2,np.log(t),color=B,alpha=.18,lw=0)).f(lambda x:np.exp(x),B,-2.6,1.22,lw=3).seg((-2,-.3),(-2,3.4),R,2.6).rect(-2,1.94,2+log(2),.12,'#fbe3cd',O,2).txt(-.75,2.33,'$r=\\ln y+2$',c=O,fs=15,bg=True).txt(-1.92,3.25,'axis $x=-2$',c=R,fs=13.5,ha='left')
d=P((-5.4,1.4),(.3,3.6),axes=False).sol(lambda y:np.log(y)+2,1,np.e,axis=-2,horiz=False,n=4,k=.09).seg((-2,2.95),(-2,3.5),R,2.2).txt(-1.75,3.38,'$x=-2$',c=R,ha='left',fs=14)
fig(2,'left','The axis lies to the left of 0. The distance is $\\ln y-(-2)$.',[c,d],w=10.4,h=3.9)
