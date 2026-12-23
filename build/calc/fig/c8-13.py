from math import *
f=lambda x:exp(-x*x)
p=P((-.4,2.7),(0,1.3),None,step=1,ystep=.5).area(f,0,2,B).f(f,B,-.35,2.6,lw=3.2).rect(0,0,2,.44104,'none',O,3).txt(2.08,.5,'average 0.441',c=O,fs=16,ha='left').txt(.62,.2,'area 0.882',c=B,fs=16).txt(1.25,.85,r'$y=e^{-x^2}$',c=B,fs=18)
fig(1,'idea','The area exists. Only a formula for the antiderivative is missing.',[p],w=6.6,h=3.4)
v=lambda t:3*cos(t*t/2); z=sqrt(pi)
p=P((0,3.4),(-3.6,3.9),None,step=1,ystep=1,xl='t',yl='v').area(v,0,z,G).area(v,z,3,R).f(v,B,0,3,lw=3.2).pt(z,0,None).txt(2.02,.5,'1.772',fs=14).txt(.75,1.3,'forward',c=G,fs=16).txt(2.42,-1.25,'back',c=R,fs=16)
fig(2,'motion','The object turns around at $t\\approx1.772$.',[p],w=6.4,h=3.7)
g=lambda x:x*x; r=.75309
p=P((-1.5,1.5),(0,1.6),None,step=1,ystep=.5).area(f,-r,r,B,g=g).f(f,B,-1.45,1.45,lw=3.2).f(g,G,-1.2,1.2,lw=3).pt(-r,g(r),None).pt(r,g(r),None).txt(-1.15,.62,'−0.753',fs=14).txt(1.13,.62,'0.753',fs=14).txt(.42,1.18,r'$e^{-x^2}$',c=B,fs=18).txt(1.32,1.3,r'$x^2$',c=G,fs=18)
fig(3,'region','The same region for the area and for all volumes.',[p],w=6.4,h=3.7)
