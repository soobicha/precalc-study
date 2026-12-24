from numpy import *
def G_(F,x,y,t,xl='x',yl='y'):
    p=P(x,y,t,eq=True,xl=xl,yl=yl,step=1)
    for k in arange(-2,2.01,.5): p.par(lambda t,k=k:F(k,t)[0],lambda t,k=k:F(k,t)[1],-2,2,'#8fb4d6',1.3).par(lambda t,k=k:F(t,k)[0],lambda t,k=k:F(t,k)[1],-2,2,'#e0b48a',1.3)
    p.poly([F(*q) for q in((0,0),(1,0),(1,1),(0,1))],fc=O,ec=K,lw=1.6,al=.6); return p.arr(F(0,0),F(1,0),B,3).arr(F(0,0),F(0,1),R,3)
fig(1,'grids','$x=2u+v$, $y=u-v$. The square has the area 1, the parallelogram 3.',[G_(lambda u,v:(u,v),(-2.4,2.6),(-2.4,2.6),'$u,v$','u','v'),G_(lambda u,v:(2*u+v,u-v),(-3.4,4.4),(-2.6,2.6),'$x,y$')],w=10.4,h=4.4)
p=P((0,3.4),(-.3,2.9),None,eq=True,axes=False).rect(.7,.6,1.6,1.3,'#f6d7b6',K,1.8).arr((.7,.6),(2.3,.6),B,3.2).arr((.7,.6),(.7,1.9),R,3.2).txt(1.5,.3,'$du$',c=B,fs=19).txt(.35,1.25,'$dv$',c=R,fs=19)
a,b,c=array((.5,.6)),array((2.1,.55)),array((.75,1.5)); q=P((0,4.6),(-.3,2.9),None,eq=True,axes=False).poly([tuple(a),tuple(a+b),tuple(a+b+c),tuple(a+c)],fc='#f6d7b6',ec=K,lw=1.8).arr(tuple(a),tuple(a+b),B,3.2).arr(tuple(a),tuple(a+c),R,3.2).txt(2.3,.42,'$(x_u,\\,y_u)\\,du$',c=B,fs=18).txt(.52,2.45,'$(x_v,\\,y_v)\\,dv$',c=R,fs=18)
fig(2,'factor','Area of the parallelogram: $|\\det J|\\,du\\,dv$.',[p,q],w=9.4,h=4)
