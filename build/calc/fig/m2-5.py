from numpy import *
f=lambda x,y:6-x*x/2-y*y
X=lambda t:-2.6+1.5*t; Y=lambda t:-1.25+.42*(t-.4)**2; a=.7
p=cmap(P((-3,3.4),(-2.1,2.4),None,eq=True,xt=[],yt=[]),f,[1,2,3,4,5,5.7],lw=1.5).par(X,Y,0,3.3,K,2.6)
x0,y0=X(a),Y(a); g=(-x0,-2*y0); v=(1.5,.84*(a-.4)); n=hypot(*g)
p.arr((x0,y0),(x0+g[0]/n*1.25,y0+g[1]/n*1.25),R,3).arr((x0,y0),(x0+v[0]*.8,y0+v[1]*.8),B,3).pt(x0,y0,None).txt(x0+g[0]/n*1.25,y0+g[1]/n*1.25+.22,'$\\nabla f$',c=R,fs=17,bg=True).txt(x0+v[0]*.8+.1,y0+v[1]*.8-.3,"$\\vec g^{\\,\\prime}(t)$",c=B,fs=17,bg=True)
fig(1,'walk','The change of $f$ along the path is the dot product of the two arrows.',[p],w=7,h=5)
m=P((0,13),(0,4.4),None,axes=False).rect(1.7,.25,9.2,3.6,fc='#fafafa',ec=O,lw=1.8).txt(6.3,4.12,'$h(t)=f(\\vec g(t))$',c=O,fs=17).rect(2.6,1.2,2.4,1.7,fc='#eef3f8',ec=B,lw=1.8).txt(3.8,2.05,'$\\vec g$',c=B,fs=21).rect(7.6,1.2,2.4,1.7,fc='#fdeeea',ec=R,lw=1.8).txt(8.8,2.05,'$f$',c=R,fs=21).arr((.7,2.05),(2.55,2.05),K).txt(.4,2.05,'$t$',fs=19).arr((5.05,2.5),(7.55,2.5),K).txt(6.3,2.8,'$x$',fs=17).arr((5.05,1.6),(7.55,1.6),K).txt(6.3,1.25,'$y$',fs=17).arr((10.05,2.05),(12,2.05),K).txt(12.5,2.05,'$h$',c=O,fs=19)
fig(2,'machine','From outside there is one input and one output.',[m],w=8.4,h=3.2)
t=P((0,8),(0,5.6),None,axes=False)
for x,y,s,c in((4,5,'$f$',R),(1.6,2.8,'$x$',B),(6.4,2.8,'$y$',G),(4,.6,'$t$',K)): t.ell(x,y,.48,.48,fc='white',ec=c,lw=2).txt(x,y,s,c=c,fs=19)
for a_,b_,s,c,dx in(((3.6,4.65),(1.98,3.2),'$\\partial f/\\partial x$',B,-.95),((4.4,4.65),(6.02,3.2),'$\\partial f/\\partial y$',G,.95),((1.98,2.4),(3.6,.98),'$dx/dt$',B,-.75),((6.02,2.4),(4.4,.98),'$dy/dt$',G,.75)): t.seg(a_,b_,c,2.4).txt((a_[0]+b_[0])/2+dx,(a_[1]+b_[1])/2,s,c=c,fs=16)
fig(3,'tree','Multiply along each way, then add the two ways.',[t],w=6.4,h=4.4)
