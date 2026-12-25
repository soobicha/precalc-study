import numpy as np
c,s,pi=np.cos,np.sin,np.pi
a=P((-.4,4.6),(-.5,3),axes=False,eq=True).sec(lambda t:4,.25,.5,O,.4).pol(lambda t:4,0,.75,D,1.6).seg((0,0),(4*c(.25),4*s(.25)),O,2.4).seg((0,0),(4*c(.5),4*s(.5)),O,2.4).pol(lambda t:4,.25,.5,O,3).pol(lambda t:1.7,.25,.5,K,1.6).txt(2.05,.86,'$d\\theta$',fs=16).txt(2.4,1.75,'$r$',fs=19,c=O).txt(1.5,2.6,'area $\\frac{1}{2}r^2\\,d\\theta$',fs=18,c=O)
r=lambda t:2.4+.8*s(3*t)
b=P((-2.6,3),(-.3,3.3),eq=True,xt=[],yt=[]).pol(r,-.05,2.6,B,3)
N=11; A,Z=pi/6,2*pi/3
for i in range(N): u,v=A+(Z-A)*i/N,A+(Z-A)*(i+1)/N; m=r((u+v)/2); b.sec(lambda t,m=m:m,u,v,B if i%2 else O,.28).seg((0,0),(m*c(u),m*s(u)),B,.9)
b.seg((0,0),(r(A)*c(A),r(A)*s(A)),R,2.6).seg((0,0),(r(Z)*c(Z),r(Z)*s(Z)),R,2.6).txt(2.05,.8,'$\\alpha$',c=R,fs=18).txt(-.95,1.05,'$\\beta$',c=R,fs=18)
fig(1,'slices','All slices have their tip at the origin.',[a,b],w=10,h=3.8)
p=P((-4.8,2.6),(-.6,3.2),eq=True,xt=[-4,-3,-2,-1,1,2],yt=[1,2,3]).sec(lambda t:t+1,pi/2,pi,B,.25).pol(lambda t:t+1,0,pi,B,3).txt(-1.7,1.2,'9.01',c=B,fs=18).txt(1.45,2.35,'$r=\\theta+1$',c=B,fs=15,ha='left')
q=P((-4,4.6),(-3.6,3.6),eq=True,xt=[],yt=[]).sec(lambda t:4*c(3*t),-pi/6,pi/6,O,.3).pol(lambda t:4*c(3*t),0,pi,B,2.6).seg((0,0),(3.6*c(pi/6),3.6*s(pi/6)),R,1.8,(0,(5,3))).seg((0,0),(3.6*c(pi/6),-3.6*s(pi/6)),R,1.8,(0,(5,3))).txt(3.3,2.2,'$\\frac{\\pi}{6}$',c=R,fs=19).txt(3.3,-2.2,'$-\\frac{\\pi}{6}$',c=R,fs=19).txt(2.45,.45,'$\\frac{4\\pi}{3}$',c=O,fs=19)
fig(3,'regions','Left $r=\\theta+1$ and the axes. Right one petal of $r=4\\cos3\\theta$.',[p,q],w=10.4,h=3.9)
L_=lambda t:1+2*c(t)
d=P((-.9,3.5),(-2.1,2.1),eq=True,step=1,ystep=1).pol(L_,-2*pi/3,2*pi/3,B,3).sec(L_,2*pi/3,4*pi/3,R,.3).pol(L_,2*pi/3,4*pi/3,R,3).arr((1.7,-.95),(.72,-.1),R,1.6).txt(1.75,-1.15,'$r<0$',c=R,fs=16,ha='left').txt(1.5,1.35,'$r>0$',c=B,fs=16)
fig(4,'loop','The small loop lies on the right, but its angles are $\\frac{2\\pi}{3}$ to $\\frac{4\\pi}{3}$.',[d],w=6,h=4.5)
r=lambda t:1+np.cos(t)
p=P((-.35,2.35),(-.25,1.6),eq=True,step=1,ystep=1).pol(r,0,1.75,B,3)
for i,(c,v) in enumerate(((O,'1.012'),(G,'0.763'),(V,'0.415'))):
    m=(i+.5)*np.pi/6; k=r(m); p.sec(lambda t,k=k:k,i*np.pi/6,(i+1)*np.pi/6,c,.3).txt(.66*k*np.cos(m),.66*k*np.sin(m),v,c=c,fs=14)
fig(2,'three','Three slices: 2.190. Exact: 2.178.',[p],w=6.2,h=4.3)
r=lambda t:1-2**.5*np.cos(t)
p=P((-1.1,1.3),(-.45,1.5),eq=True,xt=[-1,1],yt=[1]).pol(r,0,np.pi/4,R,3.2).pol(r,np.pi/4,np.pi,B,3).sec(r,0,np.pi/4,R,.35).seg((0,0),(.95,.95),D,1.6).txt(1.02,1.05,'$\\theta=\\frac{\\pi}{4}$, $r=0$',c=D,fs=14).txt(-.5,-.28,'$r<0$: 0.035',c=R,fs=14)
fig(5,'halfloop','The red region lies in the third quadrant. Its angles are $0$ to $\\frac{\\pi}{4}$.',[p],w=6.4,h=4.4)
p=P((-.7,2.4),(0,1.6),step=1,ystep=1,eq=True)
for k,c in zip(range(4),['#cfe3f8','#bfe6cf','#fbe3c4','#f3c9c5']):
    r=1+np.cos((k+.5)*np.pi/4);a=np.linspace(k*np.pi/4,(k+1)*np.pi/4,30)
    p.poly([(0,0)]+[(r*np.cos(u),r*np.sin(u)) for u in a],c,D)
p.par(lambda t:(1+np.cos(t))*np.cos(t),lambda t:(1+np.cos(t))*np.sin(t),0,np.pi,B,2.6)
fig(6,'midslices','Every slice sticks out a little on one side and is a little short on the other.',[p],w=6.6,h=3.6)
