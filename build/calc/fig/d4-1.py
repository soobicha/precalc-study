f=lambda x:3*x*x-2*x; c=(2+112**.5)/6
p=P((0,3.5),(0,24),step=1,ystep=3).area(f,1,c,B,.14).area(lambda x:9,1,c,O,.3,g=f).area(lambda x:9,c,3,B,.14).area(f,c,3,O,.3,g=lambda x:9).f(f,B,.7,3.15,lw=3).seg((1,9),(3,9),R,2.8).dash((c,0),(c,9)).pt(c,9,None,c=R).txt(3.05,9,'average 9',c=R,ha='left',fs=14).txt(c,-2.6,'$c\\approx2.10$',c=R,fs=13.5).txt(1.25,17,'$y=3x^2-2x$',c=B,fs=15).txt(1.4,6.6,'missing',c=O,fs=13).txt(2.72,11.3,'extra',c=O,fs=13)
fig(1,'mvt','The two orange pieces are equal. So the rectangle with height 9 has the same area as the curve.',[p],w=6.8,h=4.4)
a=P((0,9),(0,10.8),title='two parts',step=2,ystep=2,xl='t').rect(0,0,2,5,'#cfe6cf',G,1.8).rect(2,0,6,9,'#cfe2f5',B,1.8).txt(1,2.5,'10',c=G,fs=18).txt(5,4.5,'54',c=B,fs=18).seg((0,8),(8,8),R,2.8).txt(8.1,8,'8',c=R,ha='left',fs=16)
import numpy as np
C=lambda t:8*np.exp(-t/4)
import numpy as np
b=P((0,13),(0,8.9),title='a drug level',step=2,ystep=2,xl='t',yl='C').area(C,0,12,B,.2).f(C,B,0,12.4,lw=3).seg((0,2.53),(12,2.53),R,2.8).seg((0,8),(12,C(12)),D,1.6,(0,(5,4))).txt(9.7,3.2,'average 2.53',c=R,fs=14).txt(8.7,5.7,'straight line,\nmiddle 4.2',c=D,fs=13)
fig(2,'parts','Left: $\\frac{10+54}{8}=8$. Right: the curve hangs below the dashed line, so its average is lower than the middle of start and end.',[a,b],w=10,h=3.7)
