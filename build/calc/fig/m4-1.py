from numpy import *
f=lambda x,y:1.5+.45*sin(1.3*x)+.3*y; r=lambda t:(t,.9*sin(1.1*t)+.2*t)
s=S3((-2,2),(-2,2),(0,3.4),None,ticks=False,view=(-62,24)).surf(f,n=24,al=.3); T=linspace(-1.8,1.8,37)
for i in range(36):
    (a,b),(c,d)=r(T[i]),r(T[i+1]); hot=i in(23,24); s.face3([(a,b,0),(c,d,0),(c,d,f(c,d)),(a,b,f(a,b))],fc=O if hot else '#9cc3e6',ec=O if hot else 'none',lw=.8,al=.95 if hot else .75)
s.cur(lambda t:(*r(t),0),-1.8,1.8,K,3,lift=6).cur(lambda t:(*r(t),f(*r(t))),-1.8,1.8,B,3,lift=6); m=r(.6); s.t3(m[0]+.16,m[1],f(*m)/2,'$f$',c=K,fs=18).t3(m[0]+.1,m[1]-.35,-.12,'$ds$',c=O,fs=17).t3(-1.9,r(-1.8)[1]-.35,0,'$C$',fs=17)
fig(1,'curtain','Area of one strip: $f\\cdot ds$.',[s],w=7,h=5)
g=lambda x:.35*x*x+.4; a,b=1.2,2.6
p=P((0,3.6),(0,3.4),None,eq=True,axes=False).f(g,B,.3,2.95,lw=3).seg((a,g(a)),(b,g(a)),K,2.4).seg((b,g(a)),(b,g(b)),K,2.4).seg((a,g(a)),(b,g(b)),R,3.4).txt(1.9,g(a)-.24,'$dx$',fs=18).txt(2.88,1.85,'$dy$',fs=18).txt(1.55,2.05,'$ds$',c=R,fs=19).poly([(b,g(a)),(b-.17,g(a)),(b-.17,g(a)+.17),(b,g(a)+.17)],fc='white',z=5)
fig(2,'triangle','$ds^2=dx^2+dy^2$',[p],w=5.4,h=4.8)
q=P((-.5,2.9),(-.4,2.7),None,eq=True,step=1).par(lambda t:2*cos(t),lambda t:2*sin(t),0,pi/2,B,3.4).seg((0,2),(0,0),G,3.4).seg((0,0),(2,0),R,3.4).arr((1.5,1.32),(1.41,1.42),B,3,ms=22).arr((0,1.05),(0,.95),G,3,ms=22).arr((.95,0),(1.05,0),R,3,ms=22).txt(1.72,1.6,'1',c=B,fs=17).txt(.22,1,'2',c=G,fs=17).txt(1,.24,'3',c=R,fs=17)
fig(3,'pieces','Three pieces, three integrals.',[q],w=5,h=4.4)
