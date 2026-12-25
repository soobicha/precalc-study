import numpy as np
a=P((0,7),(0,.6),title='under a finite roof',xl='n',yl='a',step=1,ystep=.25)
b=P((0,7),(0,2.2),title='on an infinite floor',xl='n',yl='a',step=1,ystep=1)
for n in range(1,7):
    a.rect(n-.4,0,.8,2.**-n,'white',B,1.8).rect(n-.4,0,.8,1/(2**n+5),'#fbe3cd',O,1.4)
    b.rect(n-.4,0,.8,1/(n**.5-.5),'#fbe3cd',O,1.4).rect(n-.4,0,.8,n**-.5,'#cfe2f5',B,1.6)
a.txt(3.6,.42,'$\\frac{1}{2^n}$',c=B,fs=21).txt(5.4,.42,'$\\frac{1}{2^n+5}$',c=O,fs=21); b.txt(3.4,1.65,'$\\frac{1}{\\sqrt{n}}$',c=B,fs=20).txt(5.2,1.65,'$\\frac{1}{\\sqrt{n}-0.5}$',c=O,fs=21)
fig(1,'under','Orange is your series, blue is the one you know.',[a,b],w=10.6,h=3.9)
p=P((0,17),(0,1.12),xl='n',yl='a',xt=[1,2,4,8,16],ystep=.5); C=['#d9d9d9','#cfe2f5','#fbe3cd','#d5ead5','#e3d9ee']; k=0
for n in range(1,17):
    g=int(np.ceil(np.log2(n))); p.rect(n-.5,0,1,1/n,'white',K,1.2).rect(n-.5,0,1,2.**-g,C[g],K,1)
for x,y,c in((2,.6,B),(3.5,.42,O),(6.5,.27,G),(12.5,.18,V)): p.txt(x,y,'$\\frac{1}{2}$',c=c,fs=17)
fig(5,'oresme','Every colored group has the area $\\frac{1}{2}$. The bars of $\\frac{1}{n}$ stick out above.',[p],w=9.4,h=4)
p=P((0,10),(0,6.4),axes=False)
for x,y,c,fc,a,b in((.2,3.3,G,'#e6f2e6','smaller than finite','converges'),(5.1,3.3,D,'#f2f2f2','smaller than infinite','says nothing'),(.2,.1,D,'#f2f2f2','larger than finite','says nothing'),(5.1,.1,R,'#fbe9e7','larger than infinite','diverges')):
    p.rect(x,y,4.7,2.9,fc,c,2).txt(x+2.35,y+2.45,a,fs=14,bg=False).txt(x+2.35,y+.45,b,c=c,fs=17,bg=False)
p.txt(2.55,4.75,'$\\frac{1}{3^n+n}<\\frac{1}{3^n}$',fs=19,bg=False).txt(7.45,4.75,'$\\frac{1}{n+4}<\\frac{1}{n}$',fs=19,bg=False).txt(2.55,1.55,'$\\frac{1}{n^2-n}>\\frac{1}{n^2}$',fs=19,bg=False).txt(7.45,1.55,'$\\frac{1}{\\sqrt{n}-0.5}>\\frac{1}{\\sqrt{n}}$',fs=19,bg=False)
fig(2,'four','Only the two colored fields prove something.',[p],w=8,h=5)
p=P((0,42),(0,3.2),xl='n',yl='ratio',step=10,ystep=1)
for n in range(1,41):
    d=(n*n+3)**.5; p.pt(n,n/d,None,G,ms=4.5).pt(n,n**.5/d,None,O,ms=4.5)
    if n*n/d<3.1: p.pt(n,n*n/d,None,R,ms=5)
p.dash((0,1),(42,1),G,1.2).txt(27,1.27,'with $\\frac{1}{n}$: to 1',c=G,fs=16).txt(27,.47,'with $\\frac{1}{\\sqrt{n}}$: to 0',c=O,fs=16).txt(5,2.6,'with $\\frac{1}{n^2}$: to $\\infty$',c=R,fs=16,ha='left')
fig(4,'partner','Only the partner $\\frac{1}{n}$ gives a positive, finite limit.',[p],w=7.4,h=3.7)
_t=lambda n:(3*n+1.)/(n*n-2)
p=P((0,21),(0,1.7),xl='n',yl='a',step=5,ystep=.5).f(lambda x:2/x,G,1.2,20.6,2.2).f(lambda x:4/x,O,2.4,20.6,2.2)
for n in range(3,21): p.pt(n,_t(n),None,B,ms=6)
p.txt(4.6,1.25,'$\\frac{4}{n}$',c=O,fs=17).txt(2.2,.45,'$\\frac{2}{n}$',c=G,fs=17).txt(13,.75,'$\\frac{3n+1}{n^2-2}$, with $L=3$',c=B,fs=15)
fig(3,'band','From $n=4$ on the terms stay between 2 times and 4 times $\\frac{1}{n}$.',[p],w=7.4,h=3.5)
