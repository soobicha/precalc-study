import numpy as np
S_=lambda n:(lambda x:sum(x**k for k in range(n+1)))
p=P((-1.75,1.75),(-2.2,6.4),step=1,ystep=2).band(-1,1,'#eef3f8').f(lambda x:1/(1-x),K,-1.7,.85,3.2).f(S_(1),O,-1.7,1.7,2).f(S_(3),G,-1.55,1.6,2).f(S_(7),B,-1.25,1.27,2.2).txt(1.62,2.2,'1',c=O,fs=17).txt(1.52,4.7,'3',c=G,fs=17).txt(1.08,6.0,'7',c=B,fs=17).txt(-1.45,1.3,'$\\frac{1}{1-x}$',fs=20)
fig(1,'frac','Degree 1, 3 and 7. They only help inside the light band $-1<x<1$.',[p],w=7.2,h=4.8)
c=P((0,15),(-.2,4.2),axes=False)
for x,y,w_,t,cl in((.1,2.7,3.6,'$\\arctan(3x)$',B),(5.6,2.7,3.6,'$\\frac{3}{1+9x^2}$',O),(10.9,2.7,3.9,'$3-27x^2+\\dots$',O),(10.9,.2,3.9,'$3x-9x^3+\\dots$',B)): c.rect(x,y,w_,1.2,'#eef3f8' if cl==B else '#fdf3e7',cl,2).txt(x+w_/2,y+.6,t,fs=18)
c.arr((3.8,3.3),(5.5,3.3),K,2).arr((9.3,3.3),(10.8,3.3),K,2).arr((12.85,2.6),(12.85,1.5),K,2).arr((10.8,.8),(2,2.6),G,2).txt(4.65,3.75,'derivative',fs=13).txt(10.05,3.75,'series',fs=13).txt(12.6,2.05,'integrate',fs=13,ha='right').txt(5.5,1.15,'equal, with $C=0$',c=G,fs=14)
fig(2,'chain','The detour over the derivative.',[c],w=10.4,h=3.4)
