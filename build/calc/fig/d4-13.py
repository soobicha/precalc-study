f=lambda x:x*x; Q=[]
for n,t in((1,'1 piece: 1.414'),(2,'2 pieces: 1.460'),(4,'4 pieces: 1.474')):
    p=P((-.05,1.2),(-.08,1.15),title=t,step=.5,ystep=.5).f(f,B,0,1.04,lw=2.6)
    for i in range(n): a,b=i/n,(i+1)/n; p.seg((a,f(a)),(b,f(b)),R,2.4).pt(a,f(a),None,c=R,ms=6).pt(b,f(b),None,c=R,ms=6)
    Q.append(p)
fig(1,'string','The red path comes close to the curve. The curve itself is 1.479 long.',Q,w=11,h=3.6)
a=P((0,7.4),(0,5.6),axes=False,eq=True).par(lambda t:.6+t*6,lambda t:.7+4.2*t*t,0,1,B,2.8).poly([(3.4,1.63),(5.4,1.63),(5.4,3.39)],'#fdf0e3',None).seg((3.4,1.63),(5.4,1.63),O,2.6).seg((5.4,1.63),(5.4,3.39),G,2.6).seg((3.4,1.63),(5.4,3.39),R,3).txt(4.4,1.25,'$dx$',c=O,fs=18).txt(5.85,2.5,'$dy$',c=G,fs=18).txt(4.05,2.85,'$ds$',c=R,fs=18)
b=P((-.5,8.4),(-.9,4),axes=False,eq=True)
for x,m,t in((0,0,'$1$'),(2.4,1,'$\\sqrt{2}$'),(5.6,3,'$\\sqrt{10}$')): b.seg((x,0),(x+1,0),O,2.6).seg((x+1,0),(x+1,m),G,2.6).seg((x,0),(x+1,m),R,3).txt(x+.5,-.35,'1',c=O,fs=15).txt(x+.5,-.8,'slope %d'%m,fs=13).txt(x+.32,m/2+.42,t,c=R,fs=16,ha='right' if m else 'left')
fig(2,'triangle','Left: $ds$ is a hypotenuse. Right: the same width 1 gives more length if the slope is larger.',[a,b],w=11,h=4)
g=lambda x:x**3/3+1/(4*x)
p=P((.8,2.35),(.3,3.05),step=.5,ystep=.5).f(g,B,.85,2.05,lw=3).seg((1,g(1)),(2,g(2)),R,2,(0,(5,4))).pt(1,g(1),None,c=K).pt(2,g(2),None,c=K).txt(1.83,1.52,'curve: 2.458',c=B,ha='left',fs=14).txt(1.42,1.95,'straight: 2.424',c=R,ha='right',fs=14)
fig(3,'perfect','The curve is only a little longer than the straight way. That fits.',[p],w=6.2,h=3.9)
