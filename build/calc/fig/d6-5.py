import numpy as np
p=P((0,43),(0,13),xl='n',yl='S',step=10,ystep=4)
for q,c in((.5,O),(1,B),(2,G)):
    s=0
    for n in range(1,41): s+=n**-q; p.pt(n,s,None,c,ms=4.5)
p.txt(24,10.4,'$p=\\frac{1}{2}$',c=O,fs=18).txt(36,5.1,'$p=1$',c=B,fs=17).txt(36,2.4,'$p=2$',c=G,fs=17)
fig(1,'sums','Only the lowest one has a limit: $\\frac{\\pi^2}{6}\\approx1.645$.',[p],w=7.4,h=4.2)
s=P((-.9,1.25),(-3.9,.7),axes=False)
for i in range(1,5):
    y=-(i-1)*1.12; u=np.linspace(0,1,300)
    s.op(lambda ax,y=y,i=i,u=u:(ax.plot(u,y+.36*np.sin(i*np.pi*u),color=[B,O,G,V][i-1],lw=2.6),ax.plot(u,y-.36*np.sin(i*np.pi*u),color=[B,O,G,V][i-1],lw=1.2,ls=(0,(4,4))))); s.dash((0,y),(1,y)).pt(0,y,None,K,ms=5).pt(1,y,None,K,ms=5).txt(-.12,y,['1','$\\frac{1}{2}$','$\\frac{1}{3}$','$\\frac{1}{4}$'][i-1],fs=18,ha='right',c=[B,O,G,V][i-1])
fig(2,'string','The string swings in 1, 2, 3, 4 parts. The lengths of the parts: 1, $\\frac{1}{2}$, $\\frac{1}{3}$, $\\frac{1}{4}$.',[s],w=7.6,h=4.6)
t=P((0,11),(0,1.12),xl='n',yl='a',step=2,ystep=.5)
for n in range(1,11): t.pt(n,1/n,None,B,ms=8).pt(n,1/n**2,None,O,ms=8).pt(n,2.**-n,None,G,ms=8)
t.txt(6.6,.25,'$\\frac{1}{n}$',c=B,fs=20).txt(1.45,.93,'$\\frac{1}{n}$ and $\\frac{1}{n^2}$',c=K,fs=16,ha='left').txt(1.0,.36,'$\\frac{1}{2^n}$',c=G,fs=20,ha='right')
fig(3,'speed','Blue $\\frac{1}{n}$, orange $\\frac{1}{n^2}$, green $\\frac{1}{2^n}$. From $n=5$ on green is the lowest.',[t],w=7.4,h=4)
