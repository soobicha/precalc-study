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
X=lambda t:(t+3*np.cos(t))/5
q=P((-1.6,2.6),(-1.5,1.7),step=1,ystep=1).par(X,np.cos,-np.pi*2.2,np.pi*3.2,B)
q.seg((.05,1),(1.15,1),R,2.4).seg((np.pi/10-.26,-.65),(np.pi/10+.26,.65),O,2.4).pt(.6,1,'(0.6, 1)',dx=0,dy=13,ha='center').pt(np.pi/10,0,'(0.31, 0)',dx=6,dy=-9,fs=11).txt(1.2,1.12,'slope 0',c=R,ha='left',fs=13).txt(.62,.62,'2.5',c=O,ha='left',fs=13).txt(-.9,1.35,'$y=\\cos(5x-3y)$',c=B,fs=14)
q.x=(-1.6,2.6)
fig(0,'fold','A cosine wave that leans over and folds back. The slope formula still gives the right value at every point.',[q],w=7.2,h=3.9)
g=lambda D:1/(1+np.exp(-(2*D-3)))
D9=(3+np.log(9))/2
q=P((-.6,4.4),(-.12,1.22),step=1,ystep=.5,xl='dose D',yl='chance r').f(g,B,a=-.5,b=4.1).seg((.9,.2),(2.1,.8),R,2.4).seg((D9-.9,.9-.9*.18),(D9+.9,.9+.9*.18),O,2.4).pt(1.5,.5,'(1.5, 0.5)',dx=10,dy=-6).pt(D9,.9,'').txt(1.05,.68,'slope 0.5',c=R,ha='right',fs=13).txt(2.75,.78,'r = 0.9: slope 0.18',c=O,ha='left',fs=13).dash((0,1),(4.2,1))
fig(0,'logit','The logistic curve. In the middle a little more dose changes a lot, at the ends almost nothing.',[q],w=7,h=3.9)
