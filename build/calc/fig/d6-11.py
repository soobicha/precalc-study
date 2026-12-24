import numpy as np
f=lambda x:np.sqrt(np.maximum(1+x,0))
p=P((-1.4,4.4),(-.4,3),step=1,ystep=1).f(f,K,-1,4.3,3.2).f(lambda x:1+0*x,G,-1.3,4.3,2).f(lambda x:1+x/2,O,-1.3,3.8,2.2).f(lambda x:1+x/2-x*x/8,B,-1.3,4.3,2.4).pt(0,1,None,R,ms=9).txt(4.2,2.52,'$\\sqrt{1+x}$',fs=16,ha='right').txt(3.1,.78,'degree 0',c=G,fs=14).txt(2.6,2.62,'degree 1',c=O,fs=14,ha='right').txt(4.3,1.4,'degree 2',c=B,fs=14,ha='right')
fig(1,'hug','Same value, same slope, same bend at $x=0$.',[p],w=7.6,h=4.4)
L_=lambda x:np.log(np.maximum(x,1e-9)); u=lambda x:x-1
q=P((-.2,3.5),(-2.4,2.6),step=1,ystep=1).f(L_,K,.09,3.4,3.2).f(u,O,-.2,3.4,2).f(lambda x:u(x)-u(x)**2/2,G,-.2,3.4,2).f(lambda x:u(x)-u(x)**2/2+u(x)**3/3,B,-.2,3.1,2.2).pt(1,0,None,R,ms=9).txt(3.1,.8,'$\\ln x$',fs=16).txt(2.95,1.65,'1',c=O,fs=17).txt(2.62,-.62,'2',c=G,fs=17).txt(2.45,2.05,'3',c=B,fs=17)
fig(2,'center','Center 1, degree 1, 2 and 3. Beyond $x=2$ they are no longer useful.',[q],w=7,h=4.6)
