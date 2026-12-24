import numpy as np
from math import factorial as F
S_=lambda m:(lambda x:sum((-1)**k*x**(2*k+1)/F(2*k+1) for k in range(m)))
p=P((-7.2,7.2),(-2.9,2.9),step=2,ystep=1).f(np.sin,K,-7.1,7.1,3.2).f(S_(1),O,-2.8,2.8,2).f(S_(2),G,-3.5,3.5,2).f(S_(3),V,-4.4,4.4,2).f(S_(5),B,-5.75,5.75,2.2).txt(2.1,2.65,'1',c=O,fs=16).txt(3.55,-2.2,'3',c=G,fs=16).txt(3.75,2.4,'5',c=V,fs=16).txt(5.95,2.2,'9',c=B,fs=16).txt(-6.7,.9,'$\\sin x$',fs=15)
fig(1,'sines','Degree 1, 3, 5 and 9. Black: $\\sin x$.',[p],w=9,h=4.4)
q=P((0,12),(-.2,4.6),axes=False).txt(6,3.9,'$\\frac{x^{3}}{1!}\\;-\\;\\frac{x^{5}}{3!}\\;+\\;\\frac{x^{7}}{5!}\\;-\\;\\dots$',fs=30)
for x,t,u,cl in((1.9,'factorials 1, 3, 5','sine',B),(6,'powers in steps of 2','plain $x$ inside',G),(10.1,'first power 3, not 1','$x^2$ in front',O)): q.rect(x-1.85,1.05,3.7,1.4,'white',cl,2).txt(x,2.05,t,fs=14).txt(x,1.45,u,c=cl,fs=16)
q.txt(6,.35,'$=x^2\\,\\sin x$',c=R,fs=22)
fig(2,'detect','Three clues, one function.',[q],w=9.6,h=3.9)
