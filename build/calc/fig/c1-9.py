fig(1,'squeeze','$y=x^2\\sin(\\frac{1}{x})$ is trapped between $-x^2$ and $x^2$. At 0 the two outer curves meet, so the inner one must go there too.',
 [P((-.52,.52),(-.27,.27),xt=[-.4,-.2,.2,.4],yt=[-.2,-.1,.1,.2]).f(lambda x:x*x,R,lw=2.2).f(lambda x:-x*x,R,lw=2.2).f(lambda x:x*x*np.sin(1/x) if x else 0,B,a=-.52,b=.52,n=20001,lw=1).txt(.42,.23,'$x^2$',c=R).txt(.42,-.23,'$-x^2$',c=R)],w=8.4,h=4.6)
f=lambda x:x/np.sin(x) if abs(x)>1e-9 else 1
q=lambda t:P((-1.3,1.3),(-.6,2.6),t,step=1,ystep=1).f(f,B,lw=2.6)
fig(2,'check','Three suggestions for $f(x)=\\frac{x}{\\sin x}$ (blue). (a) Order and meeting point are right. (b) The lines swap sides at 0. (c) The bounds do not meet.',
 [q('(a) $1-x^2$ and $1+x^2$').f(lambda x:1-x*x,R,lw=1.8).f(lambda x:1+x*x,R,lw=1.8).hole(0,1,c=K),q('(b) $1+x$ and $1-x$').f(lambda x:1+x,R,lw=1.8).f(lambda x:1-x,O,lw=1.8).hole(0,1,c=K),q('(c) $0.5-x^2$ and $1.5+x^2$').f(lambda x:.5-x*x,R,lw=1.8).f(lambda x:1.5+x*x,R,lw=1.8).hole(0,1,c=K).arr((.12,.55),(.12,1.45),O,1.6,both=True)],h=4)
a=.72;c_,s_=np.cos(a),np.sin(a)
def ar(t,ps): 
    p=P((-.18,1.4),(-.16,1.1),t,axes=False,eq=True).poly(ps,'#cfe0f5',B,1.6).seg((0,0),(1.28,0),K,1.3).seg((0,0),(0,1.08),K,1.3).par(np.cos,np.sin,0,np.pi/2,K,1.5).seg((0,0),(c_,s_),K,1.6).par(lambda t:.22*np.cos(t),lambda t:.22*np.sin(t),0,a,R,1.6).txt(.3,.1,'$x$',c=R).txt(1,-.09,'1').txt(-.08,1,'1')
    return p
arc=[(np.cos(t),np.sin(t)) for t in np.linspace(0,a,40)]
fig(3,'areas','Three areas for the same angle $x$: $\\frac{1}{2}\\sin x\\leq\\frac{1}{2}x\\leq\\frac{1}{2}\\tan x$.',
 [ar('(a) triangle: $\\frac{1}{2}\\sin x$',[(0,0),(1,0),(c_,s_)]).seg((c_,0),(c_,s_),D,1.3,'--').txt(c_-.13,.42,'$\\sin x$',c=B,bg=True),ar('(b) sector: $\\frac{1}{2}x$',[(0,0)]+arc).txt(1.06,.42,'arc $x$',c=B,ha='left'),ar('(c) triangle: $\\frac{1}{2}\\tan x$',[(0,0),(1,0),(1,np.tan(a))]).txt(1.05,.42,'$\\tan x$',c=B,ha='left')],h=4.1)
sn=lambda x:np.sin(x)/x if abs(x)>1e-9 else 1
fig(4,'two','(a) $\\frac{\\sin x}{x}$ lies between $\\cos x$ and 1 near 0, and heads for 1. (b) $\\frac{1-\\cos x}{x}$ heads for 0.',
 [P((-3.6,3.6),(-1.2,1.5),'(a)',step=1,ystep=1).f(np.cos,R,lw=1.6).dash((-3.6,1),(3.6,1),R).f(sn,B,lw=2.6).hole(0,1,c=B).txt(2.45,.62,'$\\frac{\\sin x}{x}$',c=B).txt(2.2,-1,'$\\cos x$',c=R),P((-3.6,3.6),(-1.2,1.5),'(b)',step=1,ystep=1).f(lambda x:(1-np.cos(x))/x if abs(x)>1e-9 else 0,B,lw=2.6).hole(0,0,c=B)],h=4)
