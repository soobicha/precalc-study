q=P((-3.6,3.6),(-2.6,2.6),axes=False,eq=True)
N=[(0,1.7,'$\\sin x$'),(2.3,0,'$\\cos x$'),(0,-1.7,'$-\\sin x$'),(-2.3,0,'$-\\cos x$')]
for x_,y_,t_ in N: q.ell(x_,y_,.85,.5,'#f4f4f4').txt(x_,y_,t_,fs=17)
def ar(a,b,c,rad): q.op(lambda ax:ax.annotate('',b,a,arrowprops=dict(arrowstyle='-|>',color=c,lw=2.4,connectionstyle='arc3,rad=%s'%rad,shrinkA=0,shrinkB=0,mutation_scale=17),zorder=5))
for a,b in(((.95,1.75),(2.4,.6)),((2.4,-.6),(.95,-1.75)),((-.95,-1.75),(-2.4,-.6)),((-2.4,.6),(-.95,1.75))): ar(a,b,B,-.25)
for a,b in(((1.8,.5),(.7,1.25)),((.7,-1.25),(1.8,-.5)),((-1.8,-.5),(-.7,-1.25)),((-.7,1.25),(-1.8,.5))): ar(a,b,G,0)
q.txt(2.1,2,'differentiate',c=B,ha='left',fs=15).txt(0,0,'integrate',c=G,fs=15)
fig(1,'ring','Outside: differentiate. Inside, the other way: integrate.',[q],w=6.8,h=4.5)
r=lambda x:1/x; l=lambda x:log(abs(x))
fig(2,'abs','The slope of $\\ln|x|$ is $\\frac{1}{x}$, also on the left.',[P((-4.4,4.6),(-3,3),'$\\frac{1}{x}$',step=1,ystep=1).f(r,B,-4.2,-.3,lw=2.8).f(r,B,.3,4.2,lw=2.8).pt(2,.5,'0.5',c=R).pt(-2,-.5,'$-0.5$',c=R,dx=-6,dy=-16,ha='right'),P((-4.4,4.6),(-3,3),'$\\ln|x|$',step=1,ystep=1).f(l,G,-4.2,-.05,lw=2.8).f(l,G,.05,4.2,lw=2.8).tan(l,2,R,1.3,2.2).tan(l,-2,R,1.3,2.2).pt(2,l(2),None,c=R).pt(-2,l(2),None,c=R).txt(2.4,1.6,'slope 0.5',c=R,fs=13).txt(-2.6,1.6,'slope $-0.5$',c=R,fs=13)],w=9.4,h=3.8)
T_=[(pi/2,'$\\frac{\\pi}{2}$'),(pi,'$\\pi$')]
fig(3,'grow','The area under $\\sin x$ from 0 is $1-\\cos x$.',[P((0,3.6),(0,1.35),'$\\sin x$',xt=T_,yt=[1]).area(sin,0,pi/2,B).area(sin,pi/2,pi,G).f(sin,K,0,pi,lw=2.8).txt(1,.35,'1',c=B,fs=18).txt(2.1,.35,'1',c=G,fs=18),P((0,3.6),(0,2.5),'$1-\\cos x$',xt=T_,yt=[1,2]).f(lambda x:1-cos(x),O,0,pi,lw=3).pt(pi/2,1,'1',c=B,dx=8,dy=-8).pt(pi,2,'2',c=G)],w=9,h=3.2)
def box(p,x,y,t,c,w=2.3): return p.rect(x,y,w,.8,fc='white',ec=c).txt(x+w/2,y+.4,t,c=c,fs=15)
p_=P((0,10.4),(0,4.6),axes=False)
for x_,a_,b_,y_,c_ in [(.3,r'$\tan x$',r'$\sec^2x$',2.5,B),(2.9,r'$\sec x$',r'$\sec x\,\tan x$',2.5,B),(5.5,r'$\cot x$',r'$-\csc^2x$',2.5,R),(8.1,r'$\csc x$',r'$-\csc x\,\cot x$',2.5,R)]:
    box(p_,x_,3.4,a_,c_); box(p_,x_,.9,b_,c_); p_.arr((x_+.85,3.35),(x_+.85,1.75),c_); p_.arr((x_+1.45,1.75),(x_+1.45,3.35),G)
p_.txt(1.0,2.55,"$'$",c=B,fs=17).txt(5.2,.35,'down: differentiate      up: integrate',c=D,fs=14)
fig(4,'pairs','Down: the derivative. Up: the integral. The two “co” functions carry a minus.',[p_],w=9.4,h=4)
fig(5,'arct',r'The area from 0 to 1 is $\frac{\pi}{4}\approx0.785$.',[P((-3.4,3.6),(0,1.25),r'$\frac{1}{1+x^2}$',step=1,ystep=.5).area(lambda x:1/(1+x*x),0,1,B,.3).f(lambda x:1/(1+x*x),B,-3.3,3.3,lw=2.8).txt(2.0,.72,'0.785',c=B,fs=15).arr((1.6,.66),(.6,.42),B),P((-3.4,3.6),(-1.8,1.9),r'$\arctan x$',step=1,yt=[(np.pi/2,r'$\frac{\pi}{2}$'),(-np.pi/2,r'$-\frac{\pi}{2}$')]).f(np.arctan,G,-3.3,3.3,lw=2.8).dash((-3.3,np.pi/2),(3.4,np.pi/2)).dash((-3.3,-np.pi/2),(3.4,-np.pi/2)).pt(1,np.pi/4,'0.785',G,8,-12)],w=9.4,h=3.4)
