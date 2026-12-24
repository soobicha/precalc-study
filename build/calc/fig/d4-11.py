import numpy as np
a=P((0,1.35),(0,1.25),step=.5,ystep=.5).area(sqrt,0,1,B,.18,g=lambda x:x*x).f(sqrt,B,0,1.2,lw=3).f(lambda x:x*x,O,0,1.1,lw=3).arr((.5,0),(.5,sqrt(.5)),B,2.6).arr((.62,0),(.62,.62**2),O,2.6).txt(.47,.4,'$R$',c=B,fs=18,ha='right').txt(.66,.17,'$r$',c=O,fs=18,ha='left').txt(.3,.8,'$\\sqrt{x}$',c=B,fs=17).txt(.93,.55,'$x^2$',c=O,fs=17)
b=P((-.2,1.4),(-1.2,1.2),axes=False).sol(sqrt,.0,1,hole=lambda x:x*x,k=.16).disc(.5,sqrt(.5),d=.07,k=.16,inner=.25).arr((-.2,0),(1.4,0),K,1.1)
fig(1,'region','$R=\\sqrt{x}$ goes to the far curve, $r=x^2$ to the near one.',[a,b],w=9.6,h=3.9)
t=np.linspace(0,9,100)
c=P((0,3.9),(0,10),step=1,ystep=3).op(lambda ax:ax.fill_betweenx(t,np.sqrt(t),3,color=B,alpha=.18,lw=0)).f(lambda x:x*x,B,0,3.1,lw=3).seg((3,0),(3,9.6),O,3).rect(2,3.85,1,.32,'#fbe3cd',R,2).arr((0,3.3),(2*.9,3.3),B,2.2).txt(.85,2.55,'$r=\\sqrt{y}$',c=B,fs=16).arr((0,5.1),(3,5.1),O,2.2).txt(1.1,5.75,'$R=3$',c=O,fs=16)
d=P((-3.6,3.6),(-1.4,11),axes=False).sol(lambda y:3,0,9,horiz=False,k=.3,hole=lambda y:np.sqrt(y)).arr((0,9.95),(0,10.9),K,1.2).txt(.35,10.6,'$y$',fs=15)
fig(2,'bowl','The strip starts at the curve and ends at the wall. Inside, a bowl stays empty.',[c,d],w=9.6,h=4.2)
