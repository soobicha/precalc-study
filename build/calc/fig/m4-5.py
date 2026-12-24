from numpy import *
f=lambda x,y:2+.35*x*x-.12*(y-1.5)**2+.15*x*y-.4*x
s=S3((0,2),(0,3),(0,3.2),None,ticks=False,view=(-62,24),scale=(.8,1.1,.85)).surf(f,n=24,al=.45); X=linspace(0,2,30)
for y,al in((1.55,.9),(1.7,.9)): s.face3([(0,y,0),(2,y,0)]+[(x,y,f(x,y)) for x in X[::-1]],fc=O,ec='#a85708',lw=1.2,al=al)
s.t3(1,1.5,.95,'area',c=K,fs=14).t3(2.22,1.72,-.02,'$dy$',c=O,fs=17)
fig(1,'slices','One slice: area times thickness $dy$.',[s],w=6.6,h=5)
lo=lambda x:.35*(x-1.2)**2+.4; hi=lambda x:2.7+.45*sin(1.9*x); X=linspace(.4,3,60)
p=P((0,3.6),(0,3.7),'inner $dy$',eq=True,xt=[],yt=[]).poly([(x,lo(x)) for x in X]+[(x,hi(x)) for x in X[::-1]],fc='#cfe2f3',ec=None).f(lo,G,.4,3,lw=3).f(hi,R,.4,3,lw=3).seg((.4,lo(.4)),(.4,hi(.4)),D,1.4).seg((3,lo(3)),(3,hi(3)),D,1.4).arr((1.7,lo(1.7)),(1.7,hi(1.7)),B,3).txt(2.5,.45,'lower',c=G,fs=14).txt(2.1,3.05,'upper',c=R,fs=14)
l=lambda y:.5+.35*sin(1.7*y); r=lambda y:2.4+.3*y-.1*(y-1.6)**2; Y=linspace(.4,3.1,60)
q=P((0,3.7),(0,3.7),'inner $dx$',eq=True,xt=[],yt=[]).poly([(l(y),y) for y in Y]+[(r(y),y) for y in Y[::-1]],fc='#cfe2f3',ec=None).par(l,lambda t:t,.4,3.1,G,3).par(r,lambda t:t,.4,3.1,R,3).seg((l(.4),.4),(r(.4),.4),D,1.4).seg((l(3.1),3.1),(r(3.1),3.1),D,1.4).arr((l(1.7),1.7),(r(1.7),1.7),B,3).txt(.42,2.45,'left',c=G,fs=14,bg=False).txt(3.2,1.05,'right',c=R,fs=14)
fig(2,'arrows','Where the arrow enters and leaves: the inner bounds.',[p,q],w=9.4,h=4.7)
def Z(t,k):
    X=linspace(0,9,90); p=P((-.6,10),(-.4,3.7),t,xt=[3,6,9],yt=[1,2,3]).poly([(0,3)]+[(x,sqrt(x)) for x in X],fc='#cfe2f3',ec=None).f(sqrt,B,0,9,lw=3).seg((0,3),(9,3),K,2.4).txt(6.2,2.05,'$y=\\sqrt{x}$',c=B,fs=15)
    for u in(1,2,3,4,5,6,7) if k else(.6,1,1.4,1.8,2.2,2.6): p.seg((u,sqrt(u)),(u,3),O,2.2) if k else p.seg((0,u),(u*u,u),O,2.2)
    return p
fig(3,'switch','The same region: left $dy$ inside, right $dx$ inside.',[Z('vertical',1),Z('horizontal',0)],w=10,h=3.7)
