from numpy import *
def V(t,F,c=B,n=7,ci=.95,k=.85):
    p=vfield(P((-2.4,2.4),(-2.4,2.4),t,eq=True,axes=False),F,n=n,c=c,k=k).pt(0,0,None,ms=5)
    return p.ell(0,0,ci,ci,ec=O,lw=2,ls='--') if ci else p
fig(0,'three','Out, in, and around.',[V('$(x,\\,y)$: positive',lambda x,y:(x,y)),V('$(-x,\\,-y)$: negative',lambda x,y:(-x,-y)),V('$(-y,\\,x)$: zero',lambda x,y:(-y,x))],w=12,h=4)
F=lambda x,y:(1,cos(x)); Y=lambda x:sin(x)
l=vfield(P((-.3,7.0),(-1.75,1.95),None,eq=True,axes=False),F,n=9,c='#9cb4cf',lw=1.4,k=.7).par(lambda t:t,Y,0,6.6,K,2.2)
for x in(.35,2.1,3.7,5.3): l.arr((x,Y(x)),(x+.85,Y(x)+.85*F(x,0)[1]),R,3.4).ell(x,Y(x),.13,.13,fc='#7fb069',ec=G,lw=1.4)
fig(0,'leaf','The path of a leaf. At each place it follows the arrow that is there.',[l],w=8.6,h=5)
fig(0,'faces','Compare what comes into the circle with what goes out.',[V('slow in, fast out: $+$',lambda x,y:(1+.36*x,0)),V('fast in, slow out: $-$',lambda x,y:(1-.36*x,0)),V('always the same: 0',lambda x,y:(.8,0),k=.62),V('out here, in there: 0',lambda x,y:(x,-y))],w=13.5,h=3.7,cols=4,ws=.1)
fig(0,'six','Positive, negative or zero at the center?',[V('A',lambda x,y:(1+.36*x,0)),V('B',lambda x,y:(-x,y)),V('C',lambda x,y:(x-y,x+y)),V('D',lambda x,y:(-x-y,x-y)),V('E',lambda x,y:(y,0)),V('F',lambda x,y:(0,1-.36*y))],w=11.5,h=7.8,cols=3,ws=.1,hs=.16)
c=P((-4.6,8.6),(-.9,5.9),None,axes=False,eq=True)
for y,v,t in((5,(-1,0,1),'out on both sides'),(2.7,(1,2,3),'slow in, fast out'),(.4,(-3,-2,-1),'slow in, fast out')):
    c.seg((-4.4,y-.02),(4.6,y-.02),'#c9ced6',1.2)
    for x,q in zip((-3,0,3),v):
        k_=.62
        if q: c.arr((x-q*k_/2,y),(x+q*k_/2,y),(B if x else K),3.6)
        c.pt(x,y,None,c=(O if x==0 else B),ms=(9 if x==0 else 5)).txt(x,y-.78,'$P=%d$'%q,c=(K if x==0 else B),fs=15)
    c.txt(5.0,y+.02,t,c=D,fs=14,ha='left')
fig(0,'cases','In each row $P$ grows from left to right. The divergence is positive.',[c],w=9.4,h=5)
b=P((-3.9,4.9),(-3.0,3.4),None,axes=False,eq=True).rect(-1,-1,2,2,'#eef3f8',K,2).pt(0,0,None,c=O,ms=8).txt(0,-.38,'(2, 1)',c=K,fs=14)
b.arr((1,0),(4.1,0),R,5,ms=20).arr((-2.15,0),(-1.02,0),B,5,ms=18).arr((0,2.52),(0,1.02),B,5,ms=18).arr((0,-1),(0,-1.75),R,5,ms=16)
b.txt(2.5,.42,'$P=3.125$ out',c=R,fs=15).txt(-2.55,.42,'$P=1.125$ in',c=B,fs=15).txt(.25,2.0,'$Q=-1.5$ in',c=B,fs=15,ha='left').txt(.25,-1.55,'$Q=-0.5$ out',c=R,fs=15,ha='left').txt(2.6,-2.2,'out $-$ in $=3.625-2.625=1$',c=K,fs=15)
fig(0,'box','Through the sides flows $P$, through the top and the bottom flows $Q$.',[b],w=8,h=5.8)
from matplotlib.colors import LinearSegmentedColormap as LC
p=P((-2.2,2.2),(-2.2,2.2),None,eq=True,step=1,ystep=1); cm=LC.from_list('d',['#7fb0dc','#ffffff','#f3b57a']); X_,Y_=meshgrid(linspace(-2.2,2.2,240),linspace(-2.2,2.2,240)); Z_=X_**2+Y_**2-1; Z_=where(Z_<0,Z_,Z_/4)
p.op(lambda ax:ax.imshow(Z_,extent=(-2.2,2.2,-2.2,2.2),origin='lower',cmap=cm,vmin=-1,vmax=1,aspect='equal',zorder=.3))
fig(0,'disc','The ground is colored by the divergence $x^2+y^2-1$: blue negative, orange positive.',[vfield(p,lambda x,y:(x**3/3-x,y**3/3),n=10,c=K,k=.95,lw=1.6).ell(0,0,1,1,ec=K,lw=1.6,ls='--').txt(.0,-.5,'negative',c='#1f5fa8',fs=14,bg=True).txt(1.5,-1.5,'positive',c='#b35f0d',fs=14,bg=True)],w=6.4,h=5.9)
