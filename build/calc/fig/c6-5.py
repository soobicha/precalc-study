f=lambda x:x*x
def m(n,v):
    p=P((.4,4.4),(0,18),'$n=%d$: %s'%(n,v),axes=False).bars(f,1,4,n,'right').f(f,B,.6,4.12,lw=3).seg((.5,0),(4.4,0),K,1.6).txt(1,-1.1,'1',fs=14).txt(4,-1.1,'4',fs=14)
    return p
fig(1,'idea','The staircase gets closer to the curve. The sums run toward 21.',[m(4,'26.91'),m(12,'22.91'),m(60,'21.38')],w=9.6,h=3.4)
d=P((0,16),(0,7),axes=False).txt(4.6,5.2,'$\\lim_{n\\to\\infty}\\;\\sum_{i=1}^{n}$',fs=25,c=R).txt(9.1,5.35,'$f(x_i)$',fs=25,c=B).txt(12.0,5.35,'$\\Delta x$',fs=25,c=O).txt(5.1,1.4,'$\\int_a^b$',fs=34,c=R).txt(9.1,1.5,'$f(x)$',fs=25,c=B).txt(12.0,1.5,'$dx$',fs=25,c=O).arr((5.1,3.8),(5.1,2.7),R,2.4).arr((9.1,4.6),(9.1,2.4),B,2.4).arr((12.0,4.6),(12.0,2.4),O,2.4).txt(1.6,5.2,'sum',c=D,fs=15).txt(1.6,1.5,'integral',c=D,fs=15)
fig(2,'dictionary','Each part of the sum has its partner in the integral.',[d],w=8,h=3.4)
g=lambda x:x**3
s=dict(step=2,ystep=250)
fig(3,'shift','Both integrals are correct. It is the same region.',[P((-.5,10.9),(0,1080),'$x^3$ from 4 to 10',**s).area(g,4,10,O).f(g,B,0,10.15,lw=3),P((-.5,10.9),(0,1080),'$(4+x)^3$ from 0 to 6',**s).area(lambda x:g(4+x),0,6,O).f(lambda x:g(4+x),B,-.4,6.15,lw=3)],w=9.4,h=3.4)
_b=[(1+.5*j,(1+.5*j)**2,(1.5+.5*j)**2) for j in range(6)]
_p=P((0,4.6),(0,17.5),'right minus left',step=1,ystep=4).bars(f,1,4,6,'left')
for a,lo,hi in _b: _p=_p.rect(a,lo,.5,hi-lo,'#f6c9a0',O,1.5)
_p=_p.f(f,B,.3,4.12,lw=3)
_c=P((0,4.6),(0,17.5),'one column',axes=False)
for a,lo,hi in _b: _c=_c.rect(1.6,lo,.5,hi-lo,'#f6c9a0',O,1.5)
_c=_c.arr((1.2,1),(1.2,16),D,1.6,both=True).txt(.72,8.2,'15',c=D,fs=17).txt(1.85,-.6,'$\\Delta x=0.5$',c=O,fs=15).txt(3.35,8.2,'$15\\cdot0.5$\n$=7.5$',c=O,fs=17)
fig(0,'gap','The orange boxes fit into one column: height $f(4)-f(1)$, width $\\Delta x$.',[_p,_c],w=8.8,h=3.6,wr=[1.35,1])
_n=P((2.6,11.4),(-1.6,2.2),axes=False).arr((2.9,0),(11.2,0),K,1.6)
for t in range(3,11): _n=_n.seg((t,-.09),(t,.09),K,1.4).txt(t,-.45,str(t),fs=13,c=D)
_n=_n.arr((4,.55),(10,.55),B,3).txt(7,1.05,'length 6, from the width $\\frac{6}{n}$',c=B,fs=16).pt(4,0,'',c=G,ms=10).pt(10,0,'',c=G,ms=10).txt(4,-1.05,'start 4 ($i=0$)',c=G,fs=15).txt(10,-1.05,'end 10 ($i=n$)',c=G,fs=15)
fig(0,'length','The sum names the start and the length. The end is start plus length.',[_n],w=8,h=2.5)
_h=dict(step=1,ystep=25)
fig(0,'hidden','The same widths. The factor 3 changes the heights.',[P((0,5.6),(0,80),'height $3x^2$, width $\\Delta x$',**_h).bars(lambda x:3*x*x,1,5,8,'right').f(lambda x:3*x*x,B,.4,5.08,lw=3),P((0,5.6),(0,80),'height $x^2$, width $\\Delta x$',**_h).bars(lambda x:x*x,1,5,8,'right').f(lambda x:x*x,B,.4,5.3,lw=3)],w=9.2,h=3.3)
_r=lambda t:2+t
_d=P((0,6.9),(0,9.4),step=1,ystep=2,xl='t',yl='r').bars(_r,0,6,12,'right').rect(3.5,0,.5,6,'#f6c9a0',O,2.2).f(_r,B,0,6.4,lw=3).pt(4,6,'',c=R).txt(2.5,7.6,'height $r(t_i)$ in mg per hour',c=R,fs=15).arr((3.1,7.2),(3.9,6.2),R,1.8).txt(3.75,-1.45,'width $\\Delta t$ in hours',c=O,fs=15)
fig(0,'dose','One thin bar is the drug given in a short time.',[_d],w=7,h=3.9)
