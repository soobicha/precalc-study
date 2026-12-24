import numpy as np
P2=lambda x:1-x*x/2
p=P((-2.2,2.4),(-1.4,1.4),step=1,ystep=1).f(np.cos,K,-2.2,2.3,3).f(P2,B,-2.15,2.15,2.4).seg((1.6,P2(1.6)),(1.6,np.cos(1.6)),R,4).pt(1.6,P2(1.6),None,B,ms=7).pt(1.6,np.cos(1.6),None,K,ms=7).txt(.75,-.75,'error 0.251',c=R,fs=14,ha='left').txt(-1.0,.85,'$\\cos x$',fs=16,ha='right').txt(-1.75,-.95,'$P_2$',c=B,fs=17,ha='left')
fig(1,'gap','At $x=1.6$: $\\cos x\\approx-0.029$, $P_2=-0.28$.',[p],w=7.4,h=4.3)
a=P((1.9,2.32),(7,9.6),title='$e^x$ grows: right end',yl='y',xt=[2,2.1,2.2],ystep=1).f(np.exp,B,1.92,2.27,3).band(2,2.2).pt(2,np.exp(2),None,B,ms=7).pt(2.2,np.exp(2.2),'$M=9.03$',R,dx=-10,dy=8,ha='right',ms=9)
b=P((.9,1.55),(0,7.6),title='$\\frac{6}{x^4}$ falls: left end',yl='y',xt=[1,1.2,1.4],ystep=2).f(lambda x:6/x**4,G,.96,1.52,3).band(1,1.4).pt(1.4,6/1.4**4,None,G,ms=7).pt(1,6,'$M=6$',R,dx=12,dy=6,ha='left',ms=9)
fig(2,'em','The highest point on the gray piece is $M$.',[a,b],w=10.4,h=4)
