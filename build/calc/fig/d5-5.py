import numpy as np
a=P((-.6,6),(-.8,3.9),axes=False,eq=True).seg((0,0),(4,0),O,3).seg((4,0),(4,3),G,3).arr((0,0),(4,3),R,3.6,ms=22).txt(2,-.42,'$\\frac{dx}{dt}=4$',c=O,fs=17).txt(4.2,1.5,'$\\frac{dy}{dt}=3$',c=G,fs=17,ha='left').txt(1.35,1.95,'speed 5',c=R,fs=16)
fig(1,'parts','$\\sqrt{4^2+3^2}=5$. Not $4+3=7$.',[a],w=6,h=3.7)
b=P((-6,7.4),(-5.9,6.3),step=5,ystep=5,eq=True).par(lambda t:5*np.cos(t),lambda t:5*np.sin(t),0,2*np.pi,B,3).seg((3,4),(5.4,4),O,2.8).seg((5.4,4),(5.4,2.2),G,2.8).arr((3,4),(5.4,2.2),R,3.4,ms=20).seg((0,0),(3,4),D,1.4,(0,(5,4))).pt(3,4,'$(3,4)$',c=K,dx=-2,dy=14,ha='left').txt(4.7,4.45,'2',c=O,fs=16).txt(5.65,3.1,'$-1.5$',c=G,fs=16,ha='left')
fig(2,'circle','The velocity lies on the tangent. It is perpendicular to the radius.',[b],w=5.6,h=4.9)
c=P((-.6,10),(-2,7.2),step=2,ystep=2).par(lambda t:2*t*t,lambda t:t**3-2,1,2,B,3.2).arr((2,-1),(8,6),R,3).seg((2,-1),(8,-1),O,2,(0,(5,3))).seg((8,-1),(8,6),G,2,(0,(5,3))).pt(2,-1,'$(2,-1)$',c=K,dx=-6,dy=-17,ha='center').pt(8,6,'$(8,6)$',c=K,dx=8,dy=3).txt(5.3,-1.45,'6',c=O,fs=16).txt(8.25,2.4,'7',c=G,fs=16,ha='left').txt(4.4,3.2,'9.2',c=R,fs=17)
fig(3,'displace','Blue the path, red the displacement $(6,7)$.',[c],w=6.4,h=4.4)
