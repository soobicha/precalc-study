p=P((0,17),(0,4.4),axes=False)
p.rect(3.3,1.6,3.6,1.7,'#e3edf8',B).txt(5.1,2.45,'first function',c=B,fs=14).rect(10.1,1.6,3.6,1.7,'#e4f2e4',G).txt(11.9,2.45,'second function',c=G,fs=14)
for a,b,t,d,c in((.9,3.2,'$x$','$\\Delta x$',K),(7,10,'$u$','$\\Delta u$',O),(13.8,16.2,'$y$','$\\Delta y$',R)): p.arr((a,2.45),(b,2.45),c,2.4).txt((a+b)/2,3.05,t,c=c,fs=18).txt((a+b)/2,1.75,d,c=c,fs=16)
p.txt(5.1,.75,'$\\frac{\\Delta u}{\\Delta x}$',c=B,fs=21).txt(11.9,.75,'$\\frac{\\Delta y}{\\Delta u}$',c=G,fs=21).txt(8.5,.75,'$\\cdot$',fs=22)
fig(1,'idea','A small change runs through both functions. The two quotients are multiplied.',[p],w=9.6,h=2.8)
u=lambda x:.25*x*x+.4
def s(d,t):
    q=P((0,4.4),(0,5),t,xt=[(2,'$x$'),(2+d,'$x+\\Delta x$')],yt=[],yl='u').f(u,B,0,4.2,lw=2.6).seg((2,u(2)),(2+d,u(2)),O,3).seg((2+d,u(2)),(2+d,u(2+d)),R,3).pt(2,u(2),None,c=K).pt(2+d,u(2+d),None,c=K).txt(2+d/2,u(2)-.32,'$\\Delta x$',c=O,fs=14).txt(2+d+.12,(u(2)+u(2+d))/2,'$\\Delta u$',c=R,ha='left',fs=14); return q
fig(2,'steps','$u$ is continuous: when $\\Delta x$ gets smaller, $\\Delta u$ gets smaller too.',[s(1.7,'larger step'),s(.75,'smaller step')],w=8.6,h=3.4,cols=2)
r=P((0,17),(0,6.4),axes=False)
def bx(x,y,w,t,c,f,fs=12.5): r.rect(x-w/2,y-.7,w,1.4,f,c).txt(x,y,t,c=c,fs=fs)
bx(2.4,5.1,4.2,'derivative of $u$\nexists',K,'#ececec'); bx(8.3,5.1,4.2,'$u$ is continuous',B,'#e3edf8'); bx(14.3,5.1,4.8,'$\\Delta x\\to0$ makes\n$\\Delta u\\to0$',B,'#e3edf8'); bx(14.3,2.9,4.8,'chain rule',G,'#e4f2e4',15); bx(8.3,2.9,4.2,'product rule',V,'#efe6f5',15); bx(11.3,.85,5.4,'quotient rule',R,'#fbe6e2',15)
r.arr((4.6,5.1),(6.1,5.1),K,2).arr((10.5,5.1),(11.8,5.1),K,2).arr((14.3,4.35),(14.3,3.7),K,2).arr((13.6,2.15),(12.3,1.6),K,2).arr((9,2.15),(10.3,1.6),K,2)
r.txt(5.35,5.55,'Step 3',fs=11.5).txt(11.15,5.55,'Step 6',fs=11.5).txt(15.2,4.0,'Step 7',fs=11.5).txt(15,1.75,'Step 8',fs=11.5)
fig(3,'map','What follows from what.',[r],w=9,h=3.7)
f=lambda x:.5*x+.9+.35*np.sin(1.4*x)
c=2
def base(t): return P((0,4.2),(0,4.2),t,xt=[(2,'$c$')],yt=[])
a=base('continuous').f(f,B,.1,4,lw=2.8).pt(2,f(2),'$f(c)$',c=B,dx=10,dy=-14)
b=base('point lifted off').f(f,B,.1,4,lw=2.8).hole(2,f(2)).pt(2,3.4,'$f(c)$',c=R,dx=10,dy=2)
d=base('jump').f(f,B,.1,1.99,lw=2.8).f(lambda x:f(x)+1.1,B,2.01,4,lw=2.8).hole(2,f(2)).pt(2,f(2)+1.1,'$f(c)$',c=R,dx=-10,dy=6,ha='right')
fig(0,'cont','Left: the curve heads for the height that is there. Middle: it heads for another height. Right: two heights, no limit.',[a,b,d],w=10,h=3.1,cols=3)
q=P((0,4),(0,3.1),step=1,ystep=1).f(lambda x:1+0*x,B,.02,1.97,lw=3).f(lambda x:2+0*x,B,2,3.8,lw=3).hole(2,1).pt(2,2,'(2, 2)',dx=34,dy=-20)
for x0,cc,t in((1,G,'slope 1'),(1.5,O,'slope 2'),(1.8,R,'slope 5')):
    m=1/(2-x0); q.seg((x0,1),(2+.75/m,2.75),cc,2.2).pt(x0,1,'',c=cc)
q.txt(.45,.62,'slopes:',c=K,fs=13).txt(1.42,.62,'2',c=O,fs=13).txt(1.8,.62,'5',c=R,fs=13).txt(1,.62,'1',c=G,fs=13)
fig(0,'jump','At a jump the secants get steeper and steeper. Their slopes have no limit.',[q],w=6.2,h=3.9)
