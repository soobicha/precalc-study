f=lambda x:x**3-2*x*x; g=lambda x:3*x
p=P((-1.9,3.8),(-5,12.5),step=1,ystep=3).area(f,-1,0,G,.4,g=g).area(g,0,3,B,.2,g=f).f(f,B,-1.35,3.35,lw=2.8).f(g,O,-1.5,3.7,lw=2.8)
for x in(-1,0,3): p.pt(x,g(x),None)
p.txt(1.6,1.9,'$\\frac{45}{4}$',fs=22,c=B).arr((-1.25,3.2),(-.55,-1),G,1.6).txt(-1.25,4.2,'$\\frac{7}{12}$',c=G,fs=20).txt(3.45,6.3,'$y=3x$',c=O,fs=14,ha='left').txt(2.45,9.8,'$y=x^3-2x^2$',c=B,fs=14,ha='right')
fig(1,'pieces','Two pieces, two different curves at the top.',[p],w=6.6,h=4.4)
a=2.4745767873698292; s=lambda x:2*sin(x); l=lambda x:x/2
q=P((-3.6,3.7),(-2.5,2.6),step=1,ystep=1).area(l,-a,0,G,.3,g=s).area(s,0,a,B,.22,g=l).f(s,B,-3.4,3.4,lw=2.8).f(l,O,-3.4,3.4,lw=2.8).pt(a,l(a),'2.475',dx=15,dy=1).pt(-a,l(-a),'$-2.475$',dx=-15,dy=-1).pt(0,0,None).txt(1.35,1.2,'2.04',fs=15).txt(-1.35,-1.2,'2.04',fs=15)
fig(3,'sine','Two equal pieces. Calculate one and double it.',[q],w=6.6,h=3.9)
f=lambda x:x**3+x*x-4*x
g=lambda x:2*x
p=P((-3.8,3),(-9,9.5),step=1,ystep=3).area(f,-3,0,G,.35,g=g).area(g,0,2,B,.22,g=f).f(f,B,-3.35,2.6,lw=3).f(g,O,-3.7,2.9,lw=3)
for x in(-3,0,2): p.pt(x,g(x),None)
p.txt(-1.7,1,'15.75',c=G,fs=18).arr((1.9,-4.5),(1.3,-.9),B,1.6).txt(2,-5.4,'5.33',c=B,fs=17)
fig(2,'cubic','Crossings at $-3$, 0 and 2. The curves take turns at the top.',[p],w=6.6,h=4.2)
d=lambda x:x**3+x*x-6*x
a=P((-3.8,2.9),(-6,10),title='$f-g$: 15.75 − 5.33',step=1,ystep=3).area(d,-3,0,G,.35).area(d,0,2,R,.25).f(d,B,-3.25,2.45,lw=3)
b=P((-3.8,2.9),(-6,10),title='$|f-g|$: 15.75 + 5.33',step=1,ystep=3).area(lambda x:abs(d(x)),-3,0,G,.35).area(lambda x:abs(d(x)),0,2,G,.35).f(lambda x:abs(d(x)),B,-3.25,2.45,lw=3).f(d,D,0,2,lw=1.8,ls='--')
fig(4,'fold','The absolute value folds the lower piece up.',[a,b],w=10,h=3.8)
A_=2.94594
s=lambda x:4*sin(pi*x/4)
l=lambda x:x
a=P((-.4,7),(-4.8,6.8),step=1,ystep=2).area(s,0,A_,G,.35,g=l).area(l,A_,6,B,.2,g=s).f(s,G,0,6.7,lw=3).f(l,O,-.3,6.6,lw=3).seg((6,-4),(6,6),D,1.8).pt(A_,A_,'2.946',dx=-2,dy=14,ha='center').txt(1.55,2.55,'$R$',c=G,fs=21).txt(4.8,1.2,'$S$',c=B,fs=21)
fig(5,'rs','$R$: sine on top. $S$: line on top, up to the wall $x=6$.',[a],w=6.6,h=4.2)
u=lambda x:2.0**x
v=lambda x:x*x
c0=-0.766665
p=P((-2,5),(-1,20),step=1,ystep=4).area(u,c0,2,G,.4,g=v).area(v,2,4,O,.4,g=u).f(u,B,-2,4.25,lw=3).f(v,O,-2,4.35,lw=3).pt(c0,v(c0),'$-0.767$',dx=-4,dy=16,ha='center').pt(2,4,'2',dx=10,dy=-10).pt(4,16,'4',dx=12,dy=-6).txt(3.25,16.5,'$y=x^2$',c=O,fs=15,ha='right').txt(4.05,10,'$y=2^x$',c=B,fs=15,ha='left')
fig(6,'three','Three crossings, but only two of them are whole numbers.',[p],w=6.4,h=4.4)
