xs=[-2,-1.5,-1,-.5,0,.5,1,1.5,2]
def F_(m,t): return P((-2.45,2.45),(-2.45,2.45),title=t,step=1,ystep=1,eq=True).field(m,xs,xs,c=B)
ps=[F_(lambda x,y:x,"$y'=x$: equal columns").op(lambda ax:ax.axvspan(.8,1.2,color=O,alpha=.3,lw=0)),F_(lambda x,y:y,"$y'=y$: equal rows").op(lambda ax:ax.axhspan(.8,1.2,color=O,alpha=.3,lw=0)),F_(lambda x,y:y/x if x else (1e9 if y else 0),"$y'=\\frac{y}{x}$: equal on rays").seg((-1.15,-2.3),(1.15,2.3),'#f6d3ae',10,z=1),F_(lambda x,y:x+y,"$y'=x+y$: equal on diagonals").seg((-1.3,2.3),(2.3,-1.3),'#f6d3ae',10,z=1)]
fig(1,'four','On each orange strip all marks have the same slope.',ps,w=8.4,h=8.6,cols=2,hs=.34)
xs=[-2,-1.5,-1,-.5,0,.5,1,1.5,2,2.5,3]; ys=[-2,-1.5,-1,-.5,0,.5,1,1.5,2,2.5]
p=P((-2.45,3.9),(-2.45,2.95),step=1,ystep=1,eq=True).field(lambda x,y:x-y,xs,ys,c=D)
for c,k,t,q in((0,G,'slope 0',(2.62,2.62)),(1,B,'slope 1',(3.12,2.12)),(-1,R,'slope $-1$',(1.62,2.62))): p.seg((max(-2.3,-2.3+c),max(-2.3,-2.3+c)-c),q,k,2.2).txt(q[0]+.08,q[1]+(.12 if c<1 else 0),t,c=k,ha='left',fs=13,bg=True)
fig(2,'iso',"$y'=x-y$. The blue line has the slope 1 itself, so it is a solution.",[p],w=6.4,h=5.4)
