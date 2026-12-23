from math import *
m=lambda x,y:y*(5-y)/5
s=lambda y0:(lambda x:5/(1+(5/y0-1)*exp(-x)))
X=[.25+.5*i for i in range(12)]; Y=[-1+.5*i for i in range(18)]
def base(t=None,hi=7.8,lo=-1.3,x1=6.3): return P((0,x1),(lo,hi),t,step=1,ystep=1)
p=base().field(m,X,Y,c='#a9b2bb').f(s(1),B,0,5.9,lw=3.2).f(lambda x:5,G,0,5.9,lw=3.2).f(s(7),R,0,5.9,lw=3.2).pt(0,1,None,c=B,ms=9).pt(0,5,None,c=G,ms=9).pt(0,7,None,c=R,ms=9)
fig(1,'idea',r'$\frac{dy}{dx}=\frac{y(5-y)}{5}$. Three starting points, three solutions.',[p],w=6.8,h=4.6)
q=P((0,12),(-2.2,8),axes=False).seg((3,-1.8),(3,7.4),K,2.4)
for y,l in((0,'0'),(5,'5')): q.seg((2.75,y),(3.25,y),G,5).txt(2.35,y,l,c=G,fs=18).txt(4.1,y,'slope 0: stays',c=G,fs=15,ha='left')
q.arr((3,7.2),(3,5.5),R,5).arr((3,.6),(3,4.4),B,5).arr((3,-.5),(3,-1.8),R,5).txt(4.1,6.5,'negative: falls toward 5',c=R,fs=15,ha='left').txt(4.1,2.5,'positive: rises toward 5',c=B,fs=15,ha='left').txt(4.1,-1.3,'negative: falls away from 0',c=R,fs=15,ha='left')
fig(2,'zones','Only the height matters here. So one axis is enough.',[q],w=6.4,h=3.9)
a=P((0,5),(0,5),'impossible',xt=[],yt=[]).f(lambda x:.8+.75*x,B,0,4.7,lw=3).f(lambda x:4.3-.62*x,R,0,4.7,lw=3).pt(3.5/1.37,.8+.75*3.5/1.37,None,c=O,ms=10).txt(3.0,.55,'two slopes at one point',c=O,fs=14)
b=P((0,5),(0,5),'possible',xt=[],yt=[]).f(lambda x:4-3.2*exp(-.8*x),B,0,4.7,lw=3).f(lambda x:4,G,0,4.7,lw=3).txt(3.2,2.4,'comes close,\nnever touches',fs=14)
fig(3,'cross','At each point the rule names only one slope.',[a,b],w=8,h=3.3)
def rg(y0,c,t,lo,hi,op,cl):
    g=P((-.6,6.3),(-.4,7.9),t,step=1,ystep=1).seg((0,5),(5.9,5),G,1.8,'--').f(s(y0),c,0,5.9,lw=3.2).seg((0,lo),(0,hi),c,9).pt(0,cl,None,c=c,ms=12).hole(0,op,None,c)
    return g.pt(0,cl,None,c=c,ms=12)
fig(4,'range','The thick piece on the vertical axis is the range. Filled: included. Open: not included.',[rg(1,B,'start (0, 1): range $[1,5)$',1,5,5,1),rg(7,R,'start (0, 7): range $(5,7]$',5,7,5,7)],w=8.8,h=3.9)
S=[-2,-1.5,-1,-.5,0,.5,1,1.5,2]; gy='#b4bcc5'
def pn(t,fn): return P((-2.4,2.4),(-2.4,2.4),t,step=1,ystep=1,eq=True).field(fn,S,S,c=gy,lw=1.6)
a=pn(r"$y=\frac{x^2}{2}+C$",lambda x,y:x)
for C_ in(-2,-1,0,1): a.f(lambda x,C_=C_:x*x/2+C_,B,-min(2.2,sqrt(2*(2.3-C_))),min(2.2,sqrt(2*(2.3-C_))),lw=2.6)
b=pn(r"$y=Ce^x$",lambda x,y:y)
for C_ in(-1,-.3,0,.3,1):
    b.f(lambda x,C_=C_:C_*exp(x),B,-2.2,2.2 if C_==0 else min(2.2,log(2.3/abs(C_))),lw=2.6)
c=pn(r"$x^2+y^2=C$",lambda x,y:(-x/y if y else (1e9 if x else 0)))
for r_ in(.75,1.4,2.05): c.par(lambda t,r_=r_:r_*cos(t),lambda t,r_=r_:r_*sin(t),0,2*pi,B,lw=2.6)
d=pn(r"$y^2-x^2=C$",lambda x,y:(x/y if y else (1e9 if x else 0)))
for C_ in(.5,1.8):
    e=sqrt(2.3**2-C_); d.f(lambda x,C_=C_:sqrt(x*x+C_),B,-e,e,lw=2.6).f(lambda x,C_=C_:-sqrt(x*x+C_),B,-e,e,lw=2.6)
    d.par(lambda t,C_=C_:sqrt(t*t+C_),lambda t:t,-e,e,B,lw=2.6).par(lambda t,C_=C_:-sqrt(t*t+C_),lambda t:t,-e,e,B,lw=2.6)
fig(5,'four','Four families and their fields.',[a,b,c,d],w=7.6,h=8.1,cols=2,hs=.3)
