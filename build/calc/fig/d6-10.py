import numpy as np
S=np.pi**2/12
p=P((0,9.6),(.68,1.05),xl='n',yl='S',step=1,yt=[.7,.8,.9,1.0]).dash((0,S),(9.6,S),R,1.8); s=0; L_=[]
for n in range(1,10): s+=(-1)**(n+1)/n**2; L_.append((n,s))
for u,v in zip(L_,L_[1:]): p.seg(u,v,'#9db9d6',1.4)
for u in L_: p.pt(*u,None,B,ms=7)
p.arr((4.25,L_[3][1]),(4.25,S),O,2.4,True,ms=10).arr((5.3,L_[3][1]),(5.3,L_[4][1]),G,2.4,True,ms=10).dash((4,L_[3][1]),(5.4,L_[3][1])).txt(3.95,.835,'$R_4$',c=O,fs=16).txt(5.75,.845,'$\\frac{1}{25}$',c=G,fs=19).txt(9.45,.836,'$S$',c=R,fs=17)
fig(1,'gap','The gap $R_4$ (orange) is smaller than the next step (green).',[p],w=7.8,h=4.2)
t=P((0,6.9),(-.4,4.6),axes=False)
for i,(l,N,c) in enumerate((('$\\frac{1}{n^3}$','9',G),('$\\frac{1}{n^2}$','31',B),('$\\frac{1}{n}$','999',O),('$\\frac{1}{\\sqrt{n}}$','999 999',R))): y=3.8-i*1.15; w_=np.log10(float(N.replace(' ',''))); t.rect(.6,y-.32,w_*.86,.64,'#eef3f8',c,2).txt(.3,y,l,fs=20,c=c).txt(.75+w_*.86,y,N,fs=16,c=c,ha='left')
fig(4,'terms','Terms needed for an error of 0.001. Each unit to the right is a factor of 10.',[t],w=7.8,h=4)
p=P((0,8.6),(-.004,.047),xl='missing terms used',yl='remainder',step=1,yt=[(.02,'0.02'),(.04,'0.04')]).dash((0,.04),(8.6,.04),R,1.5); s=0; q=[(0,0)]
for i,n in enumerate(range(5,13)): s+=(-1)**(n+1)/n**2; q.append((i+1,s))
for u,v in zip(q,q[1:]): p.arr(u,v,B if v[1]>u[1] else O,2)
for u in q[1:]: p.pt(*u,None,K,ms=5)
p.txt(1.35,.0425,'$\\frac{1}{25}$',c=R,fs=18,ha='left',bg=False).dash((0,.0239),(8.6,.0239),G,1.4).txt(8.5,.0345,'dashed: $R_4\\approx 0.024$',c=G,fs=14,ha='right')
fig(2,'pairs','The first step is the largest. The remainder stays between 0 and $\\frac{1}{25}$.',[p],w=7.6,h=3.8)
p=P((0,10),(0,2.6),axes=False)
for i in range(5):
    c,f=(B,'#cfe2f5') if i<3 else (R,'#f6d5d1') if i==3 else (D,'#f4f4f4'); p.rect(.3+1.9*i,.75,1.6,1.05,f,c,2).txt(1.1+1.9*i,1.27,f'$n={i}$',c=c if i>2 else K,fs=17,bg=False)
p.txt(3,2.2,'added: three terms',c=B,fs=15).txt(6.8,2.2,'first missing',c=R,fs=15).txt(8.7,.35,'smaller',c=D,fs=14)
fig(3,'index','The sum runs from 0 to 2. The bound comes from index 3.',[p],w=7.6,h=2.4)
p=P((0,13),(.45,1.05),xl='n',yl='S',step=2,ystep=.2).dash((0,log(2)),(13,log(2)),R,1.6); s=0; v=[]
for n in range(1,13): s+=(-1)**(n+1)/n; v.append(s); p.pt(n,s,None,B,ms=6)
for n in range(1,12): p.pt(n+.5,(v[n-1]+v[n])/2,None,O,ms=6)
fig(6,'mean','Blue: partial sums. Orange: means of two neighbors.',[p],w=7.2,h=3.5)
p=P((0,12.9),(0,4.5),xl='n',yl='size',step=1,yt=[(1,'0.001'),(2,'0.01'),(3,'0.1'),(4,'1')])
for n in range(1,13): p.rect(n-.35,0,.7,4-3*np.log10(n),'#cfe3f7' if n<10 else '#bfe6cf',B if n<10 else G,1.3)
p.dash((0,1),(12.9,1),R,2).txt(8.6,3.4,'n = 10 is the first bar that does not stick out',c=G,fs=14).txt(8.6,2.85,'over the red line, so 9 terms are enough',c=G,fs=14)
fig(5,'stairs','Sizes $\\frac{1}{n^3}$: which is the first one that is small enough?',[p],w=7.4,h=3.5)
