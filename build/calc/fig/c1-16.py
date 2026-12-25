f=lambda x:2+(x-1)+1.1*np.sin((x-1)*np.pi*2/5)*-1
from scipy.optimize import brentq
c=brentq(lambda x:f(x)-5,1,6)
fig(1,'cross','A continuous curve from $(a,f(a))$ to $(b,f(b))$ must cross every height $L$ in between, here at $x=c$.',
 [P((-.4,7),(-.6,8),nox=True,noy=True).f(f,B,a=1,b=6).pt(1,2,'$(a,\\ f(a))$',c=B,dx=-6,dy=12,ha='center').pt(6,7,'$(b,\\ f(b))$',c=B,dx=6,dy=10).dash((0,5),(7,5),R,1.6).pt(c,5,c=R).dash((c,0),(c,5)).txt(-.22,5,'$L$',c=R).txt(c,-.4,'$c$',c=R).txt(1,-.4,'$a$').txt(6,-.4,'$b$').dash((1,0),(1,2)).dash((6,0),(6,7))],w=7,h=4.2)
g=lambda x:1+.5*x+2.6*np.sin(x*np.pi/4)
k=lambda x:1+.5*x+4.4*np.sin(np.pi*x/8)
q=lambda t:P((-.5,8.8),(-1,8.2),t,step=2,ystep=1).dash((0,3),(8.8,3),R,1.6).pt(0,1,c=B).pt(8,5,c=B)
A_=q('(a) three solutions').f(g,B,a=0,b=8)
xs=np.linspace(0,8,4001); r=[brentq(lambda x:g(x)-3,xs[i],xs[i+1]) for i in range(4000) if (g(xs[i])-3)*(g(xs[i+1])-3)<0]
for i in r: A_.pt(i,3,c=R)
B_=q('(b) goes above 5').f(k,B,a=0,b=8).pt(brentq(lambda x:k(x)-3,0,2),3,c=R)
C_=q('(c) a jump skips 3').f(lambda x:1+.2*x,B,a=0,b=4).f(lambda x:4+.25*(x-4),B,a=4,b=8).hole(4,1.8,c=B).pt(4,4,c=B)
fig(2,'many','All three go from (0, 1) to (8, 5). (a) and (b) are continuous and must take the value 3. (c) is not continuous and skips it.',[A_,B_,C_],h=4)
fig(3,'box','$f(-3)=2$ and $f(4)=10$. The promised values lie on the $y$-axis (red), the place $c$ lies on the $x$-axis (blue).',
 [P((-4.6,6.5),(-1.6,12),xt=[-3,4],yt=[2,10]).rect(-3,2,7,8,fc='#f4f4f4',ec=D,lw=1).f(lambda x:2+8*(x+3)/7+1.2*np.sin((x+3)*np.pi*2/7),K,a=-3,b=4,lw=1.8).pt(-3,2).pt(4,10,'(4, 10)',dx=8,dy=6).seg((-3,0),(4,0),B,5).seg((0,2),(0,10),R,5).txt(4.3,.9,'$c$ is here',c=B,ha='left').txt(.25,11.1,'these values are promised',c=R,ha='left').txt(-3.15,2.7,'(−3, 2)',ha='right')],w=7.4,h=4.6)
from scipy.interpolate import PchipInterpolator
X=[-2,-1,0,1,2];Y=[5,1,-3,-4,2]; s=PchipInterpolator(X,Y)
q=P((-2.7,2.8),(-5.2,6.2),step=1,ystep=2).band(-1,0,'#dff0df').band(1,2,'#dff0df').f(lambda t:float(s(t)),B,a=-2,b=2,lw=1.6,ls=(0,(4,3)))
for a,b in zip(X,Y): q.pt(a,b,'(%s, %s)'%(num(a),num(b)),c=K,dx=8 if b!=-3 else -10,dy=8 if b>-3 else -10)
fig(4,'table','The five points of the table and one possible curve. In the green intervals the curve must cross the $x$-axis.',[q],w=7,h=4.4)
_a=P((-.5,2.6),(-.8,8.2),r'(a) $e^x$ and $4-x$',step=1,ystep=2).f(lambda x:np.exp(x),B,a=-.4,b=2.08).f(lambda x:4-x,G,a=-.4,b=2.5).dash((1.074,0),(1.074,2.926),R).pt(1.074,2.926,'',c=R).txt(1.92,5.2,'$e^x$',c=B).txt(.25,4.35,'$4-x$',c=G)
_b=P((-.5,2.6),(-4.4,6.4),r'(b) $f(x)=e^x+x-4$',step=1,ystep=2).f(lambda x:np.exp(x)+x-4,B,a=-.4,b=2.1).pt(1,-.282,'',c=K).pt(2,5.389,'(2, 5.39)',dx=-62,dy=-2).pt(1.074,0,'c',c=R,dx=-3,dy=9)
fig(0,'sides','Where the two curves meet, their difference is 0.',[_a,_b],h=4)
_c=P((-3.4,3.4),(-3.4,3.4),'',step=1,ystep=1).band(-1,1,'#f4d9d6').f(lambda x:1/x,B,a=-3.2,b=-.3).f(lambda x:1/x,B,a=.3,b=3.2).pt(-1,-1,'(−1, −1)',dx=-52,dy=-14).pt(1,1,'(1, 1)',dx=8,dy=4)
fig(0,'recip','The end values are −1 and 1, but the height 0 is never taken: the function is not continuous at 0.',[_c],w=4.6,h=4.2)
