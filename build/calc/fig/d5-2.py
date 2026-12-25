X=lambda t:2*t; Y=lambda t:4*t-t*t
a=P((-.4,9),(-.5,5.4),title='bends down: slopes 1, 0, $-1$',step=2,ystep=1).par(X,Y,0,4,B,3)
for t,m,l,dx in((1,1,'1',-10),(2,0,'0',0),(3,-1,'$-1$',12)): a.seg((X(t)-1.1,Y(t)-1.1*m),(X(t)+1.1,Y(t)+1.1*m),R,2.2).pt(X(t),Y(t),l,c=R,dx=dx,dy=12,ha='center',fs=16)
b=P((-.4,9),(-.5,5.4),title='bends up: slopes $-1$, 0, 1',step=2,ystep=1).par(X,lambda t:4.6-Y(t),0,4,G,3)
for t,m,l,dx in((1,-1,'$-1$',-12),(2,0,'0',0),(3,1,'1',10)): b.seg((X(t)-1.1,4.6-Y(t)-1.1*m),(X(t)+1.1,4.6-Y(t)+1.1*m),R,2.2).pt(X(t),4.6-Y(t),l,c=R,dx=dx,dy=(9 if m==0 else -22),ha='center',fs=16)
fig(1,'bend','If the slope falls from left to right, the curve bends down. If it grows, up.',[a,b],w=10.6,h=3.9)
p=P((0,15),(0,4.5),axes=False)
for x,c,t,m in((.2,B,'1. slope','$\\frac{5e^{5t}}{12e^{3t}}=\\frac{5}{12}e^{2t}$'),(5.3,O,'2. derivative by $t$','$\\frac{5}{6}e^{2t}$'),(10.4,G,'3. divide by $\\frac{dx}{dt}$','$\\frac{5}{72}e^{-t}$')): p.rect(x,.9,4.3,2.5,'#f7f9fb',c,2).txt(x+2.15,2.8,t,c=c,fs=15).txt(x+2.15,1.7,m,fs=20)
p.arr((4.55,2.15),(5.25,2.15),K,2).arr((9.65,2.15),(10.35,2.15),K,2).txt(12.55,3.95,'$\\frac{dx}{dt}=12e^{3t}$ again',c=R,fs=14).txt(2.35,3.95,'$\\frac{dx}{dt}=12e^{3t}$',c=R,fs=14)
fig(3,'steps','You need $\\frac{dx}{dt}$ twice: in line 1 and in line 3.',[p],w=10.6,h=3.3)
c=P((-.6,5.2),(-3.6,3.6),step=1,ystep=1).par(lambda t:t*t,lambda t:t**3-3*t,-2.1,0,O,3.4).par(lambda t:t*t,lambda t:t**3-3*t,0,2.1,G,3.4).txt(1.15,2.55,'$t<0$: bends down',c=O,fs=15,ha='left').txt(1.15,-2.65,'$t>0$: bends up',c=G,fs=15,ha='left').pt(0,0,None,c=K)
fig(4,'loop','The bend changes at $t=0$, where the path is vertical.',[c],w=6.2,h=4.4)
def cl(k,tt,c):
    q=P((-.3,3.6),(-.8,10),step=1,ystep=3,title=tt).f(lambda x:x*x,B,0,3.1,lw=3)
    for i in range(0,k[1]+1): q.pt(i*k[0],(i*k[0])**2,None,c=c,ms=9)
    return q
fig(2,'clocks','Marks every $\\frac13$ second. Other steps, the same curve, the same bend.',[cl((1/3,9),'slow: $x=t$',O),cl((1,3),'fast: $x=3t$',G)],w=9,h=3.8)
f=lambda x:x**3-3*x*x
p=P((-1.4,3.7),(-4.8,2.2),step=1,ystep=1).f(f,O,-1,1,lw=3.4).f(f,G,1,3.35,lw=3.4).seg((0,1),(2,-5),D,1.6).pt(1,-2,'$(1,-2)$',c=R,dx=10,dy=4,ha='left').txt(-.15,1.3,'bends down',c=O,fs=15,ha='right').txt(2.1,-4.45,'bends up',c=G,fs=15,ha='left')
fig(5,'inflect','At $(1,-2)$ the bend changes. The tangent line crosses the curve there.',[p],w=6.2,h=4.4)
