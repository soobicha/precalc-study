T_=[(pi/2,'$\\frac{\\pi}{2}$'),(pi,'$\\pi$'),(1.5*pi,'$\\frac{3\\pi}{2}$'),(2*pi,'$2\\pi$')]
s=lambda x:sin(x)**2
q=P((0,6.9),(0,1.35),xt=T_,yt=[.5,1]).dash((0,.5),(6.6,.5),O,1.6).f(s,B,0,2*pi,lw=3)
for a,b,c in((0,pi/4,R),(pi/4,3*pi/4,G),(3*pi/4,5*pi/4,R),(5*pi/4,7*pi/4,G),(7*pi/4,2*pi,R)): q.area(s,a,b,c,al=.3,g=lambda x:.5)
fig(1,'half','$\\sin^2x$ swings around $\\frac{1}{2}$. Hills and valleys balance.',[q],w=7.4,h=3.3)
fig(2,'cubes','$\\sin^3x$ is narrower. Its area is $\\frac{4}{3}$ instead of 2.',[P((0,3.6),(0,1.3),xt=[(pi/2,'$\\frac{\\pi}{2}$'),(pi,'$\\pi$')],yt=[1]).area(lambda x:sin(x)**3,0,pi,O).f(sin,B,0,pi,lw=2.8).f(lambda x:sin(x)**3,O,0,pi,lw=2.8).txt(.45,.72,'$\\sin x$',c=B,ha='right').txt(1.57,.4,'$\\sin^3x$',c=O)],w=6.4,h=3.4)
