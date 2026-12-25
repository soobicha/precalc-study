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
_a=P((0,2.4),(-1.3,1.6),None,step=1,ystep=1).area(lambda x:cos(x*x),0,sqrt(pi/2),B).area(lambda x:cos(x*x),sqrt(pi/2),2,R).f(lambda x:cos(x*x),B,0,2.1,lw=3.2).f(lambda x:cos(x*x*pi/180),D,0,2.1,lw=2.6,ls='--').txt(1.72,1.25,'degree mode',c=D,fs=14).txt(.62,.45,'radians',c=B,fs=15)
fig(0,'mode','Blue: the right curve. Dashed: what the calculator sees in degree mode.',[_a],w=6.4,h=3.5)
_s=[]
for _n in (4,10):
    _q=P((0,2.4),(0,1.2),f'{_n} strips',step=1,ystep=.5)
    for _i in range(_n): _q.rect(2*_i/_n,0,2/_n,f((_i+.5)*2/_n),'#fbe3cd',O,1.6)
    _s.append(_q.f(f,B,0,2.3,lw=3))
fig(0,'strips','Where the strip sticks out on one side, a piece is missing on the other.',_s,w=8.8,h=3.3)
_g=lambda x:exp(sin(x)); _m=1.97631
_p=P((0,3.6),(0,3.1),None,step=1,ystep=1).area(_g,0,pi,B).f(_g,B,0,pi,lw=3.2).rect(0,0,pi,_m,'none',O,3).pt(.7494,_m,None).pt(2.3921,_m,None).txt(1.57,2.28,'average 1.976',c=O,fs=15).txt(.75,1.66,'0.749',fs=13).txt(2.39,1.66,'2.392',fs=13).txt(1.57,.7,r'$y=e^{\sin x}$',c=B,fs=17)
fig(0,'avg','The curve has its average height at two places.',[_p],w=6.4,h=3.6)
_E=lambda t:8+4*sin(t*t/10); _A=lambda t:3*sqrt(t+1)
def _W(t,n=60): return 20+sum((_E((i+.5)*t/n)-_A((i+.5)*t/n))*t/n for i in range(n))
_a=P((0,8.9),(0,13.8),'rates',step=2,ystep=4,xl='t').f(_E,B,0,8,lw=3).f(_A,R,0,8,lw=3).seg((5.662,0),(5.662,7.74),D,1.8,(0,(4,3))).pt(5.662,7.74,None).txt(1.7,11.9,'in: $E$',c=B,fs=15).txt(2.6,3.9,'out: $A$',c=R,fs=15).txt(6.9,7.0,'5.662',fs=13)
_b=P((0,8.9),(0,52),'amount in the tank',step=2,ystep=20,xl='t',yl='W').f(_W,G,0,8,lw=3.2).seg((5.662,0),(5.662,44.2),D,1.8,(0,(4,3))).pt(5.662,44.2,None).pt(0,20,None).pt(8,37.46,None).txt(5.4,48.6,'44.2',fs=14).txt(.75,17,'20',fs=14).txt(8.1,33.2,'37.5',fs=14)
fig(0,'tank','The tank is fullest where the two rates cross.',[_a,_b],w=9,h=3.6)
_b=P((-1.3,1.6),(-3.4,1.6),None,step=1,ystep=1).sol(lambda x:f(x)+1,-r,r,axis=-1,k=.045,n=5).f(g,G,-r,r,lw=1.8,ls='--').f(lambda x:-2-x*x,G,-r,r,lw=1.8,ls='--').seg((-1.2,-1),(1.4,-1),R,2.2,(0,(6,4))).disc(.35,f(.35)+1,axis=-1,d=.06,k=.045,inner=g(.35)+1).txt(1.18,-.75,'axis $y=-1$',c=R,fs=14)
fig(0,'solid','Outer curve: the bell curve. Hole: the parabola (dashed).',[_b],w=5.6,h=4)
