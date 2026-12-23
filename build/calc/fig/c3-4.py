def con(F,xr,yr,n=900):
    X,Y=np.meshgrid(np.linspace(*xr,n),np.linspace(*yr,n)); return lambda ax:ax.contour(X,Y,F(X,Y),[0],colors=[B],linewidths=2.4,zorder=3)
def ex(X,Y):
    F=np.exp(np.clip(X*Y,-50,50))-X-Y; return F
p=P((-2.4,3.2),(-2.4,3.2),step=1,ystep=1,eq=True).op(con(ex,(-2.3,3),(-2.3,3))).seg((-1.3,1),(1.4,1),R,2.4).pt(0,1).txt(-.12,1.32,'(0, 1)',ha='right').txt(1.5,1.02,'slope 0',c=R,ha='left').txt(1.75,-1.0,'$e^{xy}=x+y$',c=B,ha='left')
fig(1,'idea','The curve $e^{xy}=x+y$ (it has two pieces). The tangent line at $(0,1)$ is level.',[p],w=5.6,h=4.8)
q=P((-4,4.4),(-.8,4.6),step=1,ystep=1,eq=True).par(lambda t:8*np.cos(t)**3*np.sin(t),lambda t:8*np.cos(t)**2*np.sin(t)**2,0,np.pi,B).seg((.8,2),(3.4,2),R,2.4).pt(2,2,'(2, 2)',dx=4,dy=9).txt(3.0,3.4,'$(x^2+y^2)^2=8x^2y$',c=B,ha='center')
fig(2,'loops','Two leaves. At $(2,2)$ the tangent line is level.',[q],w=6.4,h=4)
e=np.e
r=P((-2.2,4.6),(-2.2,4.6),step=1,ystep=1,eq=True).f(np.exp,B,a=-2.1,b=1.48).f(lambda x:np.log(x) if x>0 else np.nan,G,a=.12,b=4.4,n=900).dash((-2,-2),(4.3,4.3)).tan(np.exp,1,R,half=.42).tan(np.log,e,O,half=1.2).pt(1,e).pt(e,1).txt(1.42,3.2,'slope 2.72',c=R,ha='left').txt(3.0,.55,'slope $\\frac{1}{2.72}$',c=O,ha='left').txt(1.35,4.35,'$e^x$',c=B,ha='right').txt(4.35,1.8,'$\\ln x$',c=G,ha='center').txt(3.75,3.3,'$y=x$',c=D,ha='left')
fig(3,'mirror','In the mirror $y=x$, run and rise change places. A slope becomes one over the slope.',[r],w=5.6,h=4.8)
