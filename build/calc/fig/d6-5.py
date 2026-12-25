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
fig(6,'speed','Blue $\\frac{1}{n}$, orange $\\frac{1}{n^2}$, green $\\frac{1}{2^n}$. From $n=5$ on green is the lowest.',[t],w=7.4,h=4)
p=P((0,5.2),(0,8.4),xl='p',yl='area',step=1,ystep=2).f(lambda p:1/(p-1),G,1.121,5.1,2.8).dash((1,0),(1,8.3),R,2).txt(3.1,1.5,'$\\frac{1}{p-1}$',c=G,fs=21).pt(1.5,2,None,G).pt(2,1,None,G).pt(3,.5,None,G)
p.rect(0,0,1,8.3,'#fae3e0','none',0).txt(.5,4.6,'infinite',c=R,fs=16,bg=False)
fig(4,'border','Left of the red line the area is infinite. Right of it, it is $\\frac{1}{p-1}$.',[p],w=6.4,h=3.8)
r=table([['term','$p$','verdict'],['$\\frac{1}{n^6}$','6','converges'],['$\\frac{1}{\\sqrt[6]{n}}$','$\\frac{1}{6}$','diverges'],['$\\frac{1}{\\sqrt[6]{n^7}}$','$\\frac{7}{6}$','converges'],['$\\frac{1}{n\\sqrt[6]{n}}$','$1+\\frac{1}{6}$','converges'],['$\\frac{n^2}{\\sqrt{n^5}}$','$\\frac{5}{2}-2=\\frac{1}{2}$','diverges']],w=1,h=1,hl={(1,2):G,(2,2):R,(3,2):G,(4,2):G,(5,2):R},fs=17)
fig(5,'read','First write one single power of $n$, then compare with 1.',[r],w=6.8,h=4.4)
p=P((-5.2,6.2),(-.3,4.5),axes=False).rect(-5,-.2,5,.9,'#d9dee6',D,1.5).txt(-3.6,.25,'table',fs=14,bg=False)
_o=0
for k_,(d_,cl) in enumerate(((1/8.,B),(1/6.,G),(1/4.,O),(1/2.,R))):
    _o+=d_*5; p.rect(_o-5,.7+k_*.8,5,.8,'white',cl,2).seg((_o-d_*5,.55+k_*.8+.55),(_o,.55+k_*.8+.55),cl,4).txt(_o+.42 if k_<3 else _o+.42,1.1+k_*.8,'$\\frac{1}{%d}$'%(2*(4-k_)),c=cl,fs=16)
p.dash((0,-.2),(0,4.3),K)
fig(3,'books','Four books: the top one is $\\frac12+\\frac14+\\frac16+\\frac18\\approx1.04$ lengths out.',[p],w=7.6,h=3.5)
