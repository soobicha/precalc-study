from numpy import *
f=lambda x,y:cos(x)+cos(y); a,b=.95,.6; F=f(a,b); fx,fy=-sin(a),-sin(b); xx,yy=-cos(a),-cos(b); L_=lambda x,y:F+fx*(x-a)+fy*(y-b); Q_=lambda x,y:L_(x,y)+.5*xx*(x-a)**2+.5*yy*(y-b)**2
def p_(t,g):
    k=1.35; s=S3((-1.6,3.4),(-2.2,3.2),(-1.9,2.6),t,ticks=False,box=False,view=(38,20)).surf(f,n=34,al=.85); T=linspace(-k,k,13)
    for i in range(12):
        for j in range(12): s.face3([(a+T[i+p],b+T[j+q],g(a+T[i+p],b+T[j+q])) for p,q in((0,0),(1,0),(1,1),(0,1))],fc=O,ec=O,lw=.3,al=.5)
    return s.pt(a,b,F,None,c=R,lift=10)
fig(0,'three','Height only. Height and slopes. Height, slopes and curving.',[p_('order 0: level',lambda x,y:F+0*x),p_('order 1: tangent plane',L_),p_('order 2: bent',Q_)],w=13,h=4.4,ws=.02)
fig(0,'cosine','The parabola has the same height, slope and curving at 0.',[P((-3.4,3.4),(-1.8,1.6),None,step=1).f(cos,B,-3.3,3.3,lw=3).f(lambda x:1+0*x,G,-3.3,3.3,lw=2,ls='--').f(lambda x:1-x*x/2,R,-2.35,2.35,lw=2.6).txt(2.75,1.22,'$y=1$',c=G,fs=15).txt(2.75,-1.35,'$1-\\frac{1}{2}x^2$',c=R,fs=15).txt(3.05,-.62,'$\\cos x$',c=B,fs=15).pt(0,1,None)],w=7,h=4)
def sh(t,g,z,v):
    return S3((-1.5,1.5),(-1.5,1.5),z,t,ticks=False,box=False,view=v,scale=(1,1,.8)).surf(g,n=26,al=.85).cur(lambda t:(t,0*t,g(t,0*t)),-1.5,1.5,R,3,lift=9).cur(lambda t:(0*t,t,g(0*t,t)),-1.5,1.5,G,3,lift=9)
fig(0,'shapes','Red: the cut in the $x$-direction. Green: the cut in the $y$-direction.',[sh('bowl $x^2+y^2$',lambda x,y:x*x+y*y,(0,4.6),(35,26)),sh('trough $x^2$',lambda x,y:x*x+0*y,(-.8,3.4),(25,24)),sh('saddle $x^2-y^2$',lambda x,y:x*x-y*y,(-2.4,2.4),(30,22))],w=12.4,h=4,ws=.02)
q=P((-1.9,1.9),(-1.5,1.5),None,eq=True,step=1,ystep=1); X_,Y_=meshgrid(linspace(-1.9,1.9,500),linspace(-1.5,1.5,400)); E=exp(X_)*cos(Y_)
def zone(p,Z,c,fc): return p.op(lambda ax:(ax.contourf(X_,Y_,(abs(Z)<.05).astype(float),levels=[.5,1.5],colors=[fc],alpha=.55,zorder=.5),ax.contour(X_,Y_,abs(Z),levels=[.05],colors=[c],linewidths=2,zorder=.6)))
q=zone(q,E-(1+X_+X_**2/2-Y_**2/2),B,'#9cc3e6'); q=zone(q,E-(1+X_),O,'#f0a860')
fig(0,'zone','Wrong by less than 0.05. Orange: the plane. Blue: the quadratic approximation.',[q.pt(0,0,None,c=R).txt(.62,1.25,'quadratic',c=B,fs=15,bg=True).txt(-1.0,.95,'plane',c=O,fs=15,bg=True)],w=7.4,h=5.6)
p=P((0,9.3),(0,6.2),None,axes=False); n='xyz'; col={(0,1):('#e3edf7',B),(0,2):('#fdf0e2',O),(1,2):('#e6f2e6',G)}
for i in range(3):
    for j in range(3):
        fc,c=('#eeeeee',K) if i==j else col[tuple(sorted((i,j)))]; p.rect(.2+j*3,4.2-i*2,2.85,1.85,fc=fc,ec='white',lw=2).txt(1.62+j*3,5.12-i*2,'$f_{%s%s}$'%(n[i],n[j]),c=c,fs=22)
fig(0,'mirror','The same color means the same entry.',[p],w=6,h=4)
d=cmap(P((-1.9,1.9),(-1.6,1.6),None,eq=True,axes=False),lambda x,y:x*x-4*x*y+y*y,[-4,-2,-.6,0,.6,2,4,7],'#8fa3b8',lab=False,lw=1.6)
r=1/sqrt(2); d.arr((0,0),(1.25,0),R,3.4).arr((0,0),(1.25*r,1.25*r),B,3.4).arr((0,0),(-1.25*r,1.25*r),R,3.4).pt(0,0,None).txt(1.5,-.2,'2: up',c=R,fs=15,bg=True).txt(1.22,1.12,'$-2$: down',c=B,fs=15,bg=True).txt(-1.2,1.1,'6: steeply up',c=R,fs=15,bg=True)
fig(0,'dirs','Contour lines of a saddle. The number depends on the direction.',[d],w=7,h=5.6)
g=P((-.06,.98),(3.6,6.9),None,step=.2,ystep=1,xl='\\eta',yl='\\mathrm{loss}').f(lambda t:5-5*t+7*t*t,B,0,.95,3).dash((0,5),(.714,5),D).dash((.357,3.6),(.357,4.107),D).pt(.357,4.107,'lowest: 4.11',c=R,dx=-34,dy=-19).pt(.714,5,'nothing gained',c=O,dx=10,dy=-6).pt(0,5,None,c=K).txt(.76,6.35,'too far',c=B,fs=15,bg=True)
fig(0,'rate','A parabola in the learning rate. Too small is slow, too large is worse.',[g],w=7.2,h=4.5)
