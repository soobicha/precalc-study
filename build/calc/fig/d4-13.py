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
fig(5,'perfect','The curve is only a little longer than the straight way. That fits.',[p],w=6.2,h=3.9)
h_=lambda x:4/3*x**1.5
p=P((-.2,2.5),(-.3,4.3),step=1,ystep=1).f(h_,R,0,2,lw=4.5).seg((0,0),(2,h_(2)),D,2,(0,(5,4))).pt(0,0,None,c=K).pt(2,h_(2),None,c=K).txt(1.5,1.35,'curve: 4.33',c=R,fs=15,ha='left').txt(.95,2.35,'straight: 4.27',c=D,fs=15,ha='right')
fig(4,'power','The straight way is the lower limit for every curve between the two points.',[p],w=5.8,h=3.9)
ci=lambda x:sqrt(max(0,1-x*x))
p=P((-.1,1.25),(-.12,1.15),step=.5,ystep=.5,eq=True).f(ci,D,0,1,lw=2)
for x0,k in((0,G),(.4,O),(.8,R)):
    p.par(lambda u:np.sin(u),lambda u:np.cos(u),np.arcsin(x0),np.arcsin(min(1,x0+.2)),k,6).seg((x0,0),(x0+.2,0),k,6).dash((x0,0),(x0,ci(x0)),k).dash((x0+.2,0),(x0+.2,ci(x0+.2)),k)
p.txt(.1,1.08,'0.20',c=G,fs=14).txt(.62,.97,'0.23',c=O,fs=14).txt(1.12,.35,'0.64',c=R,fs=14)
fig(6,'circle','Three steps of 0.2 on the axis, three arcs of different length.',[p],w=5.4,h=4.4)
cb=lambda x:5*(np.exp(x/10)+np.exp(-x/10))
p=P((-12.5,13),(-1.5,18),step=5,ystep=5).f(cb,B,-10,10,lw=4).seg((-10,0),(-10,cb(10)),D,4).seg((10,0),(10,cb(10)),D,4).dash((-10,cb(10)),(10,cb(10)),O).txt(0,16.4,'straight: 20 m',c=O,fs=15,bg=True).txt(3,8.3,'cable: 23.5 m',c=B,fs=15,ha='left').pt(0,10,None,c=B)
fig(8,'cable','A hanging cable is not a parabola. Its length can be calculated exactly.',[p],w=6.8,h=3.8)
p=P((-4.2,4.2),(0,4.6),xl='slope m',yl='factor',step=1,ystep=1).f(lambda m:abs(m),D,-4,0,1.6,ls='--').f(lambda m:abs(m),D,0,4,1.6,ls='--').f(lambda m:sqrt(1+m*m),B,-4,4,2.8).pt(0,1,'1',B,8,-10).pt(1,2**.5,'1.41',O,-36,6).pt(3,10**.5,'3.16',O,8,-8)
fig(3,'factor','$\\sqrt{1+m^2}$: flat pieces cost nothing extra, steep ones cost nearly their slope.',[p],w=7,h=3.5)
q=[]
for n in (2,5,12):
    p=P((0,1.15),(0,1.15),f'{n} steps: length 2',step=1,ystep=1,eq=True).seg((0,0),(1,1),D,2)
    for i in range(n): p.seg((i/n,i/n),((i+1)/n,i/n),R,2.2).seg(((i+1)/n,i/n),((i+1)/n,(i+1)/n),R,2.2)
    q.append(p)
fig(7,'stairs','The stairs come close to the line, but their length stays 2.',q,w=8.4,h=3)
