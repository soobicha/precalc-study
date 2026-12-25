xs=[-2,-1.5,-1,-.5,0,.5,1,1.5,2]
def F_(m,t): return P((-2.45,2.45),(-2.45,2.45),title=t,step=1,ystep=1,eq=True).field(m,xs,xs,c=B)
ps=[F_(lambda x,y:x,"$y'=x$: equal columns").op(lambda ax:ax.axvspan(.8,1.2,color=O,alpha=.3,lw=0)),F_(lambda x,y:y,"$y'=y$: equal rows").op(lambda ax:ax.axhspan(.8,1.2,color=O,alpha=.3,lw=0)),F_(lambda x,y:y/x if x else (1e9 if y else 0),"$y'=\\frac{y}{x}$: equal on rays").seg((-1.15,-2.3),(1.15,2.3),'#f6d3ae',10,z=1),F_(lambda x,y:x+y,"$y'=x+y$: equal on diagonals").seg((-1.3,2.3),(2.3,-1.3),'#f6d3ae',10,z=1)]
fig(1,'four','On each orange strip all marks have the same slope.',ps,w=8.4,h=8.6,cols=2,hs=.34)
xs=[-2,-1.5,-1,-.5,0,.5,1,1.5,2,2.5,3]; ys=[-2,-1.5,-1,-.5,0,.5,1,1.5,2,2.5]
p=P((-2.45,3.9),(-2.45,2.95),step=1,ystep=1,eq=True).field(lambda x,y:x-y,xs,ys,c=D)
for c,k,t,q in((0,G,'slope 0',(2.62,2.62)),(1,B,'slope 1',(3.12,2.12)),(-1,R,'slope $-1$',(1.62,2.62))): p.seg((max(-2.3,-2.3+c),max(-2.3,-2.3+c)-c),q,k,2.2).txt(q[0]+.08,q[1]+(.12 if c<1 else 0),t,c=k,ha='left',fs=13,bg=True)
fig(5,'iso',"$y'=x-y$. The blue line has the slope 1 itself, so it is a solution.",[p],w=6.4,h=5.4)
pr=P((0,14.6),(-1.5,1.3),axes=False,eq=True)
for i,(m,t) in enumerate([(-2,'$-2$'),(-1,'$-1$'),(-.5,r'$-\frac{1}{2}$'),(0,'$0$'),(.5,r'$\frac{1}{2}$'),(1,'$1$'),(2,'$2$')]): d=.8/np.hypot(1,m); pr.seg((1.3+2*i-d,-m*d),(1.3+2*i+d,m*d),R if m<0 else G if m>0 else K,4).txt(1.3+2*i,-1.25,t,fs=16)
fig(2,'ruler','Learn these seven by eye. More is not needed.',[pr],w=8.6,h=1.9)
xs=[-3,-2.4,-1.8,-1.2,-.6,0,.6,1.2,1.8,2.4,3]; ys=[-2,-1.5,-1,-.5,0,.5,1,1.5,2]
el=P((-3.5,3.7),(-2.6,2.8),step=1,ystep=1,eq=True).field(lambda x,y:-x/(2*y) if y else (1e9 if x else 0),xs,ys,c=D)
for c,k in((4,B),(9,G)):
    for sg in(1,-1): el.f(lambda x,c=c,sg=sg:sg*np.sqrt(np.maximum(c-x*x,0)/2),k,-c**.5,c**.5,lw=2.8)
fig(3,'ellipse',"The field of $-\\frac{x}{2y}$. The curves are ellipses.",[el],w=7,h=5.2)
xs=[-2,-1.5,-1,-.5,0,.5,1,1.5,2]
pp=[P((-2.45,2.45),(-2.45,2.45),title=t,step=1,ystep=1,eq=True).field(m,xs,xs,c=B) for m,t in((lambda x,y:x*y,"$y'=xy$"),(lambda x,y:x/y if y else (1e9 if x else 0),"$y'=\\frac{x}{y}$"))]
for q in pp: q.op(lambda ax:ax.axhspan(-.2,.2,color=O,alpha=.3,lw=0))
fig(6,'pairs','Look at the $x$-axis: left horizontal marks, right vertical ones.',pp,w=8.4,h=4.3)
p=P((-2.7,2.7),(-2.7,2.7),step=1,ystep=1,eq=True)
for x_ in range(-2,3):
    for y_ in range(-2,3):
        m_=x_*y_/2.; d_=.3/(1+m_*m_)**.5; p.seg((x_-d_,y_-m_*d_),(x_+d_,y_+m_*d_),D,2)
p.f(lambda x:np.exp(x*x/4),B,-1.95,1.95,2.6).f(lambda x:-np.exp(x*x/4),O,-1.95,1.95,2.6).pt(0,1,None,B).pt(0,-1,None,O)
fig(4,'hand','The field of $\\frac{xy}{2}$ from the table, with two solutions.',[p],w=4.6,h=4.5)
