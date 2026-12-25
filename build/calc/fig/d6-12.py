import numpy as np
P2=lambda x:1-x*x/2
p=P((-2.2,2.4),(-1.4,1.4),step=1,ystep=1).f(np.cos,K,-2.2,2.3,3).f(P2,B,-2.15,2.15,2.4).seg((1.6,P2(1.6)),(1.6,np.cos(1.6)),R,4).pt(1.6,P2(1.6),None,B,ms=7).pt(1.6,np.cos(1.6),None,K,ms=7).txt(.75,-.75,'error 0.251',c=R,fs=14,ha='left').txt(-1.0,.85,'$\\cos x$',fs=16,ha='right').txt(-1.75,-.95,'$P_2$',c=B,fs=17,ha='left')
fig(1,'gap','At $x=1.6$: $\\cos x\\approx-0.029$, $P_2=-0.28$.',[p],w=7.4,h=4.3)
a=P((1.9,2.32),(7,9.6),title='$e^x$ grows: right end',yl='y',xt=[2,2.1,2.2],ystep=1).f(np.exp,B,1.92,2.27,3).band(2,2.2).pt(2,np.exp(2),None,B,ms=7).pt(2.2,np.exp(2.2),'$M=9.03$',R,dx=-10,dy=8,ha='right',ms=9)
b=P((.9,1.55),(0,7.6),title='$\\frac{6}{x^4}$ falls: left end',yl='y',xt=[1,1.2,1.4],ystep=2).f(lambda x:6/x**4,G,.96,1.52,3).band(1,1.4).pt(1.4,6/1.4**4,None,G,ms=7).pt(1,6,'$M=6$',R,dx=12,dy=6,ha='left',ms=9)
fig(4,'em','The highest point on the gray piece is $M$.',[a,b],w=10.4,h=4)
p=P((0,10),(0,7.4),axes=False)
for i,(a,b,c) in enumerate((('$|E^{(n+1)}|\\leq M$','start',R),('$|E^{(n)}|\\leq M(x-c)$','integrate',O),('$|E^{(n-1)}|\\leq M\\frac{(x-c)^2}{2}$','integrate',O),('$|E^{(n-2)}|\\leq M\\frac{(x-c)^3}{6}$','integrate',O),('$|E|\\leq M\\frac{(x-c)^{n+1}}{(n+1)!}$','after $n+1$ steps',G))):
    y=6.05-1.45*i; p.rect(3.1,y,6.7,1.15,'#fafafa',c,2).txt(6.45,y+.57,a,fs=19,bg=False).txt(1.5,y+.57,b,c=c,fs=14)
    if i<4: p.arr((6.45,y),(6.45,y-.3),K,1.8)
fig(3,'ladder','Every step: power up by one, divide by the new exponent.',[p],w=7.2,h=5)
import math as _m
q=P((0,9),(-6.3,.4),xl='degree',yl='bound',step=1,yt=[(-1,'0.1'),(-3,'0.001'),(-5,'0.00001')]).dash((0,-3),(9,-3),R,1.8)
for c,f,l,y0 in((B,lambda n:.7**(n+1)/_m.factorial(n+1),'$\\sin(0.7)$',-5.6),(O,lambda n:4.06*.4**(n+1)/_m.factorial(n+1),'$e^{1.4}$',-4.7),(G,lambda n:.5**(n+1)/(n+1),'$\\ln(1.5)$',-2.55)):
    v=[(n,_m.log10(f(n))) for n in range(1,9) if _m.log10(f(n))>-6.2]
    for a,b in zip(v,v[1:]): q.seg(a,b,c,1.6)
    for a in v: q.pt(*a,None,c,ms=7)
q.txt(6.75,-5.0,'$\\sin(0.7)$',c=B,fs=15,ha='left').txt(4.4,-5.5,'$e^{1.4}$',c=O,fs=16,ha='right').txt(7.1,-2.5,'$\\ln(1.5)$',c=G,fs=15)
fig(5,'compare','The first dot below the red line is the answer: 5, 4 and 7.',[q],w=7.6,h=4)
p=P((0,2.15),(0,.75),xl='distance from the center',yl='bound',step=.5,ystep=.25).f(lambda x:x**4/24,B,0,2.05,2.8).pt(.5,.5**4/24,'0.0026',O,-8,14).pt(1,1/24.,'0.042',O,-8,14).pt(2,16/24.,'0.667',O,-12,4)
fig(2,'dist','Degree 3 with $M=1$: twice the distance makes the bound 16 times as large.',[p],w=7.2,h=3.3)
E=lambda x:np.abs(np.sqrt(x)-(2+(x-4)/4-(x-4)**2/64))*1000
Bd=lambda x:3/256*(x-4)**3/6*1000
p=P((4,5.12),(0,2.3),xl='x',yl='error in thousandths',step=.5,ystep=.5).f(Bd,O,4,5.05,2.6).f(E,B,4,5.05,2.6).dash((4.5,0),(4.5,.244),D).txt(4.83,1.75,'bound',c=O,fs=15).txt(4.99,.95,'true error',c=B,fs=15)
fig(6,'rootbound','$\\sqrt x$ and its parabola around 4. The bound stays above the error, and both are tiny.',[p],w=6.6,h=3.8)
