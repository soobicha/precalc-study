from math import *
f=lambda x:1.7+.55*sin(1.1*x)+.12*x
fig(1,'cut','From $a$ to $b$ plus from $b$ to $c$ is from $a$ to $c$.',[P((0,8),(-.8,4),None,xt=[(1,'$a$'),(4,'$b$'),(6.6,'$c$')],yt=[]).area(f,1,4,B).area(f,4,6.6,G).f(f,K,.5,7.3,lw=3).seg((4,0),(4,f(4)),O,2.8).txt(2.4,.8,r'$\int_a^b$',c=B,fs=20).txt(5.3,.8,r'$\int_b^c$',c=G,fs=20)],w=6.8,h=3.4)
hc=lambda x:-sqrt(max(0,4-(x+2)**2))
fig(2,'graph','A half circle, two large triangles and a small one.',[P((-4.7,8),(-2.7,3.9),None,step=1,yt=[(1,'1'),(2,'2'),(3,'3')],eq=1).area(hc,-4,0,R).poly([(0,0),(3,3),(3,0)],'#cfe2f5',B,0).poly([(3,0),(3,3),(6,0)],'#dcefdc',G,0).poly([(6,0),(7,0),(7,-1)],'#f9dcd8',R,0).f(hc,B,-4,0,lw=3,n=600).seg((0,0),(3,3),B,3).seg((3,3),(7,-1),B,3).txt(-2,-1.1,r'$-2\pi$',c=R,fs=17).txt(2.1,.9,'4.5',c=B,fs=16).txt(3.95,.9,'4.5',c=G,fs=16).txt(7.1,-1.4,'$-0.5$',c=R,fs=14)],w=7.4,h=4.4)
g=lambda x:1.9+.35*sin(x)
def tp(t,c,a,b,sg): return P((0,6),(-1.3,3.4),t,xt=[(1,'2'),(5,'7')],yt=[]).area(g,1,5,c).f(g,K,.5,5.5,lw=3).arr(a,b,c,3).txt(3,.95,sg,c=c,fs=22)
fig(3,'turn','The same region, walked in two directions.',[tp(r'$\int_2^7f(x)\,dx$',B,(1,-.95),(5,-.95),'$+A$'),tp(r'$\int_7^2f(x)\,dx$',R,(5,-.95),(1,-.95),'$-A$')],w=8,h=3.3)
q=P((0,9.4),(-1.6,2),axes=False).seg((.5,0),(9,0),K,2)
for a in (1,3,8): q.seg((a,-.15),(a,.15),K,2.4).txt(a,-.55,str(a),fs=17)
q.arr((1,.6),(3,.6),B,2.6,both=1).txt(2,1.05,'4',c=B,fs=18).arr((3,.6),(8,.6),O,2.6,both=1).txt(5.5,1.05,'$10-4=6$',c=O,fs=18).arr((1,-1.1),(8,-1.1),G,2.6,both=1).txt(4.5,-1.5,'10',c=G,fs=18)
fig(4,'line','The missing piece is the whole minus the known piece.',[q],w=7,h=2.7)
fig(5,'both','The right edge adds area, the left edge takes some away.',[P((0,6),(-.9,3.2),None,xt=[(1.6,'$x$'),(4,'$x^2$')],yt=[]).area(g,1.6,4,B).rect(1.6,0,.22,g(1.6),'#f9dcd8',R,1.2).rect(4,0,.75,g(4),'#dcefdc',G,1.2).f(g,K,.5,5.6,lw=3).txt(2.9,.9,'$F(x)$',c=B,fs=18).arr((1.45,-.62),(1.95,-.62),R,2.2).arr((4,-.62),(4.9,-.62),G,2.2).txt(1.15,1.0,'lost',c=R,fs=14).txt(5.25,1.0,'gained',c=G,fs=14)],w=6.6,h=3.4)
