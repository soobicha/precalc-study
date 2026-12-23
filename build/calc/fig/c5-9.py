from math import *
f=lambda x:x**4-4*x**3+10
p=P((-2,5),(-24,46),None,step=1,ystep=10).f(f,B,-1.75,4.35,lw=3.2).seg((-.6,10),(.6,10),O,2.4).seg((2.4,-17),(3.6,-17),G,2.4).tan(f,2,O,half=.42,lw=2.4).pt(0,10,'(0, 10) level inflection point',c=O,dx=10,dy=12).pt(2,-6,'(2, −6)\ninflection point',c=O,dx=-12,dy=-10,ha='right').pt(3,-17,'(3, −17) minimum',c=G,dx=-12,dy=-6,ha='right')
fig(1,'idea','$f(x)=x^4-4x^3+10$. Three points and the bend between them make the sketch.',[p],w=6.8,h=4.2)
c=signs(['0','2','3'],[("$f'$",'---+','0.0'),("$f''$",'+-++','00.')],None)
L_=[lambda t:(1-t)**2,lambda t:1-t*t,lambda t:(1-t)**2,lambda t:t*t]
c=signs(['0','2','3'],[("$f'$",'---+','0.0'),("$f''$",'+-++','00.')],'----')
c.ops=[o for o in c.ops][:-4]
for i,q in enumerate(L_): c.f(lambda x,i=i,q=q:.15+.72*q((x-(2.0+2.2*i+.45))/1.3),B,2.0+2.2*i+.45,2.0+2.2*i+1.75,lw=3.4)
fig(2,'chart','One chart for both derivatives. Each column gives one piece.',[c],w=8.6,h=3)
g=lambda x:log(x*x+4)
q=P((-8,8),(-.4,4.6),None,step=2,ystep=1).f(g,R,-8,-2,lw=3).f(g,G,-2,2,lw=3).f(g,R,2,8,lw=3).pt(0,log(4),'(0, 1.39) minimum',c=G,dx=10,dy=-16).pt(-2,log(8),'(−2, 2.08)',c=O,dx=-8,dy=-9,ha='right').pt(2,log(8),'(2, 2.08)',c=O,dx=8,dy=-9).txt(0.35,2.9,'cup',c=G,fs=14,ha='left').txt(5.4,4.1,'cap',c=R,fs=14).txt(-5.4,4.1,'cap',c=R,fs=14)
fig(3,'log','$f(x)=\\ln(x^2+4)$.',[q],w=6.8,h=3.6)
h=lambda x:x*x/(x*x+3)
r=P((-8,8),(-.12,1.25),None,step=2,ystep=.5).f(h,R,-8,-1,lw=3).f(h,G,-1,1,lw=3).f(h,R,1,8,lw=3).dash((-8,1),(8,1),K).pt(0,0,None,c=G).pt(-1,.25,None,c=O).pt(1,.25,'inflection point $(1,\\ 1/4)$',c=O,dx=11,dy=-3).txt(6.2,1.1,'$y=1$',fs=14)
fig(4,'quotient','$f(x)=\\frac{x^2}{x^2+3}$. The caps creep toward the asymptote.',[r],w=6.8,h=3.4)
d=lambda x:x*x-4
F=lambda x:x**3/3-4*x+1
a=P((-4,4),(-5,8),"$f'(x)=x^2-4$",step=1,ystep=2).f(d,G,-3.4,-2,lw=3).f(d,R,-2,2,lw=3).f(d,G,2,3.4,lw=3).area(d,-3.4,-2,G).area(d,-2,2,R).area(d,2,3.4,G).pt(-2,0,None).pt(2,0,None).txt(-3.35,2.2,'+',c=G,fs=22,ha='right').txt(3.4,2.2,'+',c=G,fs=22,ha='left').txt(.75,-1.6,'−',c=R,fs=22)
b=P((-4,4),(-6,8),'$f$ with $f(0)=1$',step=1,ystep=2).f(F,G,-3.75,-2,lw=3).f(F,R,-2,2,lw=3).f(F,G,2,3.9,lw=3).pt(-2,F(-2),'maximum',c=K,dx=0,dy=12,ha='center').pt(2,F(2),'minimum',c=K,dx=0,dy=-13,ha='center').pt(0,1,'(0, 1)',c=O,dx=9,dy=7)
fig(5,'fromprime',"Where $f'$ lies above its axis (left), $f$ goes up (right).",[a,b],w=10.2,h=3.9)
