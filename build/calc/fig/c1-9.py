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
_g=lambda x:1.6-.35*(x-2)**2; _h=lambda x:1.6+.5*(x-2)**2
fig(0,'sandwich','The sandwich: $g\\leq f\\leq h$ near $a$, and the slices of bread meet at height $L$. Far away from $a$ the order may fail.',
 [P((-.3,5.3),(-1.2,4.6),axes=True,xt=[(2,'a')],yt=[(1.6,'L')]).f(_h,R,a=0,b=4.4).f(_g,O,a=0,b=4.6).f(lambda x:1.6+(x-2)**2*(.09+.36*np.sin(9*x)) if x<3.1 else 1.6+(x-2)**2*(.09+.36*np.sin(9*x))+(x-3.1)**2*.9,B,a=.02,b=4.55,lw=2).hole(2,1.6,c=K).dash((2,0),(2,1.5),K).dash((0,1.6),(1.9,1.6),K).txt(3.55,3.45,'$h$',c=R,fs=15).txt(3.55,.35,'$g$',c=O,fs=15).txt(4.75,3.2,'$f$',c=B,fs=15)],w=7.6,h=4.2)
_t=.9
fig(0,'heights','An angle of $x$ radians in the unit circle: arc $x$, height $\\sin x$ at the point, height $\\tan x$ on the line at 1.',
 [P((-.25,1.75),(-.25,1.45),axes=False,eq=True).poly([(0,0)]+[(np.cos(a),np.sin(a)) for a in np.linspace(0,_t,40)],fc='#fdf3d6',ec=None).seg((0,0),(1.12*1,1.12*np.tan(_t)*1),K,1.4).seg((0,0),(1.45,0),K,1.4).pol(lambda t:1+0*t,0,np.pi/2,c='#999999',lw=1.2).pol(lambda t:1+0*t,0,_t,c=O,lw=3.4).seg((np.cos(_t),0),(np.cos(_t),np.sin(_t)),R,3).seg((1,0),(1,np.tan(_t)),B,3).txt(.5,.36,'$\\sin x$',c=R,bg=True).txt(1.16,.62,'$\\tan x$',c=B).txt(.89,.2,'arc $x$',c=O,bg=True,fs=12).txt(.2,.09,'$x$',c=K).txt(.36,.62,'1',c=K).txt(.45,-.12,'1',c=K)],w=6.4,h=4.4)
_f=lambda x:x/np.sin(x) if abs(x)>1e-9 else 1
def _p(t,g,h):
    q=P((-1.6,1.6),(-.6,2.7),t,step=1,ystep=1)
    return q.f(g,O,a=-1.5,b=1.5,lw=2).f(h,R,a=-1.5,b=1.5,lw=2).f(_f,B,a=-1.5,b=1.5,lw=2.4).hole(0,1,c=B)
fig(0,'practice','The problems 9a to 9c. Blue: $f(x)=\\frac{x}{\\sin x}$. Orange: $g$. Red: $h$.',[_p('(a) order fails',lambda x:1-2*x,lambda x:1+2*x),_p('(b) limits 0.8 and 1.2',lambda x:.8-abs(x),lambda x:1.2+abs(x)),_p('(c) works',lambda x:1-3*x*x,lambda x:1+3*x*x)],h=3.7)
