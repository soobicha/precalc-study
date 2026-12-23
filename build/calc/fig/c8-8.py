from math import *
q=P((-.4,15.6),(-1.75,3.0),axes=False,eq=True); w=2.4
for i,(sh,t,n,fc,c) in enumerate((('sq','square','$1$','#cfe2f5',B),('leg','leg below',r'$\frac{1}{2}$','#dcefdc',G),('eq','equilateral',r'$\frac{\sqrt{3}}{4}$','#fbe3cd',O),('semi','half circle',r'$\frac{\pi}{8}$','#f9dcd8',R),('hyp','hypotenuse below',r'$\frac{1}{4}$','#e6d8f0',V))):
    x=i*3.2; q.poly([(x+u,z) for u,z in outline(sh,w)],fc,c,2.4).seg((x,0),(x+w,0),K,3).txt(x+w/2,-.38,t,fs=13).txt(x+w/2,-1.15,n,c=c,fs=22)
fig(1,'shapes','The same strip $s$. The area is the number below times $s^2$.',[q],w=9,h=3.3)
W=4
def pan(t): return P((-.5,4.5),(-.95,3.9),t,axes=False,eq=True)
a=pan('half circle').poly(outline('semi',W),'#f9dcd8',R,2.4).seg((0,0),(4,0),K,3).seg((2,0),(2+2*cos(1),2*sin(1)),K,2).txt(2.25,1.05,r'$\frac{s}{2}$',fs=19).txt(2,-.5,'$s$',fs=18)
b=pan('equilateral').poly(outline('eq',W),'#fbe3cd',O,2.4).seg((0,0),(4,0),K,3).seg((2,0),(2,W*sqrt(3)/2),K,1.6,(0,(5,4))).txt(1,-.5,r'$\frac{s}{2}$',fs=18).txt(.55,1.85,'$s$',fs=18).txt(2.66,1.0,r'$\frac{\sqrt{3}}{2}s$',fs=17)
c=pan('hypotenuse below').poly(outline('hyp',W),'#e6d8f0',V,2.4).seg((0,0),(4,0),K,3).seg((2,0),(2,2),K,1.6,(0,(5,4))).poly([(0,0),(2,2),(4,0),(2,-.9)],'none',None,0).txt(2.35,.85,r'$\frac{s}{2}$',fs=18).txt(2,-.5,'$s$',fs=18).seg((1.8,1.8),(2,1.6),K,1.4).seg((2,1.6),(2.2,1.8),K,1.4)
fig(2,'why','Half times base times height, and half of a circle.',[a,b,c],w=9.4,h=3.5)
r=lambda x:sqrt(max(0,9-x*x)); m=lambda x:-r(x)
a=P((-3.9,3.9),(-3.9,3.9),'base, from above',step=3,ystep=3,eq=True).op(lambda ax:ax.fill([3*cos(t/30) for t in range(189)],[3*sin(t/30) for t in range(189)],fc='#dcefdc',ec='none',zorder=0)).par(lambda t:3*cos(t),lambda t:3*sin(t),0,2*pi,G,lw=3).rect(.9,m(1),.2,2*r(1),'#cfe2f5',B,2.2).txt(1.72,1.2,'$s$',c=B,fs=20)
b=P3((-5.2,5.2),(-2.2,6.2),'the solid')
b.face([(3*cos(t/30),3*sin(t/30),0) for t in range(189)],'#dfe5ea',None).cur(lambda t:(3*cos(t),3*sin(t),0),0,2*pi,G,2.4)
for i in range(-11,12): x=i*.25; b.slx(x,m(x),r(x),'eq',d=.13,fc='#fbe3cd',ec=O,lw=1.1)
fig(3,'circle',r'$s=2\sqrt{9-x^2}$, so $s^2=4(9-x^2)$.',[a,b],w=9,h=4.2)
