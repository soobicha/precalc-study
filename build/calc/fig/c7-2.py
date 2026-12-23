from math import *
q=P((0,12),(0,5.6),axes=False).rect(.4,2.2,5,2.9,'#cfe2f5',B,2).rect(6.6,2.2,5,2.9,'#fbe3cd',O,2).txt(2.9,4.5,'left side',c=B,fs=17).txt(9.1,4.5,'right side',c=O,fs=17)
q.txt(2.9,3.65,'differentiate $y=5x^3$',fs=15).txt(9.1,3.65,r'put $5x^3$ into $\frac{3y}{x}$',fs=15).txt(2.9,2.75,'$15x^2$',c=B,fs=21).txt(9.1,2.75,'$15x^2$',c=O,fs=21).txt(6,3.65,'?',fs=26).arr((2.9,2.1),(4.9,1.15),B,2).arr((9.1,2.1),(7.1,1.15),O,2).txt(6,.7,'the same for every $x$: a solution',c=G,fs=17)
fig(1,'scale','Two calculations, one comparison.',[q],w=7.4,h=3.5)
m=lambda x,y:2*y/x
a=P((0,3.2),(0,5),'$y=x^2$: a solution',step=1,ystep=1).field(m,[.5,1,1.5,2,2.5,3],[.5,1,1.5,2,2.5,3,3.5,4,4.5],c='#b9c0c8').f(lambda x:x*x,B,0,2.2,lw=3)
b=P((0,3.2),(0,5),'$y=x+1$: not a solution',step=1,ystep=1).field(m,[.5,1,1.5,2,2.5,3],[.5,1,1.5,2,2.5,3,3.5,4,4.5],c='#b9c0c8').f(lambda x:x+1,R,0,3,lw=3)
for x in(.7,1,1.4,1.8,2.1): a.seg((x-.13,x*x-.13*2*x),(x+.13,x*x+.13*2*x),O,4)
for x in(.6,1.1,1.6,2.1,2.6):
    s=2*(x+1)/x; d=.36/sqrt(1+(s*.6)**2); b.seg((x-d,x+1-d*s),(x+d,x+1+d*s),O,4)
fig(2,'fit',r'The rule $\frac{dy}{dx}=\frac{2y}{x}$. Orange: the slope the rule asks for on the curve.',[a,b],w=8.4,h=3.9)
fig(3,'once','They touch once. For a solution the two graphs would have to be the same.',[P((-1,3.2),(-1,6),None,step=1,ystep=1).f(lambda x:x*x+1,O,-1,2.2,lw=3).f(lambda x:2*x,B,-.5,2.9,lw=3).pt(1,2,'same at $x=1$',c=R,dx=10,dy=-13).txt(1.35,5,'right side $x^2+1$',c=O,fs=14,ha='right').txt(2.45,4.0,'left side $2x$',c=B,fs=14,ha='left')],w=6.2,h=3.9)
p=P((-3,2.6),(-2.4,6.4),None,step=1,ystep=1)
for C_,c in((1.5,G),(.6,G),(.2,G),(0,K),(-.2,V),(-.6,V),(-1.5,V)):
    lim=2.4 if C_==0 else min(2.4,log(4.3/abs(C_)))
    p.f(lambda x,C_=C_:C_*exp(x)+2,c,-3,lim,lw=3 if C_==0 else 2.3)
p.txt(2.5,2.4,'$C=0$',fs=14).txt(-.5,5.2,'$C=1.5$',c=G,fs=14,ha='right').txt(-.5,-1.5,'$C=-1.5$',c=V,fs=14,ha='right')
fig(4,'family',"$y=Ce^x+2$. Every curve is a solution of $y'=y-2$.",[p],w=6.4,h=4.2)
