import numpy as np
h=lambda z:np.exp(-z*z/2)/np.sqrt(2*np.pi)
p=P((-3.5,3.7),(-.02,.46),xt=[-1.96,-1,1,1.96],yt=[.1,.2,.3,.4],xl='z').area(h,-1.96,-1,G,.28).area(h,1,1.96,G,.28).area(h,-1,1,B,.3).f(h,K,-3.4,3.4,lw=2.8).txt(.02,.14,'0.683',c=B,fs=18,bg=False).arr((2.5,.24),(1.4,.08),G,1.6).txt(2.55,.27,'all together 0.950',c=G,fs=14)
fig(1,'normal','No antiderivative, but the areas are known to every statistician.',[p],w=7.2,h=3.7)
v=lambda t:3*np.sin(t*t/4); z=2*np.sqrt(np.pi)
q=P((-.1,5.6),(-3.5,3.6),step=1,ystep=1,xl='t',yl='v').area(v,0,z,B,.28).area(v,z,5,R,.25).f(v,B,0,5.1,lw=3).pt(z,0,'3.545',c=K,dx=10,dy=11).txt(2.45,1.1,'5.369',c=B,fs=17).txt(4.35,-1.05,'$-2.786$',c=R,fs=16)
fig(2,'motion','Displacement $5.369-2.786=2.583$. Distance $5.369+2.786=8.155$.',[q],w=6.8,h=3.9)
