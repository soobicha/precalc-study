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
