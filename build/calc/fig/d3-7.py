p=P((-5.2,5.2),(-6.6,6.6),step=2,ystep=2)
for c in(1,4,16,25):
    for s in(1,-1): p.f(lambda x,c=c,s=s:s*sqrt(x*x+c),'#9fb6cf',lw=1.6)
p.f(lambda x:sqrt(x*x+9),B,lw=2,ls='--').f(lambda x:-sqrt(x*x+9),R,lw=3.6).pt(0,-3,'$(0,-3)$',c=R,dx=10,dy=11).txt(4.6,-3.3,'$C=9$, minus',c=R,bg=True,fs=13.5).txt(4.6,3.5,'$C=9$, plus',c=B,bg=True,fs=13.5)
fig(1,'pick',"Solutions of $y'=\\frac{x}{y}$. The point picks $C=9$ and the lower branch.",[p],w=6.4,h=4.7)
q=P((-2.6,3.7),(-2.3,3.6),step=1,ystep=1).dash((2,-2.3),(2,3.6),R,1.8).dash((-2,-2.3),(-2,3.6),R,1.8).f(lambda x:1/(4-x*x),B,-1.99,1.99,lw=3).f(lambda x:1/(4-x*x),D,2.01,3.6,lw=2,ls='--').pt(0,.25,'start $(0,\\frac{1}{4})$',c=B,dx=8,dy=17).txt(2.95,-1.55,'another solution',c=D,fs=13,bg=True).txt(2.1,3.2,'wall at $x=2$',c=R,ha='left',fs=13)
fig(2,'wall',"The solution of $y'=2xy^2$ with $y(0)=\\frac{1}{4}$ lives only between $-2$ and $2$.",[q],w=6.4,h=4.2)
