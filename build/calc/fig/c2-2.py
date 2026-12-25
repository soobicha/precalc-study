f=lambda x:.17*x**2+.9
def pan(t,lab,wid,a=2,b=5):
    return P((-.3,6.4),(-1.25,7),t,xt=[(a,'$4$'),(b,lab)],noy=True).f(f,K,a=.2,b=6).seg((a-.9,f(a)-.9*1.19),(b+.7,f(b)+.7*1.19),R).pt(a,f(a)).pt(b,f(b),c=R).arr((a,-.85),(b,-.85),B,both=True,t=wid,dy=8).dash((a,0),(a,f(a))).dash((b,0),(b,f(b)))
fig(1,'idea','The slope of the secant is height over width: $\\frac{f(a+h)-f(a)}{h}$.',
 [P((-.3,6.9),(-.5,7),xt=[(2,'$a$'),(5,'$a+h$')],noy=True).f(f,K,a=.2,b=6).seg((1.1,f(2)-.9*1.19),(5.7,f(5)+.7*1.19),R).pt(2,f(2),'$(a,f(a))$',dx=-6,dy=12).pt(5,f(5),'$(a+h,\\ f(a+h))$',c=R,dx=-10,dy=10).arr((2,f(2)),(5,f(2)),B,t='$h$',dy=-10).arr((5,f(2)),(5,f(5)),G).txt(5.12,3.2,'$f(a+h)-f(a)$',c=G,ha='left').dash((2,0),(2,f(2))).dash((5,0),(5,f(2)))],w=7.4,h=4.3)
fig(2,'names','One secant, two names for its second input. In (a) you name the step, in (b) you name the place where it ends. $t=4+h$.',
 [pan('(a) slope $\\frac{f(4+h)-f(4)}{h}$','$4+h$','$h$'),pan('(b) slope $\\frac{f(t)-f(4)}{t-4}$','$t$','$t-4$')],h=4.2)
def ln(t,s,e,l):
    return P((0,10),(-1,1.2),t,axes=False).seg((0,0),(10,0),K,1.4).pt(s,0,ms=8).pt(e,0,c=R,ms=8).txt(s,-.5,'$a$').txt(e,-.5,'$a+h$',c=R).arr((s,.45),(e,.45),B,t=l,dy=9)
fig(3,'short','$h$ may be positive or negative. The formula for the slope does not change: for negative $h$ both differences change their sign.',[ln('(a) $h>0$',3,7,'step $h$ to the right'),ln('(b) $h<0$',7,3,'step $h$ to the left')],h=1.9)
from scipy.interpolate import PchipInterpolator as PI
g=PI([-.4,0,1,2,3,4,5.2,6,7,8,8.8],[7.4,6,3.75,3,3.25,3.8,5.05,5.4,4.7,2.8,1.1])
p=P((-.6,9.4),(-.6,7.6),step=2,ystep=1).f(g,B,a=-.3,b=8.7)
for x,n,dx,dy in((2,'B',0,-14),(4,'C',10,-10),(6,'D',4,12),(8,'E',12,6)): p.seg((0,6),(x,float(g(x))),R if n=='D' else D,2 if n=='D' else 1.3,'-' if n=='D' else '--').pt(x,float(g(x)),n,dx=dx,dy=dy)
p.pt(0,6,'A(0, 6)',dx=10,dy=9)
fig(4,'read','$\\frac{f(x)-6}{x}$ is the slope of the line from A to the point at $x$. All four lines fall. The one to D is the flattest, so its slope is the greatest.',[p],w=7.2,h=4.3)
_a=P((-.8,8.2),(-1.2,3),'',step=1,ystep=1).f(np.log,B,a=.32,b=8).f(lambda x:1+(np.log(6)-1)/(6-np.e)*(x-np.e),R,a=.6,b=7.9,lw=1.6).arr((np.e,1),(6,1),G,1.6).arr((6,1),(6,np.log(6)),O,1.6).pt(np.e,1,'P(e, 1)',dx=-52,dy=10).pt(6,np.log(6),'Q(x, ln x)',dx=-46,dy=14).txt(4.4,.72,'x − e',c=G).txt(6.85,1.38,'ln x − 1',c=O)
fig(0,'lnsec','The fixed point has numbers, the moving point has letters. Width x − e, height difference ln x − 1.',[_a],w=6,h=3.6)
_f=lambda x:2+1.0417*x-.3125*x*x
_b=P((-2.6,2.6),(-.9,4.2),'',step=1,ystep=1,xt=[],yt=[1,2,3]).f(lambda x:2+x,'#8a8f98',a=-2.4,b=2,lw=1.4).f(_f,B,a=-1.7,b=1.65).seg((-1.2,_f(-1.2)),(0,2),R,2.4).seg((0,2),(1.2,_f(1.2)),G,2.4).seg((-1.2,_f(-1.2)),(1.2,_f(1.2)),O,1.6).dash((-1.2,0),(-1.2,_f(-1.2)),K).dash((1.2,0),(1.2,_f(1.2)),K)
_b.pt(-1.2,_f(-1.2),'').pt(0,2,'(0, 2)',dx=-46,dy=6).pt(1.2,_f(1.2),'').txt(-1.2,-.3,'−a').txt(1.2,-.3,'a').txt(1.65,4.0,'slope 1',c='#6b7078').txt(-1.0,1.35,'left',c=R).txt(.95,2.3,'right',c=G).txt(.45,1.25,'long',c=O).arr((.35,1.42),(.1,1.6),O,1)
fig(0,'letters','Three secants of one curve. The left one is steeper than slope 1, the right one is flatter.',[_b],w=5.6,h=4.4)
