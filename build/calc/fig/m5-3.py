from numpy import *
X=lambda t:2*cos(t)+.25*cos(2*t); Y=lambda t:1.25*sin(t)-.42*cos(2*t)+.1; T=linspace(0,2*pi,241); ps=[(X(t),Y(t)) for t in T]; xc=.1; t1,t2=[t for t in T if abs(X(t)-xc)==sorted(abs(X(s)-xc) for s in T if (s<pi))[0]][0],[t for t in T if abs(X(t)-xc)==sorted(abs(X(s)-xc) for s in T if (s>pi))[0]][0]
p=P((-2.4,2.7),(-1.6,1.9),None,eq=True,axes=False).poly([q for q in ps if q[0]<=xc],fc='#cfe2f3',ec=None).poly([q for q in ps if q[0]>=xc],fc='#f6e3cf',ec=None).par(X,Y,0,2*pi,K,3)
p.arr((xc-.13,Y(t2)+.15),(xc-.13,Y(t1)-.15),B,3).arr((xc+.13,Y(t1)-.15),(xc+.13,Y(t2)+.15),O,3).txt(-1.15,.1,'$R_1$',c=B,fs=19).txt(1.3,.25,'$R_2$',c=O,fs=19)
for t in(.5,2.6,3.9,5.6): p.arr((X(t-.03),Y(t-.03)),(X(t+.03),Y(t+.03)),K,2.6,ms=22)
fig(1,'cuts','Along the cut: once up, once down.',[p],w=6,h=4.4)
f,g=lambda x:x*x,lambda x:8-x*x; X_=linspace(-2,2,60); q=P((-3,3),(-.6,8.8),None,step=2).poly([(x,f(x)) for x in X_]+[(x,g(x)) for x in X_[::-1]],fc='#cfe2f3',ec=None).f(f,G,-2.6,2.6,lw=3).f(g,R,-2.6,2.6,lw=3).arr((1,1),(1,7),B,3).txt(2.35,7.4,'$8-x^2$',c=R,fs=15).txt(2.35,1.1,'$x^2$',c=G,fs=15)
fig(2,'between','$y$ from the green to the red curve, $x$ from $-2$ to 2.',[q],w=5.2,h=4.8)
