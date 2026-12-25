from math import *
p=P((0,42),(0,3.3),None,step=10,ystep=1).f(lambda x:(1+1/x)**x,B,.05,41,lw=2.8,n=700).seg((0,e if 'e' in globals() and isinstance(e,float) else 2.718281828),(41,2.718281828),R,2,'--').pt(1,2,None,c=B).pt(10,2.5937,None,c=B).txt(1.6,1.85,'$x=1$: 2',c=B,ha='left',fs=13).txt(10.3,2.33,'$x=10$: 2.5937',c=B,ha='left',fs=13).txt(30,2.95,'$e\\approx2.7183$',c=R,fs=16).txt(28,1.1,'$\\left(1+\\frac{1}{x}\\right)^x$',c=B,fs=20)
fig(1,'idea','The base goes to 1, the exponent to infinity. The result goes to $e$.',[p],w=7.2,h=3.7)
fig(2,'back','The last move: from the limit of $\\ln y$ back to the limit of $y$.',[table([['$\\ln y\\to$','3','1','0','$-2$','$-\\infty$','$\\infty$'],['$y\\to$','$e^3$','$e$','1','$e^{-2}$','0','$\\infty$']],hl={(1,3):'g',(1,5):'r'},fs=16)],w=8.4,h=2)

a=P((0,43),(0,12.6),None,step=10,ystep=2).f(lambda x:(1+1/x**2)**x,D,.9,41,lw=2.6,n=500).f(lambda x:(1+1/x)**x,B,.05,41,lw=2.8,n=700).f(lambda x:(1+2/x)**x,G,.05,41,lw=2.8,n=700).f(lambda x:(1+1/sqrt(x))**x,R,.05,9.2,lw=2.8,n=500)
a.dash((0,2.71828),(41,2.71828)).dash((0,7.38906),(41,7.38906)).txt(30,1.83,'$\\left(1+\\frac{1}{x^2}\\right)^x\\to 1$',c=D,fs=12.5).txt(30,3.75,'$\\left(1+\\frac{1}{x}\\right)^x\\to e$',c=B,fs=15).txt(30,8.4,'$\\left(1+\\frac{2}{x}\\right)^x\\to e^2$',c=G,fs=15).txt(10.2,11.2,'$\\left(1+\\frac{1}{\\sqrt{x}}\\right)^x\\to\\infty$',c=R,fs=15,ha='left')
fig(0,'fight','Four times the form $1^\\infty$, four different limits.',[a],w=7.6,h=4.8)
b=P((-.12,1.75),(0,2.2),None,xt=[(.3679,'$\\frac{1}{e}$'),(1,'1'),(1.5,'1.5')],ystep=.5).f(lambda x:x**x,B,.0004,1.62,lw=2.8,n=900).hole(0,1,c=B).pt(.3679,.6922,'(0.37, 0.69)',c=B,dx=0,dy=-22,ha='center').pt(1,1,'(1, 1)',c=B,dx=10,dy=-14,ha='left').txt(1.12,1.75,'$y=x^x$',c=B,fs=19).txt(.08,1.22,'limit 1',c=R,fs=15,ha='left')
fig(0,'xx','$x^x$ goes to 1 from the right, although it falls first.',[b],w=6.6,h=4.2)
