from numpy import *
f=lambda x,y:2+.35*x*x-.12*(y-1.5)**2+.15*x*y-.4*x
s=S3((0,2),(0,3),(0,3.2),None,ticks=False,view=(-62,24),scale=(.8,1.1,.85)).surf(f,n=24,al=.45); X=linspace(0,2,30)
for y,al in((2.05,.9),(2.2,.9)): s.face3([(0,y,0),(2,y,0)]+[(x,y,f(x,y)) for x in X[::-1]],fc=O,ec='#a85708',lw=1.2,al=al)
s.t3(1,2.0,.95,'area',c=K,fs=14).t3(2.25,2.25,-.02,'$dy$',c=O,fs=17)
fig(0,'slices','One slice: area times thickness $dy$.',[s],w=6.6,h=5)
def T_(y): return P((-.25,2.5),(-.5,4.6),f'$y={y}$',xt=[1,2],yt=[1,2,3,4],xl='x',yl='z').area(lambda x:1+x*y/2,0,2,O,.35).f(lambda x:1+x*y/2,O,0,2,3).seg((2,0),(2,1+y),O,2).txt(1,.55,f'{2+y}',fs=20,c='#8a4a08')
fig(1,'sheets','Four slices of the tent. The number is the area.',[T_(y) for y in(0,1,2,3)],w=12,h=4.2,cols=4)
g=lambda x,y:1+x*y/2
def L_(k):
    s=S3((0,2),(0,3),(0,4),['$y$ is fixed','$x$ is fixed'][k],ticks=False,box=False,view=(38,24),scale=(.9,1.2,.85)); s.face3([(0,0,0),(2,0,0),(2,3,0),(0,3,0)],fc='#f1f3f5',ec='#c5ccd3',lw=1,al=.6)
    n,W,t=((6,.5,.36),(5,.4,.29))[k]; c,d,e=(O,'#f3b873','#d9822b') if k==0 else ('#5b9bd5','#a9cbe9','#3f7fb8')
    for i in range(n)[::-1]:
        a=i*W; b=a+t
        if k==0: s.face3([(0,b,0),(0,a,0),(0,a,g(0,a)),(0,b,g(0,b))],fc=e,ec='#7a4a12',lw=.8,al=1).face3([(0,a,g(0,a)),(2,a,g(2,a)),(2,b,g(2,b)),(0,b,g(0,b))],fc=d,ec='#7a4a12',lw=.8,al=1).face3([(0,a,0),(2,a,0),(2,a,g(2,a)),(0,a,g(0,a))],fc=c,ec='#7a4a12',lw=.8,al=1)
        else: s.face3([(a,0,0),(b,0,0),(b,0,g(b,0)),(a,0,g(a,0))],fc=e,ec='#1f4e79',lw=.8,al=1).face3([(a,0,g(a,0)),(b,0,g(b,0)),(b,3,g(b,3)),(a,3,g(a,3))],fc=d,ec='#1f4e79',lw=.8,al=1).face3([(a,0,0),(a,3,0),(a,3,g(a,3)),(a,0,g(a,0))],fc=c,ec='#1f4e79',lw=.8,al=1)
    return s.t3(1.1,-.45,0,'$x$',fs=18).t3(-.4,1.4,0,'$y$',fs=18)
fig(2,'loaf','One loaf, cut in two directions.',[L_(0),L_(1)],w=11,h=5)
s=S3((0,2),(0,3),(0,4.1),None,ticks=False,box=False,view=(38,26),scale=(.95,1.2,.85)); s.face3([(0,0,0),(2,0,0),(2,3,0),(0,3,0)],fc='#f4f6f8',ec='#c5ccd3',lw=1,al=.6)
for i in range(9): s.seg3((i/4,0,0),(i/4,3,0),'#c5ccd3',.8)
for i in range(13): s.seg3((0,i/4,0),(2,i/4,0),'#c5ccd3',.8)
def col(s,x,y,h,z,c,d,e,l='#1f4e79'): s.face3([(x,y+h,0),(x,y,0),(x,y,z),(x,y+h,z)],fc=e,ec=l,lw=.9,al=1).face3([(x,y,0),(x+h,y,0),(x+h,y,z),(x,y,z)],fc=c,ec=l,lw=.9,al=1).face3([(x,y,z),(x+h,y,z),(x+h,y+h,z),(x,y+h,z)],fc=d,ec=l,lw=.9,al=1)
for i in range(8)[::-1]:
    o=i==3; col(s,i/4,1.5,.25,g(i/4+.125,1.625),*((O,'#f3b873','#d9822b','#7a4a12') if o else ('#9cc3e6','#cfe2f3','#7fb0da')))
s.surf(g,n=16,al=.22).face3([(.75,1.5,0),(1,1.5,0),(1,1.75,0),(.75,1.75,0)],fc=O,ec='#7a4a12',lw=1,al=1).seg3((.88,1.5,.12),(1.45,-.12,0),'#a85708',1.4).t3(1.75,-.42,0,'base $dA=dx\\,dy$',c='#a85708',fs=16).seg3((.8,1.55,1.45),(-.35,1.85,1.95),'#a85708',1.4).t3(-.5,2.0,2.2,'height $f(x,y)$',c='#a85708',fs=16)
fig(3,'columns','Orange: one column. Blue: its row, a slice. All rows: the body.',[s],w=7,h=5.4)
g2=lambda x,y:x+2*y; s=S3((0,4),(0,2.4),(0,8),None,ticks=False,box=False,view=(-33,20),scale=(1.15,.8,.95)); s.face3([(0,0,0),(4,0,0),(4,2,0)],fc='#e6efe0',ec='#8aa37a',lw=1,al=.9)
s.seg3((0,0,0),(4,2,0),G,4.5)
for x in(.8,1.6,2.4,3.2,4):
    c=O if x==2.4 else '#8fbbe0'; s.face3([(x,0,0),(x,x/2,0),(x,x/2,2*x),(x,0,x)],fc=c,ec='#1f4e79' if c!=O else '#7a4a12',lw=1.2,al=.85 if x==2.4 else .5)
s.seg3((0,0,0),(4,0,4),D,1.4).seg3((0,0,0),(4,2,8),D,1.4).seg3((0,0,0),(4,0,0),K,2).t3(2,-.42,0,'$x$',fs=18).t3(4.35,.9,0,'$y$',fs=18).t3(4.5,2.55,0,'$y=x/2$',c=G,fs=16)
fig(4,'above','Slices with fixed $x$. The orange one is at $x=2.4$.',[s],w=7,h=5.4)
def R_(t): return P((-.35,2.75),(-.55,4.5),t,xt=[1,2],yt=[1,2,3,4]).area(lambda x:x*x,0,2,B,.16).f(lambda x:x*x,B,0,2.1,3).seg((2,0),(2,4),K,2.4)
a=R_('$dy$ inside').rect(1.38,.93,.14,.2,O,'#7a4a12',1.2,1).arr((1.45,1.16),(1.45,2.1),O,3).arr((1.45,.9),(1.45,.02),O,3).txt(.72,2.45,'$y=x^2$',c=B,fs=17,bg=True).txt(1.05,.35,'$y=0$',fs=16)
b=R_('$dx$ inside').rect(1.63,1.4,.14,.2,O,'#7a4a12',1.2,1).arr((1.61,1.5),(1.235,1.5),O,3).arr((1.79,1.5),(1.99,1.5),O,3).txt(.62,1.62,'$x=\\sqrt{y}$',c=B,fs=17,bg=True).txt(2.42,1.62,'$x=2$',fs=16)
fig(5,'both','Move the square until it bumps into the edge.',[a,b],w=10,h=5)
lo=lambda x:.35*(x-1.2)**2+.4; hi=lambda x:2.7+.45*sin(1.9*x); X=linspace(.4,3,60)
p=P((0,3.6),(0,3.7),'type I: inner $dy$',eq=True,xt=[],yt=[]).poly([(x,lo(x)) for x in X]+[(x,hi(x)) for x in X[::-1]],fc='#cfe2f3',ec=None).f(lo,G,.4,3,lw=3).f(hi,R,.4,3,lw=3).seg((.4,lo(.4)),(.4,hi(.4)),D,1.4).seg((3,lo(3)),(3,hi(3)),D,1.4).arr((1.7,lo(1.7)),(1.7,hi(1.7)),B,3).txt(2.5,.45,'lower',c=G,fs=14).txt(2.1,3.05,'upper',c=R,fs=14)
l=lambda y:.5+.35*sin(1.7*y); r=lambda y:2.4+.3*y-.1*(y-1.6)**2; Y=linspace(.4,3.1,60)
q=P((0,3.7),(0,3.7),'type II: inner $dx$',eq=True,xt=[],yt=[]).poly([(l(y),y) for y in Y]+[(r(y),y) for y in Y[::-1]],fc='#cfe2f3',ec=None).par(l,lambda t:t,.4,3.1,G,3).par(r,lambda t:t,.4,3.1,R,3).seg((l(.4),.4),(r(.4),.4),D,1.4).seg((l(3.1),3.1),(r(3.1),3.1),D,1.4).arr((l(1.7),1.7),(r(1.7),1.7),B,3).txt(.42,2.45,'left',c=G,fs=14,bg=False).txt(3.2,1.05,'right',c=R,fs=14)
fig(6,'arrows','Where the arrow enters and leaves: the inner bounds.',[p,q],w=9.4,h=4.7)
u=lambda x:2.5+.5*cos(pi*x); v=lambda x:1-x/2; X=linspace(0,2,80)
m=P((-.3,2.6),(-.45,3.6),None,xt=[1,2],yt=[1,2,3]).poly([(x,v(x)) for x in X]+[(x,u(x)) for x in X[::-1]],fc='#cfe2f3',ec=None).f(v,G,0,2,3).f(u,R,0,2,3).seg((2,0),(2,3),D,1.6)
for x in(0,1,2): m.pt(x,u(x),None,c=R,ms=8).pt(x,v(x),None,c=G,ms=8)
fig(7,'match','Which formulas belong to the edges? Test the marked points.',[m],w=6,h=5)
def Z(t,k):
    X=linspace(0,9,90); p=P((-.6,10),(-.4,3.7),t,xt=[3,6,9],yt=[1,2,3]).poly([(0,3)]+[(x,sqrt(x)) for x in X],fc='#cfe2f3',ec=None).f(sqrt,B,0,9,lw=3).seg((0,3),(9,3),K,2.4).txt(6.2,2.05,'$y=\\sqrt{x}$',c=B,fs=15)
    for u in(1,2,3,4,5,6,7) if k else(.6,1,1.4,1.8,2.2,2.6): p.seg((u,sqrt(u)),(u,3),O,2.2) if k else p.seg((0,u),(u*u,u),O,2.2)
    return p
fig(8,'switch','The same region: left $dy$ inside, right $dx$ inside.',[Z('vertical',1),Z('horizontal',0)],w=10,h=3.7)
a=P((-.5,5.9),(-.9,7),'line from $(1,6)$ to $(5,0)$',xt=[1,5],yt=[2,4,6]).poly([(1,0),(5,0),(1,6)],fc='#cfe2f3',ec=None).seg((1,6),(5,0),B,3).seg((1,0),(1,6),K,2.4).seg((1,0),(5,0),K,2.4).arr((1,2.4),(3.38,2.4),O,3.2).txt(4.65,3.3,'$x=5-\\frac{2}{3}y$',c=B,fs=16)
b=P((-.4,3.8),(-.4,2.75),'rectangle and triangle',xt=[1,2,3],yt=[1,2]).poly([(0,0),(1,0),(1,2),(0,2)],fc='#cfe2f3',ec=None).poly([(1,0),(3,2),(1,2)],fc='#dcead2',ec=None).seg((1,0),(3,2),B,3).seg((0,0),(0,2),K,2.4).seg((0,0),(1,0),K,2.4).seg((0,2),(3,2),K,2.4).dash((1,0),(1,2)).arr((0,1.2),(2.18,1.2),O,3.2).txt(2.95,.95,'$x=y+1$',c=B,fs=16)
c=P((-.4,5.7),(-2.6,2.7),'center $(3,0)$, radius 2',eq=True,xt=[],yt=[-2,2]).par(lambda t:3+2*cos(t),lambda t:2*sin(t),0,2*pi,B,3).arr((3-sqrt(3),1),(3+sqrt(3),1),O,3.2).pt(3,0,None,ms=7).txt(.72,-.38,'1',fs=13).txt(3,-.42,'3',fs=13).txt(5.28,-.38,'5',fs=13)
fig(9,'shapes','A horizontal arrow in three regions.',[a,b,c],w=13,h=4.6)
