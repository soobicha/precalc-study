from numpy import *
f=lambda x,y:6-x*x/2-y*y
X=lambda t:-2.6+1.5*t; Y=lambda t:-1.25+.42*(t-.4)**2; a=.7
p=cmap(P((-3,3.4),(-2.1,2.4),None,eq=True,xt=[],yt=[]),f,[1,2,3,4,5,5.7],lw=1.5).par(X,Y,0,3.3,K,2.6)
x0,y0=X(a),Y(a); g=(-x0,-2*y0); v=(1.5,.84*(a-.4)); n=hypot(*g)
p.arr((x0,y0),(x0+g[0]/n*1.25,y0+g[1]/n*1.25),R,3).arr((x0,y0),(x0+v[0]*.8,y0+v[1]*.8),B,3).pt(x0,y0,None).txt(x0+g[0]/n*1.25,y0+g[1]/n*1.25+.22,'$\\nabla f$',c=R,fs=17,bg=True).txt(x0+v[0]*.8+.1,y0+v[1]*.8-.3,"$\\vec g^{\\,\\prime}(t)$",c=B,fs=17,bg=True)
fig(0,'walk','The change of $f$ along the path is the dot product of the two arrows.',[p],w=7,h=5)
r=P((0,13.4),(-.3,4),None,axes=False)
for x,y,s_,c in((1.6,2.4,'time $t$',K),(6.7,2.4,'height $u$',B),(11.8,2.4,'temperature $T$',R)): r.rect(x-1.5,y-.6,3,1.2,fc='white',ec=c,lw=2).txt(x,y,s_,c=c,fs=15)
r.arr((3.15,2.4),(5.15,2.4),B,2.6).arr((8.25,2.4),(10.25,2.4),R,2.6).txt(4.15,3.45,'0.4 km per hour',c=B,fs=13).txt(9.25,3.45,'$-6.5$ degrees per km',c=R,fs=13).seg((1.6,1.75),(1.6,.75),O,2.4).seg((1.6,.75),(11.8,.75),O,2.4).arr((11.8,.75),(11.8,1.75),O,2.4).txt(6.7,.2,'$0.4\\cdot(-6.5)=-2.6$ degrees per hour',c=O,fs=15)
fig(0,'rates','Rates are multiplied along the chain.',[r],w=8.6,h=2.9)
m=P((0,13),(0,4.4),None,axes=False).rect(1.7,.25,9.2,3.6,fc='#fafafa',ec=O,lw=1.8).txt(6.3,4.12,'$h(t)=f(\\vec g(t))$',c=O,fs=17).rect(2.6,1.2,2.4,1.7,fc='#eef3f8',ec=B,lw=1.8).txt(3.8,2.05,'$\\vec g$',c=B,fs=21).rect(7.6,1.2,2.4,1.7,fc='#fdeeea',ec=R,lw=1.8).txt(8.8,2.05,'$f$',c=R,fs=21).arr((.7,2.05),(2.55,2.05),K).txt(.4,2.05,'$t$',fs=19).arr((5.05,2.5),(7.55,2.5),K).txt(6.3,2.8,'$x$',fs=17).arr((5.05,1.6),(7.55,1.6),K).txt(6.3,1.25,'$y$',fs=17).arr((10.05,2.05),(12,2.05),K).txt(12.5,2.05,'$h$',c=O,fs=19)
fig(0,'machine','From outside there is one input and one output.',[m],w=8.4,h=3.2)
n=P((0,15.6),(-.4,5.2),None,axes=False)
n.seg((.3,2.4),(3.6,2.4),K,1.6).arr((1.2,2.4),(2.4,2.4),O,4.2,ms=18).txt(1.8,2.95,'$dt$',c=O,fs=18).txt(1.95,1.6,'time $t$',c=D,fs=14).arr((3.9,2.4),(5.0,2.4),D,1.6)
n.arr((5.6,.6),(10.2,.6),K,1.4).arr((5.6,.6),(5.6,4.8),K,1.4).txt(10.35,.25,'$x$',fs=15).txt(5.3,4.75,'$y$',fs=15).arr((6.6,1.5),(9.0,1.5),R,3.6).arr((9.0,1.5),(9.0,3.3),G,3.6).arr((6.6,1.5),(9.0,3.3),O,2.4).pt(6.6,1.5,None).pt(9.0,3.3,None).txt(7.8,1.1,'$dx=\\frac{dx}{dt}\\,dt$',c=R,fs=15).txt(10.15,2.4,'$dy=\\frac{dy}{dt}\\,dt$',c=G,fs=15)
n.arr((10.6,3.7),(11.5,3.7),D,1.6).seg((11.7,2.4),(15.4,2.4),K,1.6).arr((11.9,2.4),(13.7,2.4),R,4.4,ms=18).arr((13.7,2.4),(15.1,2.4),G,4.4,ms=18).txt(12.75,3.0,'$\\frac{\\partial f}{\\partial x}\\,dx$',c=R,fs=16).txt(14.4,3.0,'$\\frac{\\partial f}{\\partial y}\\,dy$',c=G,fs=16).txt(13.5,1.6,'output of $f$',c=D,fs=14)
fig(0,'nudge','One push in $t$ moves $x$ and $y$. Both change the output, and the two pieces are added.',[n],w=10.4,h=3.8)
def tree(p,X,lab):
    for (x,s,c) in X: p.ell(x,2.8,.46,.46,fc='white',ec=c,lw=2).txt(x,2.8,s,c=c,fs=18)
    m=float(sum([q[0] for q in X]))/len(X)
    for x,y,s,c in((m,5,'$f$',R),(m,.6,'$t$',K)): p.ell(x,y,.46,.46,fc='white',ec=c,lw=2).txt(x,y,s,c=c,fs=18)
    for (x,s,c),(d1,d2,l1,l2) in zip(X,lab):
        u=(x-m)/3.2; p.seg((m+u*.75,4.62),(x-u*.35,3.27),c,2.4).seg((x-u*.35,2.33),(m+u*.75,.98),c,2.4).txt((m+x)/2+d1,3.98+(.32 if x!=m else 0),l1,c=c,fs=16).txt((m+x)/2+d2,1.62-(.32 if x!=m else 0),l2,c=c,fs=16)
    return p
pd=lambda v:'$\\frac{\\partial f}{\\partial %s}$'%v; od=lambda v:'$\\frac{d%s}{dt}$'%v
a_=tree(P((0,8),(0,5.6),'two variables',axes=False,eq=True),[(1.4,'$x$',B),(6.6,'$y$',G)],[(-.8,-.8,pd('x'),od('x')),(.8,.8,pd('y'),od('y'))])
b_=tree(P((0,10),(0,5.6),'three variables',axes=False,eq=True),[(1.2,'$x$',B),(5,'$y$',G),(8.8,'$z$',O)],[(-.9,-.9,pd('x'),od('x')),(.6,.55,pd('y'),od('y')),(.9,.9,pd('z'),od('z'))])
fig(0,'tree','Multiply along each way, then add all the ways.',[a_,b_],w=10.4,h=4.4,wr=[8,10])
S=[]
for ti,an,c,tx in(('$h$ goes up',48,G,'less than 90°'),('$h$ stays the same',0,K,'exactly 90°'),('$h$ goes down',-42,O,'more than 90°')):
    e=radians(an); q=P((-2.2,2.4),(-1.9,2.3),ti,eq=True,axes=False)
    for k in(-.8,.0,.8): q.par(lambda s:s,lambda s,k=k:k-.06*s*s,-2.1,2.3,B if k==0 else D,2 if k==0 else 1)
    q.arr((0,0),(0,1.55),R,3).arr((0,0),(1.75*cos(e),1.75*sin(e)),c,3.4).pt(0,0,None).txt(-.42,1.35,'$\\nabla f$',c=R,fs=16).txt(*{48:(1.62,1.5),0:(1.6,.48),-42:(1.8,-.8)}[an],"$\\vec g^{\\,\\prime}$",c=c,fs=16).txt(-.1,-1.65,tx,c=D,fs=13); S.append(q)
fig(0,'signs','The angle between the gradient and the velocity decides about the sign.',S,w=10.2,h=3.9)
X=lambda t:t**3; Y=lambda t:2*t
z=P((.3,4.1),(1.3,3.4),None,eq=True,xt=[1,2,3,4],yt=[2,3]).par(X,Y,.7,1.58,B,3)
z.arr((1,2),(2.5,3),R,3).seg((2.5,3),(3.375,3),O,4).pt(3.375,3,None).arr((1,2),(1.75,2.5),G,3.6).seg((1.75,2.5),(1.953,2.5),O,4).pt(1.953,2.5,None).pt(1,2,'$\\vec g(1)$',c=K,dx=10,dy=-12).txt(2.95,3.17,'gap 0.875',c=O,fs=14).txt(2.62,2.5,'gap 0.203',c=O,fs=14).txt(1.75,2.85,'$\\varepsilon=0.5$',c=R,fs=14).txt(1.02,2.42,'$\\varepsilon=0.25$',c=G,fs=14)
fig(0,'gap','Half the step, but less than a quarter of the gap.',[z],w=8,h=4.6)
w=P((0,10),(0,6),None,axes=False)
for x,y,s,c in((5,5.2,'$L=1$',R),(1.9,2.95,'$u=5$',B),(8.1,2.95,'$v=4$',G),(5,.7,'$w=2$',K)): w.ell(x,y,.95,.52,fc='white',ec=c,lw=2).txt(x,y,s,c=c,fs=17)
for a_,b_,t_,c,dx in(((4.3,4.8),(2.5,3.4),'$2$',B,-.3),((5.7,4.8),(7.5,3.4),'$-2$',G,.4),((2.5,2.5),(4.3,1.1),'$2$',B,-.3),((7.5,2.5),(5.7,1.1),'$4$',G,.3)): w.seg(a_,b_,c,2.4).txt((a_[0]+b_[0])/2+dx,(a_[1]+b_[1])/2+(.25 if a_[1]>4 else -.25),t_,c=c,fs=17)
w.txt(3.95,2.95,'$2\\cdot2=4$',c=B,fs=16).txt(6.0,2.95,'$-2\\cdot4=-8$',c=G,fs=16).txt(9.0,5.2,'$4-8=-4$',c=R,fs=16)
fig(0,'net','Forward the values, backward the derivatives.',[w],w=7.4,h=4.4)
i_=P((-3.4,3.6),(-3.2,3.2),None,eq=True,step=1); cmap(i_,lambda x,y:x*x+x*y+y*y,[7],B,lw=3,lab=False)
i_.seg((-.6,3.28),(3.4,.08),K,1.5,'--').arr((1,2),(1+4*.21,2+5*.21),R,3).pt(1,2,'(1, 2)',c=K,dx=-8,dy=-16,ha='right').txt(2.75,2.75,'$\\nabla f=(4,5)$',c=R,fs=15).txt(2.55,1.25,'slope $-\\frac45$',c=K,fs=15,ha='left')
fig(0,'implicit','The gradient is perpendicular to the curve, so it also gives the slope of the curve.',[i_],w=6,h=5.2)
