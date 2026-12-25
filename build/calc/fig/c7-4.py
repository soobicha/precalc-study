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
_X=[.25+.5*i for i in range(9)]; _Y=[.5*i for i in range(0,13)]
def _at(t,fn,sg):
    g=P((0,5),(-.3,6.4),t,step=1,ystep=1).field(fn,_X,_Y,c='#a9b2bb',lw=1.6).seg((0,3),(4.7,3),G,3.4)
    for d,c in (((2.4,R),(1,R),(-1,B),(-2.4,B)) if sg<0 else ((.1,R),(.6,R),(-.1,B),(-.6,B))):
        b=4.7 if sg<0 else min(4.7,log(3.1/abs(d))); g.f(lambda x,d=d:3+d*exp(sg*x),c,0,b,lw=2.8)
    return g
fig(0,'attract','Left the line $y=3$ attracts, right it pushes away.',[_at('$y\'=3-y$',lambda x,y:3-y,-1),_at("$y'=y-3$",lambda x,y:y-3,1)],w=8.6,h=3.9)
_l=P((-5,5.4),(-.6,6),None,step=1,ystep=1).field(m,[.5*i for i in range(-9,11)],[.5*i for i in range(0,12)],c='#b4bcc5',lw=1.5).seg((-4.8,5),(5,5),G,1.8,'--').f(s(1),O,-4.8,0,lw=3.6).f(s(1),B,0,5,lw=3.6).pt(0,1,None,c=K,ms=9).txt(3.3,1.75,r'$x\geq 0$: range $[1,5)$',c=B,fs=14,bg='white').txt(-3,1.75,r'$x\leq 0$: range $(0,1]$',c=O,fs=14,bg='white')
fig(0,'left','One curve, two directions.',[_l],w=7.4,h=4.3)
_v=P((-.5,6),(-.4,6.4),None,step=1,ystep=1).field(lambda x,y:x-2,[.5*i for i in range(1,11)],[.5*i for i in range(1,13)],c='#b4bcc5',lw=1.6).f(lambda x:x*x/2-2*x+3,B,0,5.2,lw=3.4).seg((0,1),(0,6.1),B,8).pt(0,3,None,c=K,ms=9).pt(2,1,None,c=R,ms=9).txt(2,.5,'bottom (2, 1)',c=R,fs=14,bg='white').dash((0,1),(2,1),R)
fig(0,'valley','The lowest height is at the turning point, not at the start.',[_v],w=6.4,h=4.2)
fig(0,'which','Which family of solutions belongs here?',[P((-2.4,2.4),(-2.4,2.4),None,step=1,ystep=1,eq=True).field(lambda x,y:-y,S,S,c=B,lw=2)],w=4.8,h=4.6)
_s=P((-2.6,2.4),(-4.4,4.4),None,step=1,ystep=1).field(lambda x,y:y+2*x,[.5*i for i in range(-5,5)],[.5*i for i in range(-8,9)],c='#b4bcc5',lw=1.6).seg((-2.5,3),(1.1,-4.2),G,3.6)
for _c in (.3,1,3,-.3,-1,-3):
    _f=lambda x,_c=_c:_c*exp(x)-2*x-2
    _xs=[-2.5+4.8*i/400 for i in range(401)]; _ok=[x for x in _xs if -4.2<=_f(x)<=4.2]; _s.f(_f,B if _c>0 else V,min(_ok),max(_ok),lw=2.4)
_s.txt(-1.55,-2.9,'$y=-2x-2$',c=G,fs=15,ha='center',bg='white').txt(1.75,-1.0,'$C>0$',c=B,fs=14,bg='white').txt(-1.0,-3.9,'$C<0$',c=V,fs=14,bg='white')
fig(0,'shift','One straight solution. All others bend away from it.',[_s],w=5.6,h=4.8)
def _rk(f,y0,x1,n=600):
    h=x1/n; T=[(0,y0)]; y=y0
    for i in range(n):
        a_=f(y); b_=f(y+h*a_/2); c_=f(y+h*b_/2); d_=f(y+h*c_); y+=h*(a_+2*b_+2*c_+d_)/6; T.append(((i+1)*h,y))
    return T
_g=lambda y:y*(y-2)*(5-y)/10
_al=P((0,9.6),(-.5,7),None,step=1,ystep=1).field(lambda x,y:_g(y),[.35+.6*i for i in range(15)],[.5*i for i in range(0,14)],c='#b4bcc5',lw=1.5).seg((0,2),(9.2,2),G,2.4,'--')
for _y,_c in ((1.8,R),(2.2,B),(6.5,V)):
    _T=_rk(_g,_y,9.2); _al.par(lambda t,_T=_T:_T[int(round(t))][0],lambda t,_T=_T:_T[int(round(t))][1],0,600,_c,lw=3.2).pt(0,_y,None,c=_c,ms=8)
fig(0,'allee','Below 2 the group dies out, above 2 it grows to 5.',[_al],w=6.8,h=4.2)
