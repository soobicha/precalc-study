from math import *
r=lambda x:2.2+1.1*x-.13*x*x
q=P((-1,7),(-.8,8),axes=False)
q.poly([(1,.4),(5,.4),(5,5.4),(1,5.4)],'#cfe2f5',B,0).seg((1,.4),(5,.4),K,2.6).seg((1,.4),(1,7),K,2.6).seg((5,.4),(5,7),K,2.6).txt(3,2.9,'the total\nin liters',c=B,fs=15)
fig(1,'idea','The number of the shaded area is the number of liters in the tank.',[P((0,7.6),(0,5.6),None,xt=[(6,'6 min')],yt=[],yl='liters per minute').area(r,0,6,B).f(r,B,0,7,lw=3).txt(3,1.6,'area',c=B,fs=17),q],w=8.6,h=3.4,wr=[1.6,1])
p=P((0,6.4),(0,10),None,step=1,ystep=2,yl='liters per minute',xl='minutes')
p.rect(0,0,5,8,'#cfe2f5',B,0)
for i in range(1,5): p.seg((i,0),(i,8),'#9dbfe0',1)
for j in range(1,8): p.seg((0,j),(5,j),'#9dbfe0',1)
p.rect(1,3,1,1,O,O).seg((0,8),(5,8),B,3.4).dash((5,0),(5,8)).txt(2.6,5.5,'$8\\cdot5=40$',fs=18,bg=True).txt(5.2,3.5,'1 liter',c=O,ha='left',fs=13.5).arr((5.15,3.5),(2.1,3.5),O,1.6)
fig(2,'constant','40 small squares, each stands for one liter.',[p],w=6,h=3.9)
def sh(t,pts,lab,extra):
    s=P((-.8,5),(-1.1,4.6),t,axes=False).poly(pts,'#cfe2f5',B,2.4).seg((-.5,0),(4.8,0),K,1.6); extra(s); return s.txt(2,-.75,lab,fs=14.5)
fig(3,'shapes','For lines these three are enough.',[sh('rectangle',[(0,0),(4,0),(4,3),(0,3)],'$w\\cdot h$',lambda s:s.txt(-.4,1.5,'$h$',fs=15).txt(2,.35,'$w$',fs=15)),sh('triangle',[(0,0),(4,0),(4,3.6)],'$\\frac{1}{2}\\,w\\cdot h$',lambda s:s.txt(4.4,1.8,'$h$',fs=15).txt(2,.35,'$w$',fs=15)),sh('trapezoid',[(0,0),(4,0),(4,2),(0,3.8)],'$w\\cdot\\frac{h_1+h_2}{2}$',lambda s:s.txt(-.45,1.8,'$h_1$',fs=15).txt(4.5,1,'$h_2$',fs=15).txt(2,.35,'$w$',fs=15))],w=9.6,h=3.1)
g=lambda x:3*x if x<4 else 12 if x<7 else 12-6*(x-7)
a=P((0,10),(0,14.5),None,step=1,ystep=4,yl='patients per hour',xl='hours').poly([(0,0),(4,0),(4,12)],'#cfe2f5',B,0).poly([(4,0),(7,0),(7,12),(4,12)],'#dcefdc',G,0).poly([(7,0),(9,0),(7,12)],'#fbe3cd',O,0).seg((0,0),(4,12),K,3).seg((4,12),(7,12),K,3).seg((7,12),(9,0),K,3).dash((4,0),(4,12)).dash((7,0),(7,12)).txt(2.75,3.3,'24',c=B,fs=18).txt(5.5,6,'36',c=G,fs=18).txt(7.6,3.3,'12',c=O,fs=18)
fig(4,'patients','Cut at the corners. Together 72 patients.',[a],w=6.6,h=3.7)
n=P((0,16),(0,7),axes=False).txt(6,3.4,'$\\int_a^b r(t)\\,dt$',fs=44).txt(1.2,5.8,'right end',c=R,fs=14).arr((2.6,5.75),(4.0,5.5),R,1.8).txt(1.2,1.1,'left end',c=R,fs=14).arr((2.5,1.1),(3.35,1.3),R,1.8).txt(8.2,6.4,'height of a strip',c=B,fs=14).arr((7.4,6.0),(6.9,4.7),B,1.8).txt(12.9,1.0,'width of a very thin strip',c=G,fs=14).arr((11.2,1.5),(9.2,2.6),G,1.8)
fig(5,'notation','A sum of many thin strips, each with the area $r(t)\\,dt$.',[n],w=8,h=3.2)
h6=lambda x:.6*x
def st(n,ti,w):
    s=P((0,11),(0,7.2),ti,step=2,ystep=2,xl='t',yl='r')
    d=10/n
    for i in range(n): s.rect(i*d,0,d,.6*(i+1)*d,'#cfe2f5',B,w)
    return s.f(h6,R,0,10,lw=3)
fig(0,'strips','With thinner strips the sum of the rectangles comes closer to the area 30.',[st(5,'5 strips: 36',1.6),st(20,'20 strips: 31.5',.8)],w=9.6,h=3.5)
a=P((0,77),(0,21),None,step=10,ystep=6,yl='gallons per minute',xl='minutes').poly([(0,0),(30,0),(30,3)],'#cfe2f5',B,0).poly([(30,0),(70,0),(70,6),(30,18)],'#fbe3cd',O,0).seg((0,0),(30,3),K,3).seg((30,18),(70,6),K,3).dash((30,0),(30,18)).dash((70,0),(70,6)).txt(21,4.6,'45',c=B,fs=18).arr((21,3.9),(23,1.4),B,1.4).txt(49,5.6,'480',c=O,fs=18).txt(31,19,'the drain is opened',c=K,fs=13.5,ha='left')
fig(0,'leak','A drip, then a jump. The two areas together are 525 gallons.',[a],w=7,h=3.7)
w=P((0,16),(0,6),axes=False).rect(.4,1.5,5,3,'#dcefdc',G,2.4).rect(10.6,1.5,5,3,'#cfe2f5',B,2.4).txt(2.9,3.75,'amount',c=G,fs=16).txt(2.9,2.4,'$V(t)=0.3\\,t^2$',c=K,fs=17).txt(13.1,3.75,'rate',c=B,fs=16).txt(13.1,2.4,'$r(t)=0.6\\,t$',c=K,fs=17).arr((5.7,3.8),(10.3,3.8),R,2.6).arr((10.3,2.2),(5.7,2.2),O,2.6).txt(8,4.55,'derivative',c=R,fs=15).txt(8,1.35,'integral (area)',c=O,fs=15)
fig(0,'twoway','The derivative leads from the amount to the rate, the integral leads back.',[w],w=8,h=3)
