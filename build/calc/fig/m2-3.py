from numpy import *
fig(0,'steps','A small step along $\\vec v$ is a step to the right and a step up.',[P((-.5,5.4),(-.5,3.7),None,eq=True,axes=False).arr((.4,.3),(4,.3),R,2.8).arr((4,.3),(4,2.9),G,2.8).arr((.4,.3),(4,2.9),B,3).pt(.4,.3,'$(x_0,y_0)$',dx=-2,dy=-14).txt(2.3,.02,'$h\\,v_1$',c=R,fs=17).txt(4.45,1.6,'$h\\,v_2$',c=G,fs=17).txt(1.85,1.85,'$h\\,\\vec v$',c=B,fs=18).txt(2.35,.6,'change: about $hv_1\\cdot f_x$',c=R,fs=12.5).txt(3.0,3.3,'change: about $hv_2\\cdot f_y$',c=G,fs=12.5)],w=6.4,h=4.4)
c_=lambda x:.35*exp(.75*x); s_=.75*c_(1.6)
def sd(t,a,b,l): 
    m=(c_(b)-c_(a))/(b-a); L_=lambda x:c_(a)+m*(x-a)
    return P((-.3,3.4),(-.3,3.6),t,xt=[],yt=[]).f(c_,B,-.2,3.05,3).f(lambda x:c_(1.6)+s_*(x-1.6),K,.2,3.3,1.8,'--').f(L_,O,.2,3.2,2.6).pt(a,c_(a),None,c=O).pt(b,c_(b),None,c=O).pt(1.6,c_(1.6),None,c=K).txt(1.1,3.1,l,c=O,fs=14)
fig(0,'sides','Black, dashed: the tangent line. The two-sided line is almost parallel to it.',[sd('one side',1.6,2.7,'too steep'),sd('both sides',.7,2.5,'almost parallel')],w=9.6,h=4.2)
f=lambda x,y:4-y*y/4+x*y/2
def S(t,w,r,c): return S3((-3,3),(-3,3),(-3,9),t,view=(32,24)).surf(f,al=.5,n=26).face3(w,D,D,1,.15).cur(r,-3,3,c,3.6,lift=9).pt(1,2,4,None,lift=9)
fig(0,'two','The same surface: a parabola in one direction, a straight line in the other.',[S('$x=1$: a parabola',[(1,-3,-3),(1,3,-3),(1,3,9),(1,-3,9)],lambda t:(1,t,f(1,t)),G),S('$y=2$: a straight line',[(-3,2,-3),(3,2,-3),(3,2,9),(-3,2,9)],lambda t:(t,2,f(t,2)),R)],w=11,h=4.6)
st=lambda x,y:where(x*x+y*y<1e-9,0,x*y*(x*x-y*y)/maximum(x*x+y*y,1e-9))
fig(0,'strange','The function $\\frac{xy(x^2-y^2)}{x^2+y^2}$. Only at the origin does the order of the derivatives matter.',[S3((-2,2),(-2,2),(-1.2,1.2),None,view=(-58,38),scale=(1,1,.5)).surf(st,n=60,al=.95).pt(0,0,0,None,c=R,lift=9)],w=7,h=4.8)
fig(0,'strip','The gradient $(y,\\,x-y)$. The dashed lines show where its parts are 0.',[vfield(cmap(P((-2.6,2.6),(-2.6,2.6),None,eq=True,step=1),lambda x,y:x*y-y*y/2,[-7,-4,-2,-1,-.3,.3,1,2,3],lab=False,lw=1.4),lambda x,y:(y,x-y),n=11,c=R).seg((-2.6,-2.6),(2.6,2.6),K,1.8,'--').seg((-2.6,0),(2.6,0),K,1.8,'--').txt(1.15,2.15,'$x-y=0$',fs=14,bg=True).txt(-2,.25,'$y=0$',fs=14,bg=True)],w=6,h=5.6)
eg=lambda x,y:cos(x)+cos(y); pp=pi
q=cmap(P((-1.7,4.8),(-1.7,4.8),None,eq=True,xt=[(pi,'$\\pi$')],yt=[(pi,'$\\pi$')]),eg,[-1.8,-1.4,-.8,-.3,0,.3,.8,1.4,1.8],lab=False,lw=1.4)
q=vfield(q,lambda x,y:(-sin(x),-sin(y)),same=False,c=R,xs=[-1.3,-.65,.65,1.3,1.95,2.5,3.78,4.4],ys=[-1.3,-.65,.65,1.3,1.95,2.5,3.78,4.4])
for x,y,t in((0,0,'peak'),(pi,pi,'low point'),(pi,0,'saddle'),(0,pi,'saddle')): q.pt(x,y,None,c=K).txt(x,y-.36 if y else y+.34,t,fs=14,bg=True)
fig(0,'egg','The gradient field of $\\cos x+\\cos y$: in at a peak, out at a low point.',[q],w=6.6,h=6.2)
g=lambda x:.6+.22*x*x
fig(0,'rise','Run and rise of the tangent line in the direction of $\\vec v$.',[P((-.3,4.6),(-.3,4.4),None,xt=[],yt=[],xl='\\mathrm{along}\\ \\vec v',yl='z').f(g,B,0,4.05,3).f(lambda x:g(1.5)+.66*(x-1.5),K,.3,4.4,2).seg((1.5,g(1.5)),(3.6,g(1.5)),R,2.8).seg((3.6,g(1.5)),(3.6,g(1.5)+.66*2.1),G,2.8).pt(1.5,g(1.5),None).txt(2.55,g(1.5)-.28,'run $h\\,\\Vert\\vec v\\Vert$',c=R,fs=15).txt(3.68,1.62,'rise',c=G,fs=15,ha='left').txt(3.68,1.3,'$h\\,\\nabla_{\\vec v}f$',c=G,fs=15,ha='left')],w=7,h=4.8)
b=P((-.4,6.6),(-.4,6.2),None,eq=True,step=1,xl='A',yl='B').par(lambda t:5*cos(t),lambda t:5*sin(t),0,pi/2,B,3.2)
for v,c,l in((15,D,1.4),(20,D,1.4),(25,O,2.8)):
    pts=[(v/4-.75*yy,yy) for yy in linspace(float(maximum(-.2,(v/4-6.4)/.75)),float(minimum(6,(v/4+.2)/.75)),2)]; b.seg(pts[0],pts[1],c,l,'-' if v==25 else '--')
b.arr((0,0),(4,3),R,3).pt(4,3,'(4, 3)',c=K,dx=12,dy=6).txt(2.35,5.5,'25 dollars',c=O,fs=14,ha='left').txt(4.7,.45,'20',c=D,fs=13,bg=True).txt(3.4,.45,'15',c=D,fs=13,bg=True).txt(1.75,1.9,'pay $(4,3)$',c=R,fs=14,ha='right',bg=True)
fig(0,'budget','The blue circle: 25 points of energy. The line for 25 dollars touches it.',[b],w=6.8,h=5.8)
