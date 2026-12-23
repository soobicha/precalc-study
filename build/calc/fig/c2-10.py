fig(1,'idea','The area is $f\\cdot g$. When both sides grow, two strips are added: $f\'g$ (blue) and $fg\'$ (green), each times $h$. The corner has $h^2$ and does not count.',
 [P((-1,6.6),(-.7,4.9),axes=False,eq=True).rect(0,0,5,3.3,'#ececec',K).rect(5,0,.75,3.3,'#d6e4f5',B).rect(0,3.3,5,.65,'#dcefdc',G).rect(5,3.3,.75,.65,'#f6d5cf',R).txt(2.5,1.65,'area $f\\cdot g$',fs=16).txt(5.37,1.65,"$f'h\\cdot g$",c=B,rot=90,fs=14).txt(2.5,3.62,"$f\\cdot g'h$",c=G,fs=14).txt(2.5,-.3,'width $f$').txt(5.4,-.3,"$f'h$",c=B).txt(-.25,1.65,'height $g$',rot=90).txt(-.4,3.62,"$g'h$",c=G)],w=6.4,h=4.4)
p=P((0,8),(0,4),axes=False)
for x,y,t,c in((2.2,3,'$x^2$',G),(5.8,3,'$\\sin x$',B),(2.2,1,'$2x$',B),(5.8,1,'$\\cos x$',G)): p.rect(x-.95,y-.5,1.9,1,'white',c).txt(x,y,t,c=c,fs=17)
p.txt(-.3,3,'function',c=D,ha='left',fs=12).txt(-.3,1,'derivative',c=D,ha='left',fs=12).txt(2.2,3.8,'first',c=D,fs=12).txt(5.8,3.8,'second',c=D,fs=12).seg((3.2,1.3),(4.8,2.7),B,2).seg((3.2,2.7),(4.8,1.3),G,2).txt(7.0,2.0,'$2x\\sin x+x^2\\cos x$',ha='left',fs=15)
p.x=(-.35,10.6)
fig(2,'cross','Multiply crosswise and add. Blue: derivative of the first times the second. Green: the first times the derivative of the second.',[p],w=8,h=3)
f=lambda x:x*np.exp(x)
fig(3,'xex','$y=x\\,e^x$ is level at $x=-1$, because $y\'=e^x(1+x)$ is 0 there.',[P((-5,1.8),(-1,3.4),xt=[(1,'1')],ystep=1).f(f,B).tan(f,-1,R,half=.9).pt(-1,-np.exp(-1)).dash((-1,0),(-1,-.37)).txt(.75,2.3,'$y=x\\,e^x$',c=B,ha='right').txt(-1,.3,'$-1$')],w=6.6,h=3.6)
