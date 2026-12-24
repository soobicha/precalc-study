from numpy import *
def V(t,F,c=B,n=7,ci=.95): 
    p=vfield(P((-2.4,2.4),(-2.4,2.4),t,eq=True,axes=False),F,n=n,c=c).pt(0,0,None,ms=5)
    return p.ell(0,0,ci,ci,ec=O,lw=2,ls='--') if ci else p
fig(1,'three','Out, in, and around.',[V('$(x,\\,y)$: positive',lambda x,y:(x,y)),V('$(-x,\\,-y)$: negative',lambda x,y:(-x,-y)),V('$(-y,\\,x)$: zero',lambda x,y:(-y,x))],w=12,h=4)
fig(2,'four','Compare the arrows on opposite sides of the circle.',[V('$(x,\\,0)$: positive',lambda x,y:(x,0)),V('$(0,\\,-y)$: negative',lambda x,y:(0,-y)),V('$(1,\\,0)$: zero',lambda x,y:(1,0)),V('$(x,\\,-y)$: zero',lambda x,y:(x,-y))],w=13.5,h=3.6,cols=4,ws=.1)
from matplotlib.colors import LinearSegmentedColormap as LC
p=P((-2.4,2.4),(-2.4,2.4),None,eq=True,step=1); cm=LC.from_list('d',['#9cc3e6','#ffffff','#f3b57a'])
p.op(lambda ax:ax.imshow(linspace(-1,1,200).reshape(-1,1),extent=(-2.4,2.4,-2.4,2.4),origin='lower',cmap=cm,vmin=-1,vmax=1,aspect='auto',zorder=.3))
fig(3,'heat','The ground is colored by the divergence $3y$: orange positive, blue negative.',[vfield(p,lambda x,y:(x*y,y*y-x*x),n=9,c=K)],w=6,h=5.6)
