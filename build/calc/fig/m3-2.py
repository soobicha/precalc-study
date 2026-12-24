from numpy import *
f=lambda x,y:sin(x)*cos(y); a,b=pi/3,pi/6; F=f(a,b); fx=cos(a)*cos(b); fy=-sin(a)*sin(b); xx=yy=-F; xy=-cos(a)*sin(b); L_=lambda x,y:F+fx*(x-a)+fy*(y-b); Q_=lambda x,y:L_(x,y)+.5*xx*(x-a)**2+xy*(x-a)*(y-b)+.5*yy*(y-b)**2
def p_(t,g):
    k=1.5; s=S3((a-2.4,a+2.4),(b-2.4,b+2.4),(-1.2,2),t,ticks=False,box=False,view=(-52,24)).surf(f,n=34,al=.8); T=linspace(-k,k,13)
    for i in range(12):
        for j in range(12): s.face3([(a+T[i+p],b+T[j+q],g(a+T[i+p],b+T[j+q])) for p,q in((0,0),(1,0),(1,1),(0,1))],fc=O,ec=O,lw=.3,al=.55)
    return s.pt(a,b,F,None,c=R,lift=10)
fig(1,'three','Height only, height and slopes, height and slopes and curving.',[p_('level',lambda x,y:F+0*x),p_('linear',L_),p_('quadratic',Q_)],w=13,h=4.4,ws=.02)
fig(2,'cosine','The parabola has the same height, slope and curving at 0.',[P((-3.4,3.4),(-1.8,1.6),None,step=1).f(cos,B,-3.3,3.3,lw=3).f(lambda x:1+0*x,G,-3.3,3.3,lw=2,ls='--').f(lambda x:1-x*x/2,R,-2.35,2.35,lw=2.6).txt(2.75,1.22,'$y=1$',c=G,fs=15).txt(2.75,-1.35,'$1-\\frac{1}{2}x^2$',c=R,fs=15).txt(3.05,-.62,'$\\cos x$',c=B,fs=15).pt(0,1,None)],w=7,h=4)
p=P((0,9.3),(0,6.2),None,axes=False); n='xyz'; col={(0,1):('#e3edf7',B),(0,2):('#fdf0e2',O),(1,2):('#e6f2e6',G)}
for i in range(3):
    for j in range(3):
        fc,c=('#eeeeee',K) if i==j else col[tuple(sorted((i,j)))]; p.rect(.2+j*3,4.2-i*2,2.85,1.85,fc=fc,ec='white',lw=2).txt(1.62+j*3,5.12-i*2,'$f_{%s%s}$'%(n[i],n[j]),c=c,fs=22)
fig(3,'mirror','The same color means the same entry.',[p],w=6,h=4)
