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
