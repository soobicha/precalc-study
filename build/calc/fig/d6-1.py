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
T=[1,.5,.3,.2,1/7]; C=['#cfe2f5','#fbe3cd','#d5ead5','#e3d9ee','#f6d5d1']
p=P((-.4,5.2),(-.15,2.6),axes=False)
for x0,N in((.2,5),(2.6,4)):
    y=0
    for i in range(N): p.rect(x0,y,1.5,T[i],C[i],K,1.4).txt(x0+.75,y+T[i]/2,f'$a_{i+1}$',fs=15,bg=False); y+=T[i]
p.txt(.95,2.36,'$S_5$',c=B,fs=19).txt(3.35,2.36,'$S_4$',c=B,fs=19).seg((1.7,2),(2.6,2),D,1.2,(0,(4,3))).seg((1.7,2+1/7),(4.6,2+1/7),R,1.4,(0,(4,3))).txt(4.65,2.02,'$a_5=\\frac{1}{7}$',c=R,fs=17,ha='left').seg((4.1,2),(4.6,2),R,1.4,(0,(4,3)))
fig(3,'tower','The two towers differ by exactly one block.',[p],w=7,h=3.8)
q=[]
for t,g,yr,ys,c,l in (('$\\frac{5n}{2n+1}$: sum $\\frac{5}{2}$',lambda n:5*n/(2*n+1),(0,3),1,B,2.5),('$-\\frac{8n}{(n+2)(n+3)}$: sum 0',lambda n:-8*n/((n+2)*(n+3)),(-1,.25),.5,G,0),('$n-1$: diverges',lambda n:n-1,(0,16),5,O,None)):
    u=P((0,17),yr,title=t,xl='n',yl='S',step=5,ystep=ys)
    if l is not None: u.dash((0,l),(17,l),R,1.6)
    q.append(dots(u,g,16,c,ms=6))
fig(4,'box','Given $S_n$, the answer is always its limit.',q,w=12.6,h=3.5)
