f=lambda x:.17*x**2+.9
def pan(t,b,lb,note):
    m=.17*2*2; s=(f(b)-f(2))/(b-2)
    return P((-.3,6.6),(-1.5,7),t,xt=[(2,'$a$'),(b,lb)],noy=True).f(f,K,a=.2,b=6).seg((1.1,f(2)-.9*s),(b+.8,f(b)+.8*s),R).seg((.2,f(2)-1.8*m),(6,f(2)+4*m),B).pt(2,f(2)).pt(b,f(b),c=R).dash((2,0),(2,f(2))).dash((b,0),(b,f(b))).arr((b,-1.1),(b-1.9,-1.1),O,t=note,dy=-9)
fig(1,'idea','The derivative at $a$ is the slope of the blue tangent line. The red secant turns into it when the second point arrives.',[pan('(a) $\\frac{f(a+h)-f(a)}{h}$ with $h\\to 0$',5,'$a+h$','$h\\to 0$'),pan('(b) $\\frac{f(x)-f(a)}{x-a}$ with $x\\to a$',5,'$x$','$x\\to a$')],h=4.3)
q=lambda x:x*x
l=P((-2.6,2.8),(-1.6,5.4),'$f(x)=x^2$: height',step=1,ystep=1).f(q,K)
for a,c in((-1,B),(0,G),(1.5,R)): l.tan(q,a,c,half=.75).pt(a,q(a),c=c)
l.txt(-1.75,.55,'slope −2',c=B,fs=12).txt(1.0,-.75,'slope 0',c=G,fs=12).txt(1.72,1.6,'slope 3',c=R,ha='left',fs=12)
r=P((-2.6,2.8),(-3.5,4.6),"$f'(x)=2x$: slope",step=1,ystep=1).f(lambda x:2*x,K).pt(-1,-2,'(−1, −2)',c=B,dx=-10,dy=6).pt(0,0,c=G).pt(1.5,3,'(1.5, 3)',c=R,dx=-10,dy=8)
fig(2,'machine',"Same input, two questions. Every slope on the left is a height on the right.",[l,r],h=4.5)
g=lambda x:x**3
fig(3,'cube','The tangent line to $y=x^3$ at (2, 8) has slope 12.',[P((-1.6,3.2),(-9,24),step=1,ystep=4).f(g,K,a=-1.6,b=2.85).seg((.65,12*.65-16),(3.1,12*3.1-16),R).pt(2,8,'(2, 8)',dx=12,dy=-4).txt(2.95,14.5,'$y=12x-16$',c=R,ha='left')],w=6.6,h=4.4)
fig(4,'pieces','The graph of $f$. On straight pieces, the limit of the secant slope is the slope of the piece.',
 [P((-.6,10.8),(-.6,8),step=1,ystep=1,grid=True).seg((0,5),(4,1),B,2.4).seg((4,1),(7,7),B,2.4).seg((7,3),(10,3),B,2.4).pt(0,5,c=B).pt(4,1,c=B).pt(7,7,'(7, 7)',c=B,dx=8,dy=6).hole(7,3,c=B).pt(10,3,c=B).txt(2.15,3.75,'slope −1',ha='left',bg=True).txt(5.3,3.1,'slope 2',ha='left',bg=True).txt(8.6,3.5,'slope 0',bg=True)],w=7.6,h=4.6)
_a=P((-.6,4.2),(-1.2,12.6),'',step=1,ystep=2).f(lambda x:2**x,B,a=-.5,b=3.55).f(lambda x:4+(2**3.2-4)/1.2*(x-2),R,a=1.2,b=3.6,lw=1.6).dash((2,0),(2,4),K).dash((3.2,0),(3.2,2**3.2),K).dash((0,4),(2,4),K).dash((0,2**3.2),(3.2,2**3.2),K).pt(2,4,'').pt(3.2,2**3.2,'')
_a.txt(.62,4.55,'height 4',c=G).txt(.78,2**3.2+.55,r'height $2^x$',c=G).txt(2,-.95,'').txt(1.55,.5,'place 2',c=O,fs=12).txt(2.72,.5,'place x',c=O,fs=12)
fig(0,'forms',r'Heights on top, places below: $\frac{2^x-4}{x-2}$ is the slope of the red secant.',[_a],w=5.6,h=4.4)
