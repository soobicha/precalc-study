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
fn=lambda x:1.3+.25*x+.5*sin(1.1*x)
s=P((0,5.6),(-1.35,3.7),None,xt=[],yt=[]).bars(fn,.6,5,4,'left').f(fn,B,.35,5.3,lw=3)
for i in range(5): s.seg((.6+1.1*i,-.1),(.6+1.1*i,.1),K,2).txt(.6+1.1*i,-.42,'$x_%d$'%i,c=R,fs=17)
for i in range(4): s.txt(1.15+1.1*i,.65,str(i+1),c=B,fs=18)
s.txt(.6,-.95,'$=a$',c=R,fs=15).txt(5,-.95,'$=b$',c=R,fs=15).txt(2.8,-1.15,'red: ends, from 0. blue: rectangles, from 1.',fs=13)
fig(0,'names','Rectangle number 3 lies between $x_2$ and $x_3$.',[s],w=7,h=3.9)
q=lambda x:x*x/9
s=P((0,13),(0,17),None,step=3,ystep=4).bars(q,0,12,4,'mid').f(q,B,0,12.2,lw=3)
for i,x0 in enumerate((1.5,4.5,7.5,10.5)): s.pt(x0,q(x0),None,c=R,ms=8).dash((x0,0),(x0,q(x0)),R).txt(x0+.12,-1.0 if 0 else q(x0)+1.1,'$f(%g)$'%x0,c=R,fs=13.5,ha='right' if i>1 else 'center')
fig(0,'mid4','Four rectangles of width 3. The heights belong to 1.5, 4.5, 7.5 and 10.5.',[s],w=6.6,h=4)
