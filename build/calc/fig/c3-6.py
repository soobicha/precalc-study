H=np.pi/2; t=np.linspace(-1,1,801)
a=P((-1.5,1.6),(-2,3.6),'$\\arcsin x$ and $\\arccos x$',step=1,yt=[(-H,'$-\\frac{\\pi}{2}$'),(H,'$\\frac{\\pi}{2}$'),(np.pi,'$\\pi$')]).par(np.sin,lambda u:u,-H,H,B).par(np.cos,lambda u:u,0,np.pi,G).seg((-.6,-.6),(.6,.6),R,2.2).seg((-.6,H+.6),(.6,H-.6),R,2.2).txt(.98,1.95,'$\\arcsin x$',c=B,ha='center').txt(-.75,3.35,'$\\arccos x$',c=G,ha='left').txt(.12,-.5,'slope 1',c=R,ha='left',fs=12.5).txt(-.62,1.75,'slope $-1$',c=R,ha='right',fs=12.5)
b=P((-6,6.4),(-2,2.4),'$\\arctan x$',step=2,yt=[(-H,'$-\\frac{\\pi}{2}$'),(H,'$\\frac{\\pi}{2}$')]).f(np.arctan,B).dash((-6,H),(6,H)).dash((-6,-H),(6,-H)).seg((-1.3,-1.3),(1.3,1.3),R,2.2).txt(1.35,.75,'slope 1',c=R,ha='left',fs=12.5)
fig(1,'idea','$\\arcsin$ climbs, $\\arccos$ falls by the same amount. $\\arctan$ is steepest at 0.',[a,b],cols=2,w=9.6,h=4.2,wr=[1,1.35])
x_=.6;y_=np.sqrt(1-x_**2)
def tri(b,h,lo,la,lh,ti):
    s=2.6/max(b,h); B_,H_=b*s,h*s; an=np.arctan2(H_,B_)
    return P((-.6,3.9),(-.7,3),ti,axes=False,eq=True).poly([(0,0),(B_,0),(B_,H_)],'#f4f4f4',K,2).seg((B_,0),(B_,H_),R,3).seg((0,0),(B_,0),B,3).rect(B_-.18,0,.18,.18,'white',K).par(lambda u:.6*np.cos(u),lambda u:.6*np.sin(u),0,an,K,1.4).txt(.82,.26,'$y$').txt(B_+.12,H_/2,lo,c=R,ha='left').txt(B_/2,-.32,la,c=B).txt(B_/2-.2,H_/2+.28,lh,ha='right')
fig(2,'triangle','The triangles for $\\sin y=x$ and for $\\tan y=x$. The missing side comes from Pythagoras.',[tri(.8,.6,'$x$','$\\sqrt{1-x^2}$','1','$\\sin y=x$'),tri(1,.75,'$x$','1','$\\sqrt{1+x^2}$','$\\tan y=x$')],cols=2,w=8.6,h=3.4)
