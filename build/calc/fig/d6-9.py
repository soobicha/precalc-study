import numpy as np
def two(b,yr,t,ys):
    p=P((0,21),yr,title=t,xl='n',yl='S',step=5,ystep=ys); s=u=0
    for n in range(1,21): s+=(-1)**(n+1)*b(n); u+=b(n); p.pt(n,u,None,O,ms=6).pt(n,s,None,B,ms=6)
    return p
a=two(lambda n:1/n**2,(0,2),'$\\frac{1}{n^2}$: absolute',.5).txt(14,1.8,'without signs: 1.645',c=O,fs=14).txt(14,.62,'with signs: 0.822',c=B,fs=14)
b=two(lambda n:1/n,(0,4.2),'$\\frac{1}{n}$: conditional',1).txt(10,3.9,'without signs: grows',c=O,fs=14).txt(14,.25,'with signs: 0.693',c=B,fs=14)
fig(1,'pair','Orange: all terms positive. Blue: with alternating signs.',[a,b],w=10.8,h=4)
p=P((0,12),(0,6.6),axes=False)
def q(x,y,t,c,w=3.6,f='white'): p.rect(x-w/2,y-.42,w,.84,f,c,2).txt(x,y,t,c=K if f=='white' else c,fs=15)
q(3,6,'terms to 0 ?',B); q(3,4,'converges without signs ?',B,5.2); q(3,2,'converges with signs ?',B,5.2)
q(9.6,6,'divergent',R,3.4,'#fbe9e7'); q(9.6,4,'absolute',G,3.4,'#e9f4ea'); q(9.6,2,'conditional',O,3.4,'#fdf3e7'); q(3,.45,'divergent',R,3.4,'#fbe9e7')
p.arr((4.9,6),(7.8,6),K,2).arr((5.7,4),(7.8,4),K,2).arr((5.7,2),(7.8,2),K,2).arr((3,5.5),(3,4.5),K,2).arr((3,3.5),(3,2.5),K,2).arr((3,1.5),(3,.95),K,2)
for x,y,t in((6.3,6.3,'no'),(6.7,4.3,'yes'),(6.7,2.3,'yes'),(3.45,5,'yes'),(3.4,3,'no'),(3.4,1.22,'no')): p.txt(x,y,t,c=D,fs=14)
fig(2,'tree','Ask in this order. You often finish after the second question.',[p],w=8.4,h=4.9)
