import numpy as np
def dots(p,f,N,c,a=1,ms=8):
    for n in range(a,N+1): p.pt(n,f(n),None,c,ms=ms)
    return p
a=dots(P((0,13),(-.12,1.15),title='terms $a_n$',xl='n',yl='a',step=2,ystep=.5),lambda n:6/((n+1)*(n+2)),12,O)
b=dots(P((0,13),(-.35,3.5),title='partial sums $S_n$',xl='n',yl='S',step=2,ystep=1).dash((0,3),(13,3),R,1.8),lambda n:3*n/(n+2),12,B).txt(11.6,3.24,'3',c=R,fs=17)
fig(1,'two','The terms go to 0. The sums go to 3.',[a,b],w=10.4,h=3.8)
p=[dots(P((0,15),(0,1),title='converges to $\\frac{4}{7}$',xl='n',yl='a',step=5,ystep=.5).dash((0,4/7),(15,4/7),R,1.6),lambda n:(4*n*n-n)/(7*n*n+3),14,B,ms=6),
 dots(P((0,15),(-.42,.42),title='jumps, converges to 0',xl='n',yl='a',xt=[],yt=[-.3,.3]),lambda n:(-1)**n/(n+2),14,G,ms=6),
 dots(P((0,15),(-1.3,1.3),title='jumps, diverges',xl='n',yl='a',xt=[],yt=[-1,1]),lambda n:(-1)**n*n/(n+1),14,O,ms=6),
 dots(P((0,15),(0,40),title='grows, diverges',xl='n',yl='a',step=5,ystep=20),lambda n:1.3**n,14,R,ms=6)]
fig(2,'four','Only the two on the left have a limit.',p,w=13,h=3.2,cols=4)
