from math import *
p=P((0,42),(0,3.3),None,step=10,ystep=1).f(lambda x:(1+1/x)**x,B,.05,41,lw=2.8,n=700).seg((0,e if 'e' in globals() and isinstance(e,float) else 2.718281828),(41,2.718281828),R,2,'--').pt(1,2,None,c=B).pt(10,2.5937,None,c=B).txt(1.6,1.85,'$x=1$: 2',c=B,ha='left',fs=13).txt(10.3,2.33,'$x=10$: 2.5937',c=B,ha='left',fs=13).txt(30,2.95,'$e\\approx2.7183$',c=R,fs=16).txt(28,1.1,'$\\left(1+\\frac{1}{x}\\right)^x$',c=B,fs=20)
fig(1,'idea','The base goes to 1, the exponent to infinity. The result goes to $e$.',[p],w=7.2,h=3.7)
fig(2,'back','The last move: from the limit of $\\ln y$ back to the limit of $y$.',[table([['$\\ln y\\to$','3','1','0','$-2$','$-\\infty$','$\\infty$'],['$y\\to$','$e^3$','$e$','1','$e^{-2}$','0','$\\infty$']],hl={(1,3):'g',(1,5):'r'},fs=16)],w=8.4,h=2)
