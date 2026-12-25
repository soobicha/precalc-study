from math import *
f=lambda x:1.6+.9*sin(.75*x)+.12*x
p=P((0,7.6),(-.7,4),None,xt=[(.8,'$a$'),(4.6,'$x$')],yt=[]).area(f,.8,4.6,B).rect(4.6,0,.38,f(4.6),'#f6c79c',O,1.4).f(f,B,.3,7.1,lw=3).seg((4.6,0),(4.6,f(4.6)),R,3).txt(2.6,1.1,'area $g(x)$',c=B,fs=17).txt(6.1,.85,'new strip:\nheight $f(x)$',c=O,fs=14)
fig(1,'idea','The edge moves to the right. Every new strip has the height $f(x)$.',[p],w=6.8,h=3.5)
def lin(q): return q.seg((0,2),(2,4),B,3.2).seg((2,4),(4,4),B,3.2).seg((4,4),(6,0),B,3.2).seg((6,0),(8,-2),B,3.2)
a=P((0,8.9),(-2.6,5),None,step=1,ystep=1).poly([(0,0),(2,0),(2,4),(0,2)],'#cfe2f5',B,0).poly([(2,0),(4,0),(4,4),(2,4)],'#dcefdc',G,0).poly([(4,0),(6,0),(4,4)],'#fbe3cd',O,0).poly([(6,0),(8,0),(8,-2)],'#f9dcd8',R,0)
fig(2,'graph','Four regions: 6, 8, 4 and, below the axis, $-2$.',[lin(a).txt(1.1,1.4,'6',fs=18,c=B).txt(3,2,'8',fs=18,c=G).txt(4.65,1.2,'4',fs=18,c=O).txt(7.45,-.65,'$-2$',fs=16,c=R)],w=6.8,h=4.2)
s=P((0,8),(-1,5),axes=False).poly([(0,0),(3,0),(3,3.3),(0,2.6)],'#cfe2f5',B,0).poly([(3,0),(5,0),(5,3.8),(3,3.3)],'#f6c79c',O,1.6).f(lambda x:2.6+.2*x+.008*x*x,B,0,7.4,lw=3).seg((0,0),(7.6,0),K,1.8).seg((3,0),(3,3.27),R,3).txt(3,-.5,'$x$',fs=16).txt(5,-.5,'$x+h$',fs=16).txt(1.4,1.2,'$g(x)$',c=B,fs=17).txt(4,.6,'$h$',c=O,fs=16).txt(4.05,1.9,'$f(x)$',c=R,fs=16).arr((3.55,1.9),(3.1,1.9),R,1.6)
fig(3,'strip','The strip has the area $f(x)\\cdot h$, almost exactly.',[s],w=6.4,h=3.3)
g=lambda x:sqrt(4+x)
e=P((0,6.6),(-1.3,4.2),None,xt=[(1,'1')],yt=[]).area(g,1,4,B).rect(4,0,.7,g(4),'#f6c79c',O,1.4).f(g,B,0,6.2,lw=3).seg((4,0),(4,g(4)),R,3).txt(4,-.4,'$u=x^2$',c=R,fs=15).txt(5.75,1.35,"height $f(u)$\ntimes speed $u'$",c=O,fs=14).arr((4,-.95),(5.4,-.95),R,2.2).txt(5.75,-.95,"$u'=2x$",c=R,fs=14,ha='left').txt(2.5,1.1,'area',c=B,fs=16)
fig(4,'edge','The growth of the area is height times speed of the edge.',[e],w=6.8,h=3.6)
q=P((-4.7,6.9),(-2.7,7),None,step=1,ystep=1).poly([(-3,0),(-1,0),(-1,3),(-3,3)],'#cfe2f5',B,0).poly([(-1,0),(2,0),(2,6),(-1,3)],'#dcefdc',G,0).poly([(2,0),(5,0),(2,6)],'#fbe3cd',O,0).seg((-4,3),(-1,3),B,3.2).seg((-1,3),(2,6),B,3.2).seg((2,6),(5,0),B,3.2).seg((5,0),(6,-2),B,3.2).dash((-3,-1.6),(-3,6.2),G).txt(-3,-2.15,'start $-3$',c=G,fs=15).txt(-2,1.4,'6',fs=18,c=B).txt(.75,1.9,'13.5',fs=17,c=G).txt(2.95,1.5,'9',fs=18,c=O)
fig(0,'start','Counting begins at $-3$. The pieces are 6, 13.5 and 9.',[q],w=7.2,h=4.2)
f2=lambda t:.42*t*t
z=P((0,7.2),(-1.1,6.6),axes=False).rect(2,0,1.7,f2(2),'#dcefdc',G,1.6).rect(2,0,1.7,f2(3.7),'none',O,2.4).f(f2,B,.4,3.95,lw=3.2).seg((.2,0),(5.4,0),K,1.8).txt(2,-.55,'$2$',fs=16).txt(3.75,-.55,'$2+h$',fs=16).txt(2.85,.75,'low',c=G,fs=16).txt(4.95,f2(2),'height $f(2)$',c=G,fs=15).seg((3.7,f2(2)),(4.1,f2(2)),G,1.4,'--').txt(5.15,f2(3.7),'height $f(2+h)$',c=O,fs=15).seg((3.7,f2(3.7)),(4.1,f2(3.7)),O,1.4,'--').txt(2.6,4.6,'high',c=O,fs=16)
fig(0,'squeeze','The strip under the curve lies between two rectangles.',[z],w=6.6,h=3.8)
def G6(x): return 2*x+x*x/2 if x<2 else 6+4*(x-2) if x<4 else 14+4*(x-4)-(x-4)**2 if x<6 else 18-(x-6)**2/2
w=P((0,10.4),(-19,20),None,step=2,ystep=6,yl='')if 0 else P((0,10.6),(-19.5,20.5),None,step=2,ystep=6)
for d,c,t in ((0,B,'start 0'),(6,G,'start 2'),(18,O,'start 6')):
    w=w.f(lambda x,d=d:G6(x)-d,c,0,8,lw=3).pt(3,10-d,'',c=c,ms=8).seg((2,6-d),(4.0,14-d),R,2,'--').txt(9.2,16-d-(4 if d==18 else 0),t,c=c,fs=15)
fig(0,'parallel','Another start moves the graph. At $x=3$ all three have the slope 4.',[w.dash((3,-19),(3,18.5),D)],w=6.8,h=4.6)
n_=[4,7,5,9,6]; u=P((.2,5.9),(0,35),'new cases on each day',step=1,ystep=10,yt=[]); v=P((.2,5.9),(0,35),'all cases so far',step=1,ystep=10,yt=[]); s_=0
for i,k in enumerate(n_,1):
    u=u.rect(i-.35,0,.7,k,'#f6c79c',O,1.5).txt(i,k+1.6,str(k),c=O,fs=15); v=v.rect(i-.35,0,.7,s_,'#cfe2f5',B,1.2).rect(i-.35,s_,.7,k,'#f6c79c',O,1.5).txt(i,s_+k+1.6,str(s_+k),c=B,fs=15); s_+=k
fig(0,'running','Adding gives the total. Subtracting neighbors gives the new cases back.',[u,v],w=8.6,h=3.5)
