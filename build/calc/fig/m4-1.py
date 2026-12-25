from numpy import *
def wall(s,r,f,a,b,n,c='#9cc3e6',hot=(),al=.8):
    T=linspace(a,b,n+1)
    for i in range(n):
        (x0,y0),(x1,y1)=r(T[i]),r(T[i+1]); h=i in hot; s.face3([(x0,y0,0),(x1,y1,0),(x1,y1,f(x1,y1)),(x0,y0,f(x0,y0))],fc=O if h else c,ec=O if h else 'none',lw=.8,al=.95 if h else al)
    return s
r=lambda t:(2*cos(t),2*sin(t)); f=lambda x,y:1+y/2
s=S3((-2.5,2.5),(-.9,2.5),(0,2.3),None,ticks=False,box=False,view=(24,26),scale=(1,1,.85)); wall(s,r,f,0,pi,48,hot=(17,18))
s.face3([(-2.5,-.9,0),(2.5,-.9,0),(2.5,2.5,0),(-2.5,2.5,0)],fc='#f1f3f5',ec='#c5ccd3',lw=1,al=.6)
s.cur(lambda t:(*r(t),0),0,pi,K,3,lift=6).cur(lambda t:(*r(t),f(*r(t))),0,pi,B,3,lift=6)
m=r(18*pi/48); s.t3(m[0]-.28,m[1],.95,'$f$',c=K,fs=18).t3(m[0]+.02,m[1]-.35,-.12,'$ds$',c=O,fs=18).t3(2.2,-.28,.02,'$C$',fs=18).t3(2.18,.05,.55,'1 m',c=B,fs=14).t3(-.15,2.1,2.2,'2 m',c=B,fs=14)
fig(0,'wall','The area of one strip is $f\\cdot ds$.',[s],w=7.4,h=4.8)
W=[]
for n in(4,16): W.append(P((0,7),(0,2.35),f'{n} rectangles',xt=[],yt=[1,2],xl='s',yl='f').bars(lambda x:1+sin(x/2),0,2*pi,n,'mid',O,al=.35).f(lambda x:1+sin(x/2),B,0,2*pi,lw=3).txt(6.28,-.17,'$2\\pi$',fs=15,ha='center').txt(3.1,.5,('10.388','10.290')[n==16]+' m²',c=O,fs=17,ha='center',bg=True))
fig(0,'strips','The wall rolled out flat. The exact area is 10.283 square meters.',W,w=11,h=3.9,ws=.1)
a=P((-.6,4.8),(-.6,4.8),'straight line',eq=True,xt=[],yt=[]).seg((1,1),(4,4),B,3.4).arr((2.4,2.4),(2.6,2.6),B,3,ms=22).pt(1,1,'$P$',dx=8,dy=-16,fs=16).pt(4,4,'$Q$',dx=8,dy=-6,fs=16)
b=P((-.6,4.8),(-.6,4.8),'circle',eq=True,xt=[],yt=[]).par(lambda t:3.6*cos(t),lambda t:3.6*sin(t),0,pi/2,B,3.4).arr((2.62,2.47),(2.47,2.62),B,3,ms=22).seg((0,0),(3.6*cos(.5),3.6*sin(.5)),D,1.6).txt(1.5,1.25,'$R$',fs=16,c=D).txt(1.25,.25,'$t$',fs=16,c=R).par(lambda t:.95*cos(t),lambda t:.95*sin(t),0,.5,R,2)
c=P((-.6,4.8),(-.6,4.8),'part of an axis',eq=True,xt=[],yt=[]).seg((0,4),(0,.8),B,4.4).arr((0,2.5),(0,2.3),B,3,ms=24).pt(0,4,None).pt(0,.8,None)
d=P((-.6,4.8),(-.6,4.8),'graph $y=g(x)$',eq=True,xt=[],yt=[]).f(lambda x:.28*x*x+.5,B,.2,3.8,lw=3.4).arr((2.35,2.05),(2.5,2.25),B,3,ms=22).pt(.2,.51,None).pt(3.8,4.54,None)
fig(0,'paths','Four kinds of paths. The arrow shows the direction for growing $t$.',[a,b,c,d],w=12.4,h=3.7,ws=.12)
g=lambda x:.35*x*x+.4; a,b=1.2,2.6
p=P((0,3.6),(0,3.4),None,eq=True,axes=False).f(g,B,.3,2.95,lw=3).seg((a,g(a)),(b,g(a)),K,2.4).seg((b,g(a)),(b,g(b)),K,2.4).seg((a,g(a)),(b,g(b)),R,3.4).txt(1.9,g(a)-.24,'$dx$',fs=18).txt(2.88,1.85,'$dy$',fs=18).txt(1.55,2.05,'$ds$',c=R,fs=19).poly([(b,g(a)),(b-.17,g(a)),(b-.17,g(a)+.17),(b,g(a)+.17)],fc='white')
fig(0,'triangle','$ds^2=dx^2+dy^2$',[p],w=5.4,h=4.8)
q=P((-.7,4),(-.7,4.7),None,eq=True,step=1).poly([(0,0),(3,0),(0,4)],'#eef3f8').seg((0,0),(3,0),R,3.6).seg((3,0),(0,4),B,3.6).seg((0,4),(0,0),G,3.6).arr((1.4,0),(1.6,0),R,3,ms=22).arr((1.59,1.88),(1.44,2.08),B,3,ms=22).arr((0,2.1),(0,1.9),G,3,ms=22).txt(1.5,.35,'1',c=R,fs=18).txt(1.85,2.2,'2',c=B,fs=18).txt(.3,2,'3',c=G,fs=18)
h=lambda x,y:2+x*y; k=S3((-.3,3.3),(-.3,4.3),(0,5.2),None,ticks=False,box=False,view=(56,27),scale=(1,1.1,.95))
k.face3([(0,0,0),(3,0,0),(0,4,0)],fc='#f1f3f5',ec='#c5ccd3',lw=1,al=.8)
wall(k,lambda t:(0,4-t),h,0,4,8,'#8cc79a',al=.75); wall(k,lambda t:(t,0),h,0,3,8,'#e6a39c',al=.6); wall(k,lambda t:(3-3*t,4*t),h,0,1,30,al=.75)
k.cur(lambda t:(3-3*t,4*t,h(3-3*t,4*t)),0,1,B,3.2,lift=9).cur(lambda t:(t,0,2),0,3,R,2.6,lift=9).cur(lambda t:(0,t,2),0,4,G,2.6,lift=9).cur(lambda t:(3-3*t,4*t,0),0,1,K,2.2,lift=9).cur(lambda t:(t,0,0),0,3,K,2.2,lift=9)
fig(0,'building','Three pieces, three integrals: $6+20+8=34$.',[q,k],w=10.6,h=5,wr=(.85,1.15))
z=P((-2.6,2.6),(-.5,2.5),None,eq=True,xt=[-2,2],yt=[2]); T=linspace(0,pi,61); v=z
def wire(ax):
    for i in range(60):
        t=(T[i]+T[i+1])/2; m=sin(t); ax.plot([2*cos(T[i]),2*cos(T[i+1])],[2*sin(T[i]),2*sin(T[i+1])],color=(.95-.55*m,.72-.55*m,.45-.35*m),lw=5+6*m,solid_capstyle='round',zorder=4)
z.op(wire).txt(1.42,.12,'3 g/cm',fs=15,ha='center').txt(0,1.5,'5 g/cm',fs=15,ha='center',bg=True)
fig(0,'wire','The wire weighs $3+y$ grams per centimeter, 26.8 grams together.',[z],w=7,h=4.3)
u=S3((-2.4,2.4),(-2.4,2.4),(-2.2,2.2),None,ticks=False,box=False,view=(18,24),scale=(1,1,.75)); u.face3([(-2.4,-2.4,0),(2.4,-2.4,0),(2.4,2.4,0),(-2.4,2.4,0)],fc='#f1f3f5',ec='#c5ccd3',lw=1,al=.5)
wall(u,r,lambda x,y:x,-pi/2,pi/2,40,'#ecb56f',al=.85); wall(u,r,lambda x,y:x,pi/2,3*pi/2,40,'#8db6df',al=.85); u.cur(lambda t:(*r(t),0),0,2*pi,K,2.8,lift=6).cur(lambda t:(*r(t),2*cos(t)),0,2*pi,D,1.8,lift=6)
u.t3(2.2,-1.2,1.75,'$+8$',c=O,fs=18).t3(-2.6,-1.6,-1.5,'$-8$',c=B,fs=18)
fig(0,'sign','The wall for $f=x$. Both parts cancel, and the integral is 0.',[u],w=7.4,h=4.9)
