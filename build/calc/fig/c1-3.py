f=lambda x:(np.sqrt(x+5)-3)/(x-4)
X=[3.9,3.99,3.999,4.001,4.01,4.1]
p=P((3.86,4.14),(.1658,.1676),'the same points on the graph',xt=[3.9,4,4.1],yt=[.166,.1665,.167,.1675],yl='f(x)').f(f,B,a=3.86,b=3.9995).f(f,B,a=4.0005,b=4.14).dash((3.86,1/6),(4,1/6),R).txt(3.885,.16674,'1/6',c=R)
for v in X: p.pt(v,f(v),c=K)
p.hole(4,1/6,c=R)
fig(1,'zoom','Inputs that close in on 4 give outputs that close in on 0.1666…, which is $\\frac{1}{6}$.',
 [table([['$x$','$f(x)$'],['3.9','0.16713'],['3.99','0.16671'],['3.999','0.16667'],['4','undefined'],['4.001','0.16666'],['4.01','0.16662'],['4.1','0.16621']],hl={(3,1):R,(5,1):R}),p],w=11,h=4.4,wr=[1,1.5])
def nl(t,pts,note,c):
    q=P((0,8.4),(-1,1.3),axes=False).arr((0,0),(8.4,0),K,1.4).txt(0,.95,t,ha='left',c=c).txt(8.4,.95,note,ha='right',c=D)
    for v in range(1,8): q.seg((v,-.12),(v,.12),K,1.2).txt(v,-.5,str(v),fs=11.5)
    for v in pts: q.pt(v,0,c=c)
    return q.seg((4,-.3),(4,.3),R,2.5)
z=P((3.8,4.2),(-1,1.3),axes=False).arr((3.8,0),(4.2,0),K,1.4).txt(3.8,.95,'good',ha='left',c=G).txt(4.2,.95,'both sides, ten times closer each time (zoomed in)',ha='right',c=D).seg((4,-.3),(4,.3),R,2.5)
for v,l in((3.9,'3.9'),(3.99,'3.99'),(4.01,'4.01'),(4.1,'4.1'),(3.999,''),(4.001,'')): z.pt(v,0,c=G).txt(v,-.5,l,fs=11.5,ha='right' if v==3.99 else 'left' if v==4.01 else 'center')
o=P((3.8,4.2),(-1,1.3),axes=False).arr((3.8,0),(4.2,0),K,1.4).txt(3.8,.95,'one side only',ha='left',c=O).txt(4.2,.95,'says nothing about the right side',ha='right',c=D).seg((4,-.3),(4,.3),R,2.5)
for v,l in((3.9,'3.9'),(3.99,'3.99'),(3.999,'')): o.pt(v,0,c=O).txt(v,-.5,l,fs=11.5)
fig(2,'choose','Which inputs for a limit at 4? The red mark is the target. Only the first choice comes close from both sides.',[z,nl('too coarse',(1,2,3,5,6,7),'steps of 1 never get close',O),o],cols=1,w=8.6,h=4.6,hs=.15)
k=lambda x:(2.**x-1)/x
fig(3,'k','$k(x)=\\frac{2^x-1}{x}$ near 0. The outputs on the two sides close in on about 0.693.',
 [P((-.55,.55),(.56,.86),xl='x',yl='k(x)',step=.1,ystep=.05).f(k,B,a=-.55,b=-.012).f(k,B,a=.012,b=.55).hole(0,np.log(2),c=R).txt(.03,.675,'0.693…',c=R,ha='left').pt(-.1,k(-.1),c=K).pt(.1,k(.1),c=K).txt(-.12,.7,'(−0.1, 0.670)',ha='right').txt(.13,.71,'(0.1, 0.718)',ha='left')],w=8,h=4.2)
b=lambda t:P((-.5,4.5),(-.5,8),t,xt=[(2,'a')],yt=[2,5])
L1=lambda q:q.f(lambda x:2-.45*(2-x),B,a=-.5,b=1.9,lw=2.6)
fig(4,'ends','The three endings of a table, as graphs. The left side is the same each time.',
 [L1(b('both head for 2')).f(lambda x:2+.6*(x-2),R,a=2.1,b=4.5,lw=2.6).hole(2,2),L1(b('2 and 5')).f(lambda x:5+.5*(x-2),R,a=2.1,b=4.5,lw=2.6).hole(2,2,c=B).hole(2,5,c=R),L1(b('2 and unbounded')).f(lambda x:1+.9/(x-2),R,a=2.12,b=4.5,lw=2.6).hole(2,2,c=B).dash((2,-.5),(2,8))],h=3.8)
import math
qq=lambda x:(math.sqrt(x*x+16)-4)/x**2
p=P((-.4,8.6),(-.015,.17),xl='\\mathrm{distance}',yl='q',xt=[(i,'$10^{-%d}$'%i) for i in range(1,9)],yt=[.05,.1,(.125,'0.125'),.15]).dash((0,.125),(8.4,.125),R)
for i in range(1,9): p.pt(i,qq(10.**-i),c=B)
for i in np.arange(5.1,8.4,.1): p.pt(i,min(.169,qq(10.**-i)),c=L)
for i in range(1,9): p.pt(i,qq(10.**-i),c=B)
fig(5,'round','The same rule on a computer, closer and closer to 0. Up to $10^{-5}$ the outputs sit on 0.125. Then rounding takes over, and at $10^{-8}$ the answer is 0.',[p],w=8.6,h=4.2)
v=lambda x:3.65+.47*(x-5)+.012*(x-5)**3
fig(0,'steady','The outputs climb except for the moved dot at 5. So the limit at 5 lies between $f(4)=3.2$ and $f(6)=4.1$.',
 [P((0,8.4),(0,5.6),step=1,ystep=1,yl='f(x)').hband(3.17,4.13,'#e3efe3').f(v,B,a=1,b=4.93).f(v,B,a=5.07,b=7.6).pt(3,v(3),c=K).pt(4,v(4),'(4, 3.2)',dx=10,dy=-12).pt(6,v(6),'(6, 4.1)',dx=8,dy=-12).pt(7,v(7),c=K).hole(5,3.65,c=B).pt(5,2.4,'(5, 2.4): the value',c=R,dx=10,dy=-2).txt(.12,3.72,'the limit is in this band',c=G,ha='left',fs=12)],w=7.6,h=4.4)
fig(0,'fooled','$y=\\sin(\\pi/x)$. The green inputs hit the wave only at height 0, the red ones never do. Neither list settles the question.',
 [P((0,.36),(-1.35,1.35),step=.1,yt=[-1,1]).f(lambda x:np.sin(np.pi/x),B,a=.03,b=.36,n=9000,lw=1.3).pt(.1,0,'0.1',c=G,dx=9,dy=11).pt(.05,0,c=G).pt(1/15,0,c=G).pt(.3,-.866,'(0.3, −0.866)',c=R,dx=-6,dy=-13).pt(.12,.866,'(0.12, 0.866)',c=R,dx=10,dy=10)],w=8.6,h=3.9)
