import numpy as np
a=lambda n:3*n/(n+2); M=10
p=P((0,25.5),(0,3.9),xl='n',yl='a',step=5,ystep=1).hband(2.5,3.5,'#e9f4ea').dash((0,3),(25.5,3),R,1.8).seg((M,0),(M,3.5),K,1.6,'--')
for n in range(1,25): p.pt(n,a(n),None,G if n>M else O,ms=6.5)
p.txt(M+.5,.35,'$M=10$',fs=15,ha='left').arr((24.9,3),(24.9,3.5),V,1.8,True,ms=9).txt(24.2,3.68,'$\\epsilon=0.5$',c=V,fs=15,ha='right').txt(1.2,3.2,'$L=3$',c=R,fs=15)
fig(1,'band','After $M=10$ all dots lie in the green band.',[p],w=8.6,h=4.2)
def r_(r,t,yr,ys,c):
    q=P((0,11),yr,title=t,xl='n',yl='y',xt=[],ystep=ys)
    for n in range(1,11): q.pt(n,r**n,None,c,ms=7)
    return q
fig(2,'cases','Only for $r$ between $-1$ and $1$ does $r^n$ go to 0.',[r_(.7,'$0.7^n\\to0$',(0,1),.5,G),r_(-.7,'$(-0.7)^n\\to0$',(-1,1),.5,G),r_(1.2,'$1.2^n$ grows',(0,7),2,R),r_(-1.,'$(-1)^n$ jumps',(-1.4,1.4),1,R)],w=13,h=3.2,cols=4)
