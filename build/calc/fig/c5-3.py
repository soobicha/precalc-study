from math import *
f=lambda x:x**3-6*x**2+9*x+1; d=lambda x:3*(x-1)*(x-3)
p=P((-.4,4.6),(-1,6.4),'$f$: up, down, up',step=1,ystep=2).f(f,G,-.1,1,lw=3.4).f(f,R,1,3,lw=3.4).f(f,G,3,4.15,lw=3.4).pt(1,5,None).pt(3,1,None).txt(.62,1.6,'up',c=G,fs=15).txt(2.35,3.9,'down',c=R,fs=15).txt(3.55,4.6,'up',c=G,fs=15)
q=P((-.4,4.6),(-4,10),"$f'$: positive, negative, positive",step=1,ystep=2,yl="y").f(d,G,-.08,1,lw=3.4).f(d,R,1,3,lw=3.4).f(d,G,3,4.08,lw=3.4).area(d,-.08,1,G).area(d,1,3,R).area(d,3,4.08,G).pt(1,0,None).pt(3,0,None).txt(.95,5,'+',c=G,fs=24).txt(2,-1.5,'−',c=R,fs=22).txt(3.35,5,'+',c=G,fs=24)
fig(1,'idea',"The same $x$ in both pictures. Where $f'$ is above the axis, $f$ goes up.",[p,q],w=10.2,h=3.7)
fig(2,'chart',"$f'(x)=3(x-1)(x-3)$. Multiply the signs in each column.",[signs(['1','3'],[('$x-1$','-++','0.'),('$x-3$','--+','.0'),("$f'$",'+-+','00')],'/\\/')],w=7,h=3.3)
g=lambda x:x**4-4*x**3
r=P((-1.7,4.6),(-30,22),None,step=1,ystep=10).f(g,R,-1.45,3,lw=3).f(g,G,3,4.35,lw=3).seg((-.7,0),(.7,0),K,2.4).pt(0,0,None).pt(3,-27,'(3, −27)',dx=-10,dy=-2,ha='right').txt(1.15,8,'level, then\ndown again',fs=12,ha='center').txt(-.75,16,'down',c=R,fs=14).txt(1.15,-14.5,'down',c=R,fs=14).txt(4.2,-16,'up',c=G,fs=14)
fig(3,'touch','$f(x)=x^4-4x^3$. The slope is 0 at 0, but the sign does not change.',[r],w=6.4,h=4)
h=lambda x:x+4/x
s=P((-6,6),(-9,9),None,step=2,ystep=4).f(h,G,-6,-2,lw=3).f(h,R,-2,-.45,lw=3).f(h,R,.45,2,lw=3).f(h,G,2,6,lw=3).pt(-2,-4,'(−2, −4)',dx=0,dy=13,ha='center').pt(2,4,'(2, 4)',dx=0,dy=-14,ha='center').txt(-4.6,-6.4,'up',c=G,fs=14).txt(-1.6,-7.2,'down',c=R,fs=14,ha='right').txt(1.55,7.2,'down',c=R,fs=14,ha='left').txt(4.6,3.6,'up',c=G,fs=14)
fig(4,'gap','$f(x)=x+\\frac{4}{x}$. The gap at 0 separates the two falling pieces.',[s],w=6.4,h=4.2)

d=lambda x:-.16*(x+1)*(x-2)*(x-5)
s=P((-2.6,6.6),(-4.6,4.4),None,step=1,ystep=2).f(d,G,-2.12,-1,lw=3.2).f(d,R,-1,2,lw=3.2).f(d,G,2,5,lw=3.2).f(d,R,5,6.05,lw=3.2).area(d,-2.12,-1,G).area(d,-1,2,R).area(d,2,5,G).area(d,5,6.05,R)
for x0 in(-1,2,5): s.pt(x0,0,None,c=K).dash((x0,-3.6),(x0,0))
for a,b,up in((-2.4,-1.3,1),(-.1,1.1,0),(2.9,4.1,1),(5.3,6.4,0)): s.arr((a,-4.3 if up else -3.3),(b,-3.3 if up else -4.3),G if up else R,2.6,both=False)
s.txt(4.6,3.3,"graph of $f'$",c=K,fs=16)
fig(0,'dgraph',"The arrows show the direction of $f$. Only above or below the axis counts.",[s],w=7.4,h=4.4)
