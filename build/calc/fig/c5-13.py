from math import *
g=lambda x:exp(x)-4*x*x
Z=(-.4078,.7148,4.3066)
a=P((-2,5.4),(-14,14),"the graph of $f'(x)=e^x-4x^2$",step=1,ystep=5).f(g,B,-2,4.72,lw=3)
for z,t,dx in zip(Z,('−0.408','0.715','4.307'),(-6,8,8)): a.pt(z,0,t,c=R,dx=dx,dy=10,ha='right' if dx<0 else 'left')
fig(1,'idea',"The machine gives the three zeros. The signs of $f'$ tell what $f$ does.",[a.txt(-1.25,-12.6,'$f$ falls',c=R,fs=13.5).txt(.36,-12.6,'rises',c=G,fs=12).txt(1.5,-12.6,'$f$ falls',c=R,fs=13.5).txt(4.85,-12.6,'rises',c=G,fs=13.5).dash((Z[0],0),(Z[0],-14)).dash((Z[1],0),(Z[1],-14)).dash((Z[2],0),(Z[2],-14))],w=7.4,h=4.3)
fig(2,'window','The same function. The left window hides a zero.',[P((-2,3),(-17,6),'$x$ from −2 to 3',step=1,ystep=5).f(g,B,-1.98,3,lw=3).pt(Z[0],0,None,c=R).pt(Z[1],0,None,c=R),P((-2,6),(-17,30),'$x$ from −2 to 6',step=1,ystep=10).f(g,B,-1.98,4.93,lw=3).pt(Z[0],0,None,c=R).pt(Z[1],0,None,c=R).pt(Z[2],0,'4.307',c=R,dx=-8,dy=11,ha='right')],w=9.6,h=3.6)
q=lambda x:x**4-2*x**3-5*x*x+12*x-4
fig(3,'touch',"Two crossings, one touch. Only the crossings are extrema of $f$.",[P((-3.2,3.2),(-32,14),"the graph of $f'$",step=1,ystep=10,nox=True).f(q,B,-2.72,2.95,lw=3).pt(-2.4142,0,'−2.414: max',c=R,dx=10,dy=9).pt(.4142,0,'0.414: min',c=G,dx=6,dy=-18) .pt(2,0,'2: touch',c=O,dx=0,dy=17,ha='center')],w=6.8,h=4.1)
r=lambda x:x*cos(x)
c=P((0,6.4),(-4,7),"the graph of $f'(x)=x\\cos x$",step=1,ystep=2).f(r,B,0,6,lw=2).f(r,G,0,.86,lw=5).f(r,G,3.4256,6,lw=5).pt(.8603,r(.8603),'0.860',c=R,dx=0,dy=9,ha='center').pt(3.4256,r(3.4256),'3.426',c=R,dx=0,dy=-17,ha='center').txt(5.0,3.5,"$f'$ rises:\n$f$ concave up",c=G,fs=13.5,ha='right')
fig(4,'rise','For concavity of $f$ you look at the rising parts (green), not at the zeros.',[c],w=6.6,h=3.9)
s=lambda x:cos(x*x)+x/3-1
C5=(.8889,2.2298,2.79,3.3008,3.79546)
d=P((0,4.3),(-1.9,1.5),"the graph of $f''$",step=1,ystep=1).f(s,B,.5,4,lw=3,n=900)
for i,z in enumerate(C5): d.pt(z,0,str(i+1),c=R,dx=9,dy=8)
fig(5,'count','Five crossings between 0.5 and 4.',[d],w=6.8,h=3.6)
