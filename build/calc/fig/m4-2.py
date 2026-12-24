from numpy import *
def Z(n):
    X=linspace(-2,2,n+1); p=P((-2.4,2.4),(-.4,4.4),'%d pieces'%n,eq=True,step=1).f(lambda x:x*x,'#9cc3e6',-2,2,lw=5)
    for a,b in zip(X[:-1],X[1:]): p.seg((a,a*a),(b,b*b),R,2.4)
    for a in X: p.pt(a,a*a,None,c=R,ms=5)
    return p
fig(1,'polygon','More pieces, a better length.',[Z(4),Z(10)],w=9.6,h=4.8)
f=lambda s:2.2+1.1*sin(1.3*s)+.4*cos(2.2*s); L_=5; X=linspace(0,L_,400); m=trapezoid(f(X),X)/L_
p=P((-.3,5.8),(0,4),None,xl='way',yl='f',xt=[],yt=[]).poly([(0,0)]+[(x,f(x)) for x in X]+[(L_,0)],fc='#9cc3e6',ec=None,al=.7).f(f,B,0,L_,lw=3).seg((0,m),(L_,m),R,2.6).seg((L_,0),(L_,m),R,2.6).seg((0,0),(0,m),R,2.6).txt(5.35,m+.25,'average',c=R,fs=14)
fig(2,'average','The curtain pulled flat. The red rectangle has the same area.',[p],w=6.8,h=3.8)
