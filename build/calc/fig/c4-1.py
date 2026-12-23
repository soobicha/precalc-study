from math import *
p=P((0,16),(0,7),axes=False)
for y,t,c,f,o in((5,'$f$',B,'#e3edf8','milligrams'),(1.8,"$f'$",R,'#fbe6e2','milligrams\nper hour')): p.rect(6.2,y-1.05,3.6,2.1,f,c).txt(8,y,t,c=c,fs=26).arr((3.6,y),(6.1,y),K,2.2).arr((9.9,y),(12.2,y),K,2.2).txt(1.9,y,'hours',fs=15).txt(14.2,y,o,c=c,fs=15)
fig(1,'idea','The input stays the same. The unit of the output becomes a quotient.',[p],w=7.6,h=3.5)
C=lambda w:.075*w*w+5*w
q=P((0,820),(0,46000),None,xt=[(500,'500')],yt=[],xl='w',yl='C').f(C,B,0,740,lw=2.8).tan(C,500,R,half=230).pt(500,C(500),None,c=R).seg((500,C(500)),(700,C(500)),O,2.4).seg((700,C(500)),(700,C(500)+16000),O,2.4).txt(600,C(500)-2600,'1 pound more',c=O,fs=13).txt(710,C(500)+7000,'80 dollars\nmore',c=O,ha='left',fs=13).txt(60,34000,"$C'(500)=80$\ndollars per pound",c=R,ha='left',fs=15)
fig(2,'units','The slope triangle shows the unit (not to scale: 1 pound is drawn very wide).',[q],w=7,h=4)
M=lambda t:20*exp(-.18*t)
r=P((0,12.5),(0,22),None,step=2,ystep=5,xl='t',yl='M').f(M,B,0,12.2,lw=2.8).tan(M,5,R,half=3).pt(5,M(5),None,c=R).txt(5.6,12.4,"$M'(5)\\approx-1.5$:\ndecreasing at 1.5 mg per hour",c=R,ha='left',fs=14).txt(.5,3,'$M$ in mg, $t$ in hours',c=B,ha='left',fs=13)
fig(3,'sign','A negative slope is said with the word “decreasing”.',[r],w=7,h=3.9)
