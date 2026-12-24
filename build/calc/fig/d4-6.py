f=lambda x:x**3-2*x*x; g=lambda x:3*x
p=P((-1.9,3.8),(-5,12.5),step=1,ystep=3).area(f,-1,0,G,.4,g=g).area(g,0,3,B,.2,g=f).f(f,B,-1.35,3.35,lw=2.8).f(g,O,-1.5,3.7,lw=2.8)
for x in(-1,0,3): p.pt(x,g(x),None)
p.txt(1.6,1.9,'$\\frac{45}{4}$',fs=22,c=B).arr((-1.25,3.2),(-.55,-1),G,1.6).txt(-1.25,4.2,'$\\frac{7}{12}$',c=G,fs=20).txt(3.45,6.3,'$y=3x$',c=O,fs=14,ha='left').txt(2.45,9.8,'$y=x^3-2x^2$',c=B,fs=14,ha='right')
fig(1,'pieces','Two pieces, two different curves at the top.',[p],w=6.6,h=4.4)
a=2.4745767873698292; s=lambda x:2*sin(x); l=lambda x:x/2
q=P((-3.6,3.7),(-2.5,2.6),step=1,ystep=1).area(l,-a,0,G,.3,g=s).area(s,0,a,B,.22,g=l).f(s,B,-3.4,3.4,lw=2.8).f(l,O,-3.4,3.4,lw=2.8).pt(a,l(a),'2.475',dx=15,dy=1).pt(-a,l(-a),'$-2.475$',dx=-15,dy=-1).pt(0,0,None).txt(1.35,1.2,'2.04',fs=15).txt(-1.35,-1.2,'2.04',fs=15)
fig(2,'sine','Two equal pieces. Calculate one and double it.',[q],w=6.6,h=3.9)
