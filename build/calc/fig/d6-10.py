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
fig(2,'terms','Terms needed for an error of 0.001. Each unit to the right is a factor of 10.',[t],w=7.8,h=4)
