from numpy import *
def D_(t,k):
    p=P((-1.9,2.3),(-1.6,1.8),t,eq=True,axes=False).par(lambda t:1.3*cos(t),lambda t:sin(t),0,2*pi,K,3); F=array((.8,.45))
    for a in linspace(0,2*pi,9)[:-1]+.2:
        z=array((1.3*cos(a),sin(a))); T=array((-1.3*sin(a),cos(a))); T/=linalg.norm(T); N=array((T[1],-T[0])); u=T if k else N; p.arr(tuple(z),tuple(z+F*.8),'#b9c3cc',2).arr(tuple(z),tuple(z+u*(F@u)*.8),B if k else R,3)
    return p
fig(1,'both','Gray: the field. Colored: the part that counts.',[D_('along: work',1),D_('across: flux',0)],w=10,h=4.4)
p=P((-.6,5.2),(-.5,3.6),None,eq=True,axes=False).seg((1,-.3),(1,3.4),K,2).seg((1,.8),(1,2.4),R,5).poly([(1,.8),(3.2,1.7),(3.2,3.3),(1,2.4)],fc='#cfe2f3',ec=B,al=.8).arr((1,1.6),(3.2,2.5),B,3.2,t='$F$',at=1,dx=14,dy=6).arr((1,1.6),(3.2,1.6),R,3,t='$F\\cdot\\hat{n}$',at=1,dx=24,dy=-4).txt(.62,1.6,'$ds$',c=R,fs=18).txt(1.0,-.42,'curve',fs=13)
fig(2,'flux','Area of the slanted box: base $ds$ times height $F\\cdot\\hat{n}$.',[p],w=6,h=4.6)
X=lambda t:1.7*cos(t)+.25*cos(2*t); Y=lambda t:1.15*sin(t)-.2*sin(2*t); q=P((-2.7,3.3),(-2.1,2.2),None,eq=True,axes=False).par(X,Y,0,2*pi,K,3)
for t in(.35,2.1,4.2):
    T=array((-1.7*sin(t)-.5*sin(2*t),1.15*cos(t)-.4*cos(2*t)));T/=linalg.norm(T); z=array((X(t),Y(t))); N=array((T[1],-T[0])); q.arr(tuple(z),tuple(z+T*.95),B,3).arr(tuple(z),tuple(z+N*.8),R,3).pt(*z,None,ms=6)
q.txt(0,0,'the region is\non your left',fs=13,c='#6b7680')
fig(3,'turn','Blue: tangent. Red: outward normal.',[q],w=6,h=4.4)
