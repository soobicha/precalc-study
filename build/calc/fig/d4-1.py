f=lambda x:3*x*x-2*x; c=(2+112**.5)/6
p=P((0,3.5),(0,24),step=1,ystep=3).area(f,1,c,B,.14).area(lambda x:9,1,c,O,.3,g=f).area(lambda x:9,c,3,B,.14).area(f,c,3,O,.3,g=lambda x:9).f(f,B,.7,3.15,lw=3).seg((1,9),(3,9),R,2.8).dash((c,0),(c,9)).pt(c,9,None,c=R).txt(3.05,9,'average 9',c=R,ha='left',fs=14).txt(c,-2.6,'$c\\approx2.10$',c=R,fs=13.5).txt(1.25,17,'$y=3x^2-2x$',c=B,fs=15).txt(1.4,6.6,'missing',c=O,fs=13).txt(2.72,11.3,'extra',c=O,fs=13)
fig(1,'mvt','The two orange pieces are equal. So the rectangle with height 9 has the same area as the curve.',[p],w=6.8,h=4.4)
a=P((0,9),(0,10.8),title='two parts',step=2,ystep=2,xl='t').rect(0,0,2,5,'#cfe6cf',G,1.8).rect(2,0,6,9,'#cfe2f5',B,1.8).txt(1,2.5,'10',c=G,fs=18).txt(5,4.5,'54',c=B,fs=18).seg((0,8),(8,8),R,2.8).txt(8.1,8,'8',c=R,ha='left',fs=16)
import numpy as np
C=lambda t:8*np.exp(-t/4)
import numpy as np
b=P((0,13),(0,8.9),title='a drug level',step=2,ystep=2,xl='t',yl='C').area(C,0,12,B,.2).f(C,B,0,12.4,lw=3).seg((0,2.53),(12,2.53),R,2.8).seg((0,8),(12,C(12)),D,1.6,(0,(5,4))).txt(9.7,3.2,'average 2.53',c=R,fs=14).txt(8.7,5.7,'straight line,\nmiddle 4.2',c=D,fs=13)
fig(5,'parts','Left: $\\frac{10+54}{8}=8$. Right: the curve hangs below the dashed line, so its average is lower than the middle of start and end.',[a,b],w=10,h=3.7)
z=P((-.2,4.5),(-1.3,1.45),xt=[(np.pi,r'$\pi$')],ystep=1).area(np.sin,0,np.pi,B,.25).f(np.sin,B,-.2,4.4,lw=3).seg((0,2/np.pi),(np.pi,2/np.pi),R,2.6)
for c0,l in((.69,'0.69'),(2.451,'2.45')): z.dash((c0,0),(c0,2/np.pi)).pt(c0,2/np.pi,None,c=R).txt(c0,-.22,l,c=R,fs=14)
z.txt(3.2,.72,r'average $\frac{2}{\pi}$',c=R,ha='left')
fig(4,'sine','The sine reaches its average height on $[0,\\pi]$ at two places.',[z],w=6.4,h=3.5)
f_=lambda x:3+2*np.sin(np.pi*x/3)*1.0
a_=P((0,6.8),(0,6.2),title='the sand',step=2,ystep=1).area(f_,0,6,O,.35).f(f_,B,0,6,lw=3)
b_=P((0,6.8),(0,6.2),title='shaken flat',step=2,ystep=1).area(lambda x:3+0*x,0,6,O,.35).f(f_,D,0,6,lw=1.6,ls='--').seg((0,3),(6,3),R,3).txt(3.2,3.45,'average 3',c=R,fs=15)
fig(2,'sand','The same area, once with a wavy top and once with a flat top.',[a_,b_],w=9.4,h=3.5)
te=P((0,26),(0,22),step=3,ystep=5,xl='t',yl='T').area(lambda t:12+7*np.sin(np.pi*(t-9)/12),9,21,O,.25).f(lambda t:12+7*np.sin(np.pi*(t-9)/12),B,0,24,lw=3).seg((0,12),(24,12),G,2.2).seg((9,16.46),(21,16.46),R,2.6).txt(1.2,13.1,'whole day: 12',c=G,ha='left',fs=14).txt(21.3,16.5,'16.5',c=R,ha='left',fs=15)
fig(6,'temp','The average depends on the interval: 12 over the whole day, 16.5 from hour 9 to 21.',[te],w=7,h=3.7)
q1=P((0,9.9),(0,3.7),'bends down',step=3,ystep=1).area(lambda x:sqrt(x),0,9,B,.15).f(lambda x:sqrt(x),B,0,9,2.6).dash((0,2),(9.4,2),G,2.2).dash((0,1.5),(9.4,1.5),D,1.6).txt(1.35,2.35,'average 2',c=G,fs=14).txt(7.4,1.17,'middle 1.5',c=D,fs=13)
q2=P((0,3.4),(0,10.6),'bends up',step=1,ystep=3).area(lambda x:x*x,0,3,B,.15).f(lambda x:x*x,B,0,3,2.6).dash((0,3),(3.2,3),G,2.2).dash((0,4.5),(3.2,4.5),D,1.6).txt(.62,2.1,'average 3',c=G,fs=14).txt(.72,5.3,'middle 4.5',c=D,fs=13)
fig(3,'bend','The average is not the middle of start and end.',[q1,q2],w=8,h=3.3)
