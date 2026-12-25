f=lambda x:2*x*exp(-x*x/2); g=lambda u:exp(-u/2); C_=[B,G,O,V]
a=P((0,2.4),(0,1.5),'$2x\\,e^{-x^2/2}$',step=.5,ystep=.5); b=P((0,4.6),(0,1.5),'$e^{-u/2}$ with $u=x^2$',xt=[.25,1,2.25,4],ystep=.5,xl='u')
for i in range(4): a.area(f,.5*i,.5*i+.5,C_[i],al=.4); b.area(g,(.5*i)**2,(.5*i+.5)**2,C_[i],al=.4)
fig(1,'strips','Strips of the same color have the same area. The total is 1.73.',[a.f(f,K,0,2.25,lw=2.8),b.f(g,K,0,4.4,lw=2.8)],w=9.6,h=3.5)
fig(4,'squeeze','Three times narrower, so a third of the area.',[P((0,1.9),(0,1.35),'$\\cos x$: area 1',xt=[(pi/2,'$\\frac{\\pi}{2}$')],yt=[1]).area(cos,0,pi/2,B).f(cos,B,0,pi/2,lw=3),P((0,1.9),(0,1.35),'$\\cos3x$: area $\\frac{1}{3}$',xt=[(pi/6,'$\\frac{\\pi}{6}$'),(pi/2,'$\\frac{\\pi}{2}$')],yt=[1]).area(lambda x:cos(3*x),0,pi/6,G).f(lambda x:cos(3*x),G,0,pi/6,lw=3)],w=8.6,h=3.2)
p_=P((0,12.6),(0,5.2),axes=False)
for i,(t,a,b,c,k) in enumerate([('power',r'$x^2(x^3+4)^5$',r'$\frac{1}{3}u^5$',r'$\frac{1}{18}(x^3+4)^6$',B),('$e$ to the …',r'$x\,e^{x^2}$',r'$\frac{1}{2}e^u$',r'$\frac{1}{2}e^{x^2}$',G),('logarithm',r'$\frac{6x^5}{x^6+3}$',r'$\frac{1}{u}$',r'$\ln(x^6+3)$',O),('sine',r'$x\,\sin(3x^2)$',r'$\frac{1}{6}\sin\,u$',r'$-\frac{1}{6}\cos(3x^2)$',V)]):
    x0=1.3+i*2.85; p_.txt(x0+1.2,4.9,t,c=k,fs=15)
    for y,s in [(3.6,a),(2.0,b),(.4,c)]: p_.rect(x0,y,2.45,.85,fc='white',ec=k).txt(x0+1.225,y+.42,s,c=K,fs=15)
    p_.arr((x0+1.2,3.55),(x0+1.2,2.9),k).arr((x0+1.2,1.95),(x0+1.2,1.3),k)
p_.txt(.55,4.0,'in $x$',c=D,fs=14).txt(.55,2.4,'in $u$',c=D,fs=14).txt(.55,.8,'result',c=D,fs=14)
fig(3,'family','From $x$ to $u$, integrate, and back.',[p_],w=11,h=4.4)
fig(5,'bounds','The bounds must be translated: from 1 and 2 to 2 and 5.',[P((0,2.7),(0,11.5),r'$2x(x^2+1)$ over $x$',step=1,ystep=2).area(lambda x:2*x*(x*x+1),1,2,B,.3).f(lambda x:2*x*(x*x+1),K,0,2.05,lw=2.6).txt(1.62,3.2,'10.5',c=B,fs=17),P((0,5.9),(0,6.4),'$u$ over $u$',step=1,ystep=2,xl='u').area(lambda x:x,1,2,R,.3).area(lambda x:x,2,5,B,.3).f(lambda x:x,K,0,5.6,lw=2.6).txt(1.55,.55,'1.5',c=R,fs=13).txt(3.7,1.6,'10.5',c=B,fs=17)],w=9.4,h=3.6)
def _pr(ax):
    from matplotlib.patches import FancyBboxPatch as _F
    ax.set_xlim(0,12); ax.set_ylim(0,4.6); ax.axis('off')
    for i,(a_,b_) in enumerate((('$\\ln x$','$\\frac{1}{x}$'),('$\\sqrt{x}$','$\\frac{1}{2\\sqrt{x}}$'),('$\\frac{1}{x}$','$-\\frac{1}{x^2}$'),('$\\arctan x$','$\\frac{1}{1+x^2}$'))):
        x_=1.5+3*i
        for y_,t_,c_ in((3.2,a_,B),(.75,b_,O)):
            ax.add_patch(_F((x_-1.15,y_-.6),2.3,1.2,boxstyle='round,pad=0,rounding_size=.15',fc='white',ec=c_,lw=2)); ax.text(x_,y_,t_,ha='center',va='center',fontsize=19)
        ax.annotate('',xy=(x_,1.42),xytext=(x_,2.55),arrowprops=dict(arrowstyle='-|>',lw=1.8,color=D))
fig(2,'pairs','Above the inside function, below its derivative. If you see both, substitute.',[P((0,1),(0,1),axes=False).op(_pr)],w=8,h=3.2)
