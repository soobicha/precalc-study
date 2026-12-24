import numpy as np
def zig(b,N,yr,lim=None,t=None,ys=.5,c=B):
    p=P((0,N+1),yr,title=t,xl='n',yl='S',step=4,ystep=ys); s=0; L_=[]
    if lim: p.dash((0,lim),(N+1,lim),R,1.8)
    for n in range(1,N+1): s+=(-1)**(n+1)*b(n); L_.append((n,s))
    for u,v in zip(L_,L_[1:]): p.seg(u,v,'#9db9d6',1.4)
    for u in L_: p.pt(*u,None,c,ms=7)
    return p
fig(1,'zigzag','Over, under, over, under: each jump is shorter.',[zig(lambda n:1/n,14,(0,1.12),np.log(2)).txt(13.6,.78,'0.693',c=R,fs=15)],w=7.4,h=4)
fig(2,'cases','Left the sizes go to 0. Right they go to 0.5: two levels remain.',[zig(lambda n:n**-.7,14,(0,1.12),None,'$b_n\\to0$: converges',c=G),zig(lambda n:(n+1)/(2*n),14,(0,1.12),None,'$b_n\\to\\frac{1}{2}$: diverges',c=O)],w=10.6,h=3.7)
