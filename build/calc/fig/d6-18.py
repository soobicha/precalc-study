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
fig(5,'cases','Only for $r$ between $-1$ and $1$ does $r^n$ go to 0.',[r_(.7,'$0.7^n\\to0$',(0,1),.5,G),r_(-.7,'$(-0.7)^n\\to0$',(-1,1),.5,G),r_(1.2,'$1.2^n$ grows',(0,7),2,R),r_(-1.,'$(-1)^n$ jumps',(-1.4,1.4),1,R)],w=13,h=3.2,cols=4)
p=P((0,25.5),(-4.4,2.6),xl='n',yl='a',step=5,ystep=1).area(lambda x:0*x+.5,0,25.5,G,.18,g=lambda x:0*x-.5).seg((8,-4.2),(8,2.4),K,1.6,'--')
for n in range(1,25): p.pt(n,(-1)**n*4./n,None,G if n>8 else O,ms=6.5)
p.txt(8.4,-3.6,'$M=8$',fs=15,ha='left').txt(24,1.0,'$\\epsilon=0.5$',c=V,fs=15,ha='right')
fig(2,'alt','The signs don\'t matter: the distance to 0 is $\\frac{4}{n}$.',[p],w=8.6,h=3.8)
p=P((-1.6,10.6),(-.2,3.4),axes=False).txt(-.9,2.5,'$S$',c=B,fs=19).txt(-.9,.7,'$2S$',c=O,fs=19)
for i,v in enumerate((3,6,12,24)):
    p.rect(i*2+.1,2,1.7,1,'white',R if i==0 else B,2.2).txt(i*2+.95,2.5,str(v),fs=18,bg=False); p.rect(i*2+2.1,.2,1.7,1,'white',R if i==3 else O,2.2).txt(i*2+2.95,.7,str(2*v),fs=18,bg=False)
    if i: p.seg((i*2+.95,1.95),(i*2+.95,1.25),D,1.6)
fig(4,'shift','Moved by one place, everything in the middle has a partner.',[p],w=8.4,h=2.8)
g=lambda x:x**-1.5
a=P((0,7.6),(0,1.25),title='larger than the area',xt=[1,2,3,4,5,6,7],ystep=.5); b=P((0,7.6),(0,1.25),title='smaller than 1 + area',xt=[1,2,3,4,5,6,7],ystep=.5)
for n in range(1,7): a.rect(n,0,1,g(n),'#d6e4f5',B,1.4)
for n in range(1,8): b.rect(n-1,0,1,g(n),'#f6d5d1' if n==1 else '#d5ead5',R if n==1 else G,1.4)
a.f(g,K,.87,7.5,2.6); b.f(g,K,.87,7.5,2.6)
fig(6,'bars2','The same bars, placed to the right and to the left.',[a,b],w=10.4,h=3.5)
q1=P((0,16),(0,4.2),xl='n',step=5,ystep=1)
A_=lambda n:1+1.6/n*(-1)**n; B_=lambda n:2-1.4/n
q1.rect(0,.85,15.6,.3,'#cfe3f7','#cfe3f7',0).rect(0,1.85,15.6,.3,'#fbe3c4','#fbe3c4',0).rect(0,2.7,15.6,.6,'#d6efdc','#d6efdc',0)
for n in range(2,16): q1.pt(n,A_(n),None,B,ms=5).pt(n,B_(n),None,O,ms=5).pt(n,A_(n)+B_(n),None,G,ms=5)
q1.dash((11,0),(11,4),R,1.5).txt(11.2,3.8,'from here on',c=R,fs=13,ha='left').txt(4.6,.45,'$a_n$, band $\\varepsilon/2$',c=B,fs=14).txt(4.9,2.35,'$b_n$, band $\\varepsilon/2$',c=O,fs=14).txt(7.4,3.75,'$a_n+b_n$, band $\\varepsilon$',c=G,fs=14)
fig(3,'half','If each part is within $\\varepsilon/2$, the sum is within $\\varepsilon$.',[q1],w=7.4,h=3.7)
p=P((0,9.2),(0,1.15),xl='n',yl='1/n',step=1,ystep=.5)
for i in range(1,9): p.rect(i-.4,0,.8,1/i,'#fbe3c4' if i%2 else '#cfe3f8',O if i%2 else B,1.6)
p.txt(3.4,.75,'odd: larger',c=O,fs=15).txt(6.4,.5,'even: smaller',c=B,fs=15)
fig(7,'halves','If the sum were finite, orange and blue would have to be equal. They are not.',[p],w=6.6,h=3.3)
