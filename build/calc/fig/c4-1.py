from math import *
p=P((0,16),(0,7),axes=False)
for y,t,c,f,o in((5,'$f$',B,'#e3edf8','milligrams'),(1.8,"$f'$",R,'#fbe6e2','milligrams\nper hour')): p.rect(6.2,y-1.05,3.6,2.1,f,c).txt(8,y,t,c=c,fs=26).arr((3.6,y),(6.1,y),K,2.2).arr((9.9,y),(12.2,y),K,2.2).txt(1.9,y,'hours',fs=15).txt(14.2,y,o,c=c,fs=15)
fig(1,'idea','The input stays the same. The unit of the output becomes a quotient.',[p],w=7.6,h=3.5)
C=lambda w:.0625*w*w+10*w
q=P((0,680),(0,34000),None,xt=[(400,'400')],yt=[],xl='w',yl='C').f(C,B,0,630,lw=2.8).tan(C,400,R,half=190).pt(400,C(400),None,c=R).seg((400,C(400)),(560,C(400)),O,2.4).seg((560,C(400)),(560,C(400)+9600),O,2.4).txt(480,C(400)-1900,'1 kilogram more',c=O,fs=13).txt(570,C(400)+3600,'60 dollars\nmore',c=O,ha='left',fs=13).txt(50,25000,"$C'(400)=60$\ndollars per kilogram",c=R,ha='left',fs=15)
fig(0,'units','The slope triangle shows the unit (not to scale: 1 kilogram is drawn very wide).',[q],w=7,h=4)
M=lambda t:40*exp(-.15*t)
r=P((0,14.5),(0,44),None,step=2,ystep=10,xl='t',yl='M').f(M,B,0,14,lw=2.8).tan(M,5,R,half=3.2).pt(5,M(5),None,c=R).txt(5.8,24,"$M'(5)\\approx-2.8$:\ndecreasing at 2.8 mg per hour",c=R,ha='left',fs=14).txt(.5,5,'$M$ in mg, $t$ in hours',c=B,ha='left',fs=13)
fig(0,'sign','A negative slope is said with the word “decreasing”.',[r],w=7,h=3.9)
a=P((0,6.8),(0,10.6),'constant rate',step=1,ystep=2,xl='t',yl='V').f(lambda t:1.5*t,B,0,6.5,lw=2.8).seg((2,3),(4,3),O,2.4).seg((4,3),(4,6),O,2.4).txt(3,2.2,'2 s',c=O,fs=13).txt(4.15,4.4,'3 liters',c=O,ha='left',fs=13).txt(.3,9.3,'1.5 liters per second',c=B,ha='left',fs=13)
b=P((0,7.6),(0,10.6),'changing rate',step=1,ystep=2,xl='t',yl='V').f(lambda t:.2*t*t,B,0,7.1,lw=2.8).tan(lambda t:.2*t*t,5,R,half=1.9).pt(5,5,None,c=R).txt(4.7,2.2,'at $t=5$: slope 2',c=R,ha='left',fs=13).txt(.3,9.3,'$V=0.2t^2$',c=B,ha='left',fs=14)
fig(0,'tanks','Left: the same rate at every moment. Right: the rate depends on the moment.',[a,b],w=8.8,h=3.5)
D=lambda t:20*t*t+20*t
q=P((0,3.35),(0,262),None,step=1,ystep=40,xl='t',yl='D').f(D,B,0,3.05,lw=2.8).seg((0,0),(2,120),O,2.6).tan(D,2,R,half=.85).seg((2,0),(2,120),G,2.6).pt(2,120,None,c=K).txt(2.06,48,'height 120 km',c=G,ha='left',fs=13.5).txt(.12,96,'secant: 60 km per hour,\naverage of the first 2 hours',c=O,ha='left',fs=12.5).txt(.75,205,'tangent: 100 km per hour,\nat $t=2$',c=R,ha='left',fs=12.5)
fig(0,'read','One moment, three numbers: a height, an average rate, an instantaneous rate.',[q],w=7,h=4.3)
