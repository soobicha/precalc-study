import numpy as np
def zig(b,N,yr,lim=None,t=None,ys=.5,c=B):
    p=P((0,N+1),yr,title=t,xl='n',yl='S',step=4,ystep=ys); s=0; L_=[]
    if lim: p.dash((0,lim),(N+1,lim),R,1.8)
    for n in range(1,N+1): s+=(-1)**(n+1)*b(n); L_.append((n,s))
    for u,v in zip(L_,L_[1:]): p.seg(u,v,'#9db9d6',1.4)
    for u in L_: p.pt(*u,None,c,ms=7)
    return p
fig(1,'zigzag','Over, under, over, under: each jump is shorter.',[zig(lambda n:1/n,14,(0,1.12),np.log(2)).txt(13.6,.78,'0.693',c=R,fs=15)],w=7.4,h=4)
fig(3,'cases','Left the sizes go to 0. Right they go to 0.5: two levels remain.',[zig(lambda n:n**-.7,14,(0,1.12),None,'$b_n\\to0$: converges',c=G),zig(lambda n:(n+1)/(2*n),14,(0,1.12),None,'$b_n\\to\\frac{1}{2}$: diverges',c=O)],w=10.6,h=3.7)
p=P((0,15.5),(-1.15,1.15),xl='n',yl='a',step=5,ystep=.5).f(lambda x:1/x,D,.95,15.3,1.4,(0,(4,3))).f(lambda x:-1/x,D,.95,15.3,1.4,(0,(4,3)))
for n in range(1,15): p.rect(n-.35,0,.7,(-1)**(n+1)/n,'#cfe2f5' if n%2 else '#fbe3cd',B if n%2 else O,1.4)
p.txt(1.7,.94,'$+1$',c=B,fs=15,ha='left').txt(2.6,-.62,'$-\\frac{1}{2}$',c=O,fs=17,ha='left')
fig(2,'bars','Signs change every time, sizes shrink to 0.',[p],w=7.4,h=3.5)
p=P((0,31),(0,.3),xl='n',yl='b',step=5,ystep=.1)
for n in range(1,31): p.pt(n,n**.5/(n+4),None,O if n<4 else B,ms=6)
p.dash((4,0),(4,.27),R).txt(4.6,.275,'falling from $n=4$ on',c=R,fs=14,ha='left')
fig(4,'falling','A rising start does not matter.',[p],w=7.2,h=3.3)
p=P((-1.4,2.9),(-1.5,1.7),axes=False).arr((-1.3,0),(2.8,0),K,1.6).txt(2.8,-.28,'$p$',fs=17)
for v in(-1,0,1,2): p.seg((v,-.08),(v,.08),K,1.6).txt(v,-.32,str(v),fs=15)
p.seg((0,.75),(2.8,.75),B,6).hole(0,.75,None,B).txt(1.9,1.12,'I converges',c=B,fs=15).seg((1,.4),(2.8,.4),G,6).hole(1,.4,None,G).txt(2.45,.2,'II converges',c=G,fs=14,bg=False).seg((0,-.85),(1,-.85),O,8).hole(0,-.85,None,O).pt(1,-.85,None,O,ms=9).txt(.5,-1.22,'only I: $0<p\\leq 1$',c=O,fs=16)
fig(5,'ranges','The orange piece is the answer: 0 is out, 1 is in.',[p],w=7.6,h=3.5)
