from math import *
f=lambda x:1.2+.9*sin(.62*x+.1)+.16*x
a,b,n=.8,6.8,6
p=P((0,7.8),(-.9,3.9),None,xt=[(.8,'$a$'),(6.8,'$b$')],yt=[]).bars(f,a,b,n,'right').rect(3.8,0,1,f(4.8),'#f6c79c',O,2.4).f(f,B,.4,7.1,lw=3).pt(4.8,f(4.8),None,c=R,ms=9).txt(4.3,1.1,'number\n$i$',fs=14).txt(5.0,3.5,'height $f(a+i\\,\\Delta x)$',c=R,fs=15,ha='center').txt(4.3,.2,'$\\Delta x$',c=O,fs=14).txt(4.8,-.6,'$a+i\\,\\Delta x$',c=R,fs=14).seg((4.8,-.3),(4.8,0),R,2)
fig(1,'idea','Rectangle number $i$: its width is $\\Delta x$, its right end is $a+i\\,\\Delta x$.',[p],w=7,h=3.9)
s=P((1.6,5.4),(-1.5,1.7),axes=False).arr((1.7,0),(5.35,0),K,2)
for i in range(7):
    x=2+.5*i; s.seg((x,-.12),(x,.12),K,2).txt(x,-.45,'%g'%x,fs=15).txt(x,-1.05,'$i=%d$'%i,c=B,fs=13)
    if i<6: s.op(lambda ax,x=x:ax.annotate('',xy=(x+.49,.17),xytext=(x+.01,.17),arrowprops=dict(arrowstyle='-|>',color='#d9730d',lw=2,connectionstyle='arc3,rad=-.55')))
s.txt(3.5,1.15,'six steps of width 0.5',c=O,fs=14)
fig(2,'steps','After $i$ steps you are at $2+0.5i$.',[s],w=8,h=2.6)
g=lambda x:1/x
o=dict(step=1,ystep=.5)
fig(3,'leftright','The same formula. Only the start and the end of the counter differ.',[P((0,3.6),(0,1.35),'left: $i$ from 0 to 3, sum 1.283',**o).bars(g,1,3,4,'left').f(g,B,.78,3.4,lw=3).op(lambda ax:ax.plot([1+.5*i for i in range(4)],[g(1+.5*i) for i in range(4)],'o',color='#c0392b',ms=8,zorder=9)),P((0,3.6),(0,1.35),'right: $i$ from 1 to 4, sum 0.95',**o).bars(g,1,3,4,'right').f(g,B,.78,3.4,lw=3).op(lambda ax:ax.plot([1+.5*i for i in range(1,5)],[g(1+.5*i) for i in range(1,5)],'o',color='#c0392b',ms=8,zorder=9))],w=9.4,h=3.5)
h_=lambda x:2.6-.32*x*x+.1*x
z=P((0,5),(-4.2,3.4),None,xt=[],yt=[])
for i in range(8):
    x=.5*i+.5; v=h_(x); z.rect(x-.5,min(0,v),.5,abs(v),'#dcefdc' if v>0 else '#f9dcd8',G if v>0 else R,1.5)
z.f(h_,B,0,4.3,lw=3).txt(1.0,1.0,'plus',c=G,fs=17).txt(2.45,-1.3,'minus',c=R,fs=17)
fig(4,'below','Below the axis $f(x_i)$ is negative, and so is the product $f(x_i)\\cdot\\Delta x$.',[z],w=5.8,h=3.5)
