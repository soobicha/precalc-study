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
fig(2,'oresme','Every colored group has the area $\\frac{1}{2}$. The bars of $\\frac{1}{n}$ stick out above.',[p],w=9.4,h=4)
