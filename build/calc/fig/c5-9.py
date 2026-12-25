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
d=lambda x:x*x-2*x-3
F=lambda x:x**3/3-x*x-3*x+1
a=P((-3,5),(-5,8),"$f'(x)=x^2-2x-3$",step=1,ystep=2).f(d,G,-2.4,-1,lw=3).f(d,R,-1,3,lw=3).f(d,G,3,4.4,lw=3).area(d,-2.4,-1,G).area(d,-1,3,R).area(d,3,4.4,G).pt(-1,0,None).pt(3,0,None).pt(1,-4,None,c=O).txt(-2.4,2.2,'+',c=G,fs=22,ha='right').txt(4.4,2.2,'+',c=G,fs=22,ha='left').txt(1.6,-1.5,'−',c=R,fs=22)
b=P((-3,5),(-9.6,6),'$f$ with $f(0)=1$',step=1,ystep=2).f(F,G,-2.85,-1,lw=3).f(F,R,-1,3,lw=3).f(F,G,3,4.9,lw=3).pt(-1,F(-1),'maximum',c=K,dx=0,dy=12,ha='center').pt(3,F(3),'minimum',c=K,dx=0,dy=-13,ha='center').pt(0,1,'(0, 1)',c=O,dx=9,dy=7).pt(1,F(1),None,c=O)
fig(0,'fromprime',"Where $f'$ lies above its axis (left), $f$ goes up (right).",[a,b],w=10.2,h=3.9)
w_=lambda x:x**4/4-2*x*x+3; v=2/sqrt(3)
s=P((-3.4,3.4),(-2,6.4),None,step=1,ystep=1)
for a_,b_,c_ in((-3.05,-v,G),(-v,v,R),(v,3.05,G)): s.f(w_,c_,a_,b_,lw=3.2)
s.pt(-2,-1,'(−2, −1)',c=K,dx=0,dy=-15,ha='center').pt(2,-1,'(2, −1)',c=K,dx=0,dy=-15,ha='center').pt(0,3,'(0, 3)',c=K,dx=9,dy=8).pt(-v,w_(v),None,c=O).pt(v,w_(v),'(1.15, 0.78)',c=O,dx=9,dy=3)
fig(0,'wshape','$f(x)=\\frac{1}{4}x^4-2x^2+3$. The right half is the mirror image of the left half.',[s],w=6.6,h=3.9)
q_=lambda x:4*x/(x-1)**2
s=P((-8,8),(-3.4,9.8),None,step=2,ystep=2).f(q_,R,-8,-2,lw=3).f(q_,G,-2,.527,lw=3).f(q_,G,1.88,8,lw=3).dash((1,-3),(1,9.4),K).pt(-1,-1,None,c=G).txt(-.15,-2.75,'(−1, −1) minimum',c=G,fs=14,ha='right').pt(-2,-8/9,None,c=O).txt(-2.6,-1.75,'(−2, −0.89)',c=O,fs=14,ha='right').txt(1.18,-2.6,'$x=1$',fs=14,ha='left')
fig(0,'gap','$f(x)=\\frac{4x}{(x-1)^2}$. Two pieces with the asymptote between them.',[s],w=6.8,h=4)
s=P((-2.6,9),(-.6,5.8),None,step=1,ystep=1).f(lambda x:4-.9*x*x,R,-2.1,0,lw=3).f(lambda x:4-1.5*x*x,R,0,1,lw=3).f(lambda x:1+1.5*(x-2)**2,G,1,2,lw=3).f(lambda x:1+.5*(x-2)**2,G,2,4,lw=3).f(lambda x:5-2*exp(4-x),R,4,8.8,lw=3).dash((3,5),(8.8,5),K).pt(0,4,'(0, 4)',c=K,dx=8,dy=8).pt(2,1,'(2, 1)',c=K,dx=0,dy=-16,ha='center').pt(4,3,'(4, 3)',c=O,dx=10,dy=-6).pt(1,2.5,None,c=O)
fig(0,'facts','Drawn only from facts: red pieces are caps, green ones cups.',[s],w=7,h=3.7)
a=P((-22,22),(-9000,205000),'$x$ from −20 to 20',step=10,ystep=50000).f(f,B,-20,20,lw=3)
b=P((-2,5),(-24,46),'$x$ from −2 to 5',step=1,ystep=10).f(f,B,-1.75,4.35,lw=3).pt(0,10,None,c=O).pt(3,-17,None,c=G)
fig(0,'window','Two windows for the same function $x^4-4x^3+10$.',[a,b],w=10.4,h=3.7)
