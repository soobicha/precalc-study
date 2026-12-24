f=lambda x:2*x*exp(-x*x/2); g=lambda u:exp(-u/2); C_=[B,G,O,V]
a=P((0,2.4),(0,1.5),'$2x\\,e^{-x^2/2}$',step=.5,ystep=.5); b=P((0,4.6),(0,1.5),'$e^{-u/2}$ with $u=x^2$',xt=[.25,1,2.25,4],ystep=.5,xl='u')
for i in range(4): a.area(f,.5*i,.5*i+.5,C_[i],al=.4); b.area(g,(.5*i)**2,(.5*i+.5)**2,C_[i],al=.4)
fig(1,'strips','Strips of the same color have the same area. The total is 1.73.',[a.f(f,K,0,2.25,lw=2.8),b.f(g,K,0,4.4,lw=2.8)],w=9.6,h=3.5)
fig(2,'squeeze','Three times narrower, so a third of the area.',[P((0,1.9),(0,1.35),'$\\cos x$: area 1',xt=[(pi/2,'$\\frac{\\pi}{2}$')],yt=[1]).area(cos,0,pi/2,B).f(cos,B,0,pi/2,lw=3),P((0,1.9),(0,1.35),'$\\cos3x$: area $\\frac{1}{3}$',xt=[(pi/6,'$\\frac{\\pi}{6}$'),(pi/2,'$\\frac{\\pi}{2}$')],yt=[1]).area(lambda x:cos(3*x),0,pi/6,G).f(lambda x:cos(3*x),G,0,pi/6,lw=3)],w=8.6,h=3.2)
