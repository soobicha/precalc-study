import numpy as np
e2=np.exp(2)
def Q(t): return P((-.3,8.6),(-.5,2.7),title=t,step=1,ystep=1).f(lambda x:log(x),B,.65,8.3,lw=2.8).seg((0,2),(8.2,2),D,1.8)
a=Q('upright: two integrals').area(lambda x:2,0,1,G,.3).area(lambda x:2,1,e2,O,.25,g=lambda x:log(x)).dash((1,0),(1,2)).rect(.42,0,.16,2,'#a9d3ab',G,1.4).rect(3.4,log(3.48),.16,2-log(3.48),'#f6cfa8',O,1.4)
b=Q('lying: one integral').op(lambda ax:ax.fill_betweenx(np.linspace(0,2,200),0,np.exp(np.linspace(0,2,200)),color=B,alpha=.2,lw=0)).rect(0,1.15,np.exp(1.2),.1,'#9fc1e6',B,1.5).txt(1.7,1.42,'length $e^y$',c=B,fs=14)
fig(1,'two','The same region. Lying strips always reach from the $y$-axis to the curve.',[a,b],w=11,h=3.4)
t=np.linspace(-3,2,200)
p=P((-5,7),(-3.9,3.4),step=1,ystep=1).op(lambda ax:ax.fill_betweenx(t,t*t-4,2-t,color=B,alpha=.18,lw=0)).par(lambda u:u*u-4,lambda u:u,-3.2,3.1,O,2.8).par(lambda u:2-u,lambda u:u,-3.7,3.1,B,2.8).rect(1-4,-1.1,6,.2,'#9fc1e6',B,1.5).pt(5,-3,'$(5,-3)$',dx=10,dy=13).pt(0,2,'$(0,2)$',dx=10,dy=18).txt(3.6,.55,'$x=2-y$',c=B,fs=15).txt(-3.6,-2.6,'$x=y^2-4$',c=O,fs=15)
fig(2,'curves','The left end lies on the parabola, the right end on the line.',[p],w=6.6,h=4.3)
