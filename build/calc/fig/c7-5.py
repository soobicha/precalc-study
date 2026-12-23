from math import *
q=P((0,12),(0,5.4),axes=False).txt(6,4.65,r'$\frac{dy}{dx}\;=\;3x^2\cdot y$',fs=27)
q.rect(.6,.6,4.6,2.1,'#cfe2f5',B,2).rect(6.8,.6,4.6,2.1,'#fbe3cd',O,2).txt(2.9,1.45,r'$\frac{1}{y}\,dy$',c=B,fs=27).txt(9.1,1.45,r'$3x^2\,dx$',c=O,fs=25).txt(6,1.5,'$=$',fs=26).txt(1.75,3.2,'only $y$',c=B,fs=16).txt(10.4,3.2,'only $x$',c=O,fs=16)
q.arr((4.4,4.15),(3.4,2.85),B,2.4).arr((8.0,4.15),(4.2,2.85),B,2.4).arr((4.5,3.95),(8.2,2.85),O,2.4).arr((7.2,4.1),(9.2,2.85),O,2.4)
fig(1,'sort','Sort first. Then both sides can be integrated.',[q],w=7.2,h=3.4)
def io(fs,t,ok):
    p=P((-3.4,6.6),(0,4),t,step=2,ystep=1).seg((-3.2,2),(6.4,2),'#9aa4ae',1.4,'--')
    for f,a,x0,c in fs:
        p.f(f,c,a,6.4,lw=2.8); s=.25 if ok else 1/(2*sqrt(x0)); p.seg((x0-1.0,2-1.0*s),(x0+1.0,2+1.0*s),O if ok else R,4).pt(x0,2,None,c=K)
    return p
a=io([(lambda x:sqrt(max(x+3,0)),-3,1,B),(lambda x:sqrt(max(x,0)),0,4,B),(lambda x:sqrt(max(x+1.5,0)),-1.5,2.5,B)],'$\\sqrt{x+C}$: slope always $\\frac{1}{4}$',True)
b=io([(lambda x:sqrt(max(x,0)),0,4,B),(lambda x:sqrt(max(x,0))+1,0,1,B),(lambda x:sqrt(max(x,0))+.5,0,2.25,B)],'$\\sqrt{x}+C$: the slopes differ',False)
fig(2,'inout','At height 2 the rule asks for the slope one quarter.',[a,b],w=9,h=3.5)
p=P((-1.6,1.5),(-3,5),None,step=1,ystep=1)
for C_,c in((2,B),(1,B),(.5,B),(0,K),(-1,V)):
    lim=1.35 if C_==0 else min(1.35,log((4.8 if C_>0 else 2.8)/abs(C_))**(1/3)); p.f(lambda x,C_=C_:C_*exp(x**3),c,-1.5,lim,lw=2.8)
p.txt(-.55,2.2,'$C=2$',c=B,fs=14).txt(-.55,1.25,'$C=1$',c=B,fs=14).txt(1.38,.35,'$C=0$',fs=14,ha='right').txt(-.6,-1.35,'$C=-1$',c=V,fs=14)
fig(3,'factor',r'$y=Ce^{x^3}$. The constant is a factor.',[p],w=6,h=4.1)
q=P((0,14),(0,8.2),axes=False)
def bx(x,y,w,t,fc,ec,fs=15): q.rect(x-w/2,y-.62,w,1.24,fc,ec,1.8).txt(x,y,t,c=ec if ec!=K else K,fs=fs)
bx(5,7.3,9.2,'Only a product or quotient of an $x$-part and a $y$-part?','#eceff2',K,12); bx(5,4.3,9.2,'Can you factor something out?','#eceff2',K); bx(5,1.2,4.6,'not separable','#f9dcd8',R,16); bx(12.1,5.8,3.4,'separable','#dcefdc',G,16)
q.arr((5,6.6),(5,5.0),R,2.4).arr((5,3.6),(5,1.9),R,2.4).arr((9.7,7.1),(11.6,6.5),G,2.4).arr((9.7,4.5),(11.6,5.1),G,2.4).txt(5.7,5.8,'no',c=R,fs=15).txt(5.7,2.75,'no',c=R,fs=15).txt(10.9,7.25,'yes',c=G,fs=15).txt(10.9,4.35,'yes',c=G,fs=15)
fig(4,'flow','The test for “separable”.',[q],w=7.6,h=4.4)
