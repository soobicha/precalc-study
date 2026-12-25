from numpy import *
def desc(g,x,a,n):
    o=[x]
    for _ in range(n): d=g(*o[-1]); o.append((o[-1][0]-a*d[0],o[-1][1]-a*d[1]))
    return o
def pth(p,q,c=R,ms=5):
    for i,j in zip(q[:-1],q[1:]): p.seg(i,j,c,2.4)
    for i in q[:-1]: p.pt(*i,None,c=c,ms=ms)
    return p.pt(*q[0],None,c=K,ms=8).pt(*q[-1],None,c=O,ms=8)
f=lambda x,y:.5*x*x+1.2*y*y+.5*x*y; g=lambda x,y:(x+.5*y,2.4*y+.5*x)
fig(0,'path','Start black, end orange. The steps get shorter by themselves.',[pth(cmap(P((-3.4,3),(-2.4,2.4),None,eq=True,xt=[],yt=[]),f,[.1,.5,1.2,2.2,3.5,5,7],lab=False),desc(g,(-3,2.1),.18,16))],w=7,h=5)
u=P((-9.4,6),(-34,46),None,xt=[-8,-2,4],ystep=20).band(-8,4,c='#fbe3c4',al=.75).f(lambda x:x**3-12*x+2,B,-4.4,4.95,lw=3).dash((-8,18),(4,18),D).pt(-2,18,'18',c=R,dx=-6,dy=12).pt(4,18,None,c=K).arr((-2,-24),(4,-24),K,1.6,both=True).arr((-2,-24),(-8,-24),K,1.6,both=True).txt(1,-29.5,'6',fs=15,ha='center').txt(-5,-29.5,'6',fs=15,ha='center')
gg=lambda x,y:2*exp(-((x+.9)**2+(y+.2)**2))+2.9*exp(-((x-1.7)**2+(y-.7)**2)*1.1)
c=cmap(P((-2.6,3),(-2,2.4),None,eq=True,axes=False),gg,[.3,.7,1.1,1.5,1.8,2.2,2.6],'#8fa3b8',lab=False,lw=1.7).par(lambda t:-.9+.95*cos(t),lambda t:-.2+.95*sin(t),0,2*pi,R,2.6).pt(-.9,-.2,None,c=R).seg((-.9,-.2),(-.9+.95*cos(.9),-.2-.95*sin(.9)),R,2).txt(-.36,-.62,'$r$',c=R,fs=16).pt(1.7,.7,None,c=K).txt(1.7,-.75,'a higher peak',c=K,fs=15,bg=True)
fig(0,'ball','Inside the band, and inside the circle, nothing is higher than the center.',[u,c],w=12,h=4.8,ws=.1)
a=P((-1.2,4),(-.8,3.9),'a jump',step=1,ystep=1).f(lambda x:x/2,B,-1.1,3.8,lw=3).hole(1,.5,None,c=B).pt(1,3,None,c=R)
b=P((-1.2,5.4),(-.8,4.9),'a corner',step=1,ystep=1).f(lambda x:4-abs(x-2),B,-1.1,5.2,lw=3).pt(2,4,None,c=R).txt(-.62,3.3,'slope 1',c=D,fs=14,ha='center').txt(3.85,3.3,'slope $-1$',c=D,fs=14,ha='center')
d=P((-.8,6.4),(-.8,5.9),'the border',step=1,ystep=1).f(lambda x:x,B,0,5,lw=3).dash((5,0),(5,5),D).pt(0,0,None,c=B).pt(5,5,None,c=R)
fig(0,'rough','Red: the highest point nearby. In none of these places is the slope 0.',[a,b,d],w=12.4,h=4,ws=.16)
def Q_(t,A,B_,C): return S3((-1.3,1.3),(-1.3,1.3),(-3.6,7.4),t,ticks=False,box=False,view=(-16,30)).surf(lambda x,y:A*x*x+2*B_*x*y+C*y*y,n=30,al=.88).cur(lambda t:(t,-t,(A-2*B_+C)*t*t),-1.3,1.3,R,3.6,lift=8)
fig(0,'forms','$AC-B^2$ positive, negative, zero. Red: the cut along $y=-x$.',[Q_('$x^2+xy+y^2$',1,.5,1),Q_('$x^2+4xy+y^2$',1,2,1),Q_('$x^2+2xy+y^2$',1,1,1)],w=12,h=4,ws=.02)
q1=P((-5.2,1.9),(-1.9,6.6),'$x^2+4x+3$',step=1,ystep=2).area(lambda x:x*x+4*x+3,-3,-1,R).f(lambda x:x*x+4*x+3,B,-4.75,.75,lw=3).pt(-3,0,None,c=R).pt(-1,0,None,c=R).txt(-2,-1.45,'negative',c=R,fs=15,ha='center')
q2=P((-4.2,2.4),(-1.9,6.6),'$x^2+2x+3$',step=1,ystep=2).f(lambda x:x*x+2*x+3,B,-3,1.05,lw=3).txt(-.2,-1.2,'never negative',c=G,fs=15,ha='center')
fig(0,'roots','Left: two crossings, both signs. Right: no crossing, one sign.',[q1,q2],w=11,h=4.4,ws=.14)
V=lambda x,y:x*y*(3-x-y)
m=cmap(P((-.6,3.7),(-.6,3.6),None,eq=True,step=1,ystep=1).poly([(0,0),(3,0),(0,3)],'#e3edf7'),V,[-3,-1.6,-.7,-.25,.2,.45,.7,.9],'#7f97b3',lab=False,lw=1.6).seg((0,3),(3,0),K,2.2).seg((0,0),(3,0),K,2.2).seg((0,0),(0,3),K,2.2)
m.pt(1,1,'1',c=R,dx=7,dy=7).pt(0,0,None,c=O).pt(3,0,None,c=O).pt(0,3,None,c=O).txt(2.72,1.75,'border: volume 0',c=K,fs=15,bg=True).txt(1.95,2.75,'orange: saddles',c=O,fs=15,bg=True)
fig(0,'box','Contour lines of $V=xy(3-x-y)$. Only the triangle gives real boxes.',[m],w=7,h=6)
G_=lambda x:x**4/4-x**3/3-x*x; dG=lambda x:x**3-x*x-2*x
s=P((-2.4,3.2),(-3.2,2.4),None,step=1,ystep=1).f(G_,B,-1.98,2.9,lw=2.8)
for x0,c0 in((.5,R),(-.5,O)):
    x=x0
    for n in range(9):
        y=x-.2*dG(x); s.seg((x,G_(x)),(y,G_(y)),c0,2).pt(x,G_(x),None,c=c0,ms=6); x=y
s.txt(1.2,.75,'start $0.5$',c=R,fs=15).txt(-1.75,.75,'start $-0.5$',c=O,fs=15,bg=True).txt(2.0,-3.0,'deep valley',c=D,fs=14,ha='center').txt(-1.1,-.95,'shallow valley',c=D,fs=14,ha='center')
fig(0,'starts','The same method and the same step size. Only the start is different.',[s],w=7.6,h=4.8)
A=lambda t,x=(-2,2),y=(-1.6,1.6):P(x,y,t,eq=True,axes=False)
h=lambda x,y:x**4-2*x*x+y*y; dh=lambda x,y:(4*x**3-4*x,2*y)
a=cmap(A('two valleys'),h,[-.9,-.6,-.3,0,.4,1,2,4],lab=False); pth(a,desc(dh,(.25,1.4),.06,25)); pth(a,desc(dh,(-.25,1.4),.06,25),c=B)
b=pth(cmap(A('a narrow valley',(-3.2,1.2),(-1.76,1.76)),lambda x,y:.5*x*x+6*y*y,[.05,.4,1.2,2.6,4.6,7.5],lab=False),desc(lambda x,y:(x,12*y),(-3,.9),.155,22))
c=pth(cmap(A('near a saddle'),lambda x,y:x*x-y*y,[-2,-1.2,-.6,-.2,0,.2,.6,1.2,2],lab=False),desc(lambda x,y:(2*x,-2*y),(1.7,.03),.1,21))
fig(0,'trouble','Two starts, two ends. A zigzag. Short steps near the saddle.',[a,b,c],w=13,h=4)
w=P((-.12,1.18),(-.3,3.1),None,step=.5,ystep=1).f(exp,B,0,1,lw=4); p_=(0.,0.); L_={}
for n in range(51):
    L_[n]=p_; a_,b_=p_; p_=(a_-(a_+b_/2-(e-1)),b_-(a_/2+b_/3-1))
for n,cc,yy in((1,D,.0),(2,G,.0),(10,O,.0),(50,R,.0)):
    a_,b_=L_[n]; w.f(lambda x,a_=a_,b_=b_:a_+b_*x,cc,0,1,lw=2.2 if n<50 else 2.8,ls='-')
w.txt(.17,2.08,'step 1',c=D,fs=14,bg=True).txt(.05,.68,'step 50',c=R,fs=14,ha='left').txt(.86,1.72,'step 2',c=G,fs=14,ha='left').txt(.33,1.75,'step 10',c=O,fs=14,ha='left',bg=True).txt(.9,2.72,'$e^x$',c=B,fs=17,ha='right')
fig(0,'expfit','The lines after 1, 2, 10 and 50 steps. The last one hugs the curve.',[w],w=7.6,h=5)
