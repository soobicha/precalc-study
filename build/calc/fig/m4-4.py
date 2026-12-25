from numpy import *
def D_(t,k):
    p=P((-1.9,2.3),(-1.6,1.8),t,eq=True,axes=False).par(lambda t:1.3*cos(t),lambda t:sin(t),0,2*pi,K,3); F=array((.8,.45))
    for a in linspace(0,2*pi,9)[:-1]+.2:
        z=array((1.3*cos(a),sin(a))); T=array((-1.3*sin(a),cos(a))); T/=linalg.norm(T); N=array((T[1],-T[0])); u=T if k else N; p.arr(tuple(z),tuple(z+F*.8),'#b9c3cc',2).arr(tuple(z),tuple(z+u*(F@u)*.8),B if k else R,3)
    return p
fig(0,'both','Gray: the field. Colored: the part that counts.',[D_('along: work',1),D_('across: flux',0)],w=10,h=4.4)
c=[(0,200),(100,260),(180,350),(130,460),(200,500)]; p=P((-40,290),(120,545),None,eq=True,step=100,ystep=100,xl='x',yl='y')
for i in range(4): p.arr(c[i],c[i+1],B,3.6)
for i,z in enumerate(c[:4]): p.arr(z,(z[0],z[1]-62),R,3).pt(*z,None,ms=7)
p.pt(*c[4],None,ms=7).txt(74,214,'$\\Delta\\vec s_1$',c=B).txt(163,296,'$\\Delta\\vec s_2$',c=B).txt(178,412,'$\\Delta\\vec s_3$',c=B).txt(150,500,'$\\Delta\\vec s_4$',c=B).txt(38,158,'gravity',c=R,fs=15).txt(-20,222,'start',fs=14).txt(228,505,'end',fs=14)
fig(1,'hike','Each piece: gravity dot step. The third piece goes back to the left.',[p],w=6.4,h=6)
q=P((-1.4,6.6),(-3.2,3.6),None,eq=True,xt=[-1,2,3,4,6],ystep=1); vfield(q,lambda x,y:(-y,x),n=8,c='#c3ccd4',k=.75,lw=1.4,xs=list(arange(-1,7)),ys=list(arange(-3,4)))
q.par(lambda t:3+2*cos(t),lambda t:2*sin(t),0,2*pi,K,3)
for z,F,S_,t,dx,dy in(((5,0),(0,5),(0,2),'+10',.75,.2),((3,2),(-2,3),(-2,0),'+4',.45,.35),((1,0),(0,1),(0,-2),'−2',-.5,.42),((3,-2),(2,3),(2,0),'+4',-.55,-.5)):
    o=.13 if t=='+10' else 0; q.arr(z,(z[0]+.5*S_[0],z[1]+.5*S_[1]),B,3.6).arr((z[0]+o,z[1]),(z[0]+o+.4*F[0],z[1]+.4*F[1]),R,3.4).pt(*z,None,ms=8).txt(z[0]+dx,z[1]+dy,t,fs=17,bg=True)
fig(2,'beside','Blue: the step. Red: the field. The number: their dot product.',[q],w=7,h=6)
f=lambda x,y:1.1+.42*x+.17*y*y; r=lambda t:(.5+3*t,.5+2*t-.55*sin(2*pi*t)); s=S3((0,4),(0,3),(0,4.6),None,ticks=False,box=False,view=(28,24),scale=(1,.85,.85)).face3([(0,0,0),(4,0,0),(4,3,0),(0,3,0)],fc='#eef1f4',ec='#c5ccd3',lw=1,al=.7).surf(f,n=22,al=.45)
a,b=r(0),r(1); s.cur(lambda t:(*r(t),0),0,1,K,3.4,lift=9).cur(lambda t:(*r(t),f(*r(t))),0,1,B,4,lift=9).seg3((*a,0),(*a,f(*a)),D,1.8,'--').seg3((*b,0),(*b,f(*a)),D,1.8,'--').cur(lambda t:(*b,f(*a)+(f(*b)-f(*a))*t),0,1,O,5,lift=9).cur(lambda t:(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,f(*a)),0,1,D,1.6,'--',lift=9)
s.pt(*a,0,'$A$',dx=-14,dy=-8).pt(*b,0,'$B$',dx=14,dy=-2).pt(*a,f(*a),None).pt(*b,f(*b),None).t3(b[0]+1.25,b[1]+.1,(f(*a)+f(*b))/2,'$f(B)-f(A)$',c=O,fs=17)
fig(3,'lifted','The curve on the floor and on the graph. Orange: the change of the height.',[s],w=7,h=5.4)
u=P((-1.1,4.6),(-.75,2.9),None,eq=True,axes=False).arr((0,0),(3.02,0),B,4).arr((3,0),(3,2),B,4).arr((0,0),(0,2.02),G,4).arr((0,2),(3,2),G,4).pt(0,0,None,ms=8).pt(3,2,None,ms=9).txt(0,-.33,'$(0,0)$',fs=16).txt(3.5,2.28,'$(x,y)$',fs=17).txt(1.5,-.33,'$x^2$',c=B,fs=19).txt(3.75,1,'$xy+3y^2$',c=B,fs=19).txt(-.5,1,'$3y^2$',c=G,fs=19).txt(1.5,2.33,'$x^2+xy$',c=G,fs=19)
fig(4,'build','Two ways, the same sum: $x^2+xy+3y^2$.',[u],w=7,h=4.5)
h_=P((-2.6,2.9),(-2.3,2.3),None,eq=True,axes=False)
for x in arange(-2.4,2.9,.6):
    for y in arange(-2.1,2.2,.6):
        d=x*x+y*y
        if d>.3: k=.42/d*(1 if d>1 else d); h_.arr((x,y),(x-k*y,y+k*x),'#9fb4c6',1.7,ms=9)
h_.par(lambda t:1.05*cos(t),lambda t:1.05*sin(t),0,2*pi,R,3.6).par(lambda t:2.05+.55*cos(t),lambda t:1.35+.55*sin(t),0,2*pi,G,3.6).hole(0,0).txt(0,-1.42,'around the hole: $2\\pi$',c=R,fs=16,bg=True).txt(1.75,.5,'beside it: 0',c=G,fs=16,bg=True)
fig(5,'hole','The same field, two loops.',[h_],w=6.4,h=5.4)
w=P((-.9,4.6),(-.8,2.75),None,eq=True,axes=False).poly([(0,0),(2,0),(3.5,2),(1.5,2)],fc='#cfe2f3',ec=B,al=.8).seg((-.7,0),(4.3,0),D,1.2).seg((0,0),(2,0),K,6).arr((1,0),(2.5,2),B,3.4).dash((3.5,0),(3.5,2)).arr((.35,0),(.35,1),R,3.4)
for i in range(5):
    for j in range(4): w.pt(.2+.4*i+1.5*(.14+.24*j),2*(.14+.24*j),None,c='#5b9bd5',ms=5)
w.txt(1,-.34,'piece of the net, $\\Delta s=2$',fs=16).txt(.02,1.0,'$\\hat n$',c=R,fs=20).txt(2.6,2.32,'motion $(1.5,\\,2)$',c=B,fs=16).txt(4.05,1,'height 2',fs=16,c='#4a5560')
fig(6,'flux','The water that crossed in half a second. Area: base 2 times height 2.',[w],w=7.4,h=4.7)
g=P((-4.4,14.4),(-3.6,13.6),None,eq=True,axes=False).poly([(0,0),(10,0),(10,10),(0,10)],fc='#eef4ea',ec=K,al=1)
for v in(2,5,8): g.arr((9.6,v),(12.1,v),R,3.4).arr((v,9.6),(v,11.1),R,3).arr((-3.6,v),(.6,v),B,3.6)
for v in(1,4,7): g.arr((v,-.55),(v+2,-.55),D,2.8)
g.txt(13.2,5,'+30',c=R,fs=19).txt(5,12.3,'+10',c=R,fs=19).txt(-2.6,6.4,'−50',c=B,fs=19).txt(5,-2,'0',c='#4a5560',fs=19).txt(5,5.6,'county',fs=17).txt(5,4,'together −10',fs=17)
fig(7,'county','People per hour across each side. Red: out. Blue: in.',[g],w=6.6,h=6)
m=P((-1.5,3.9),(-.6,4.4),None,eq=True,step=1,ystep=1).f(lambda x:x*x/2,K,-1.5,2.95,3)
for t in(0,1,2):
    z=array((t,t*t/2)); T=array((1,t))*.85; n=array((-t,1))/sqrt(1+t*t); m.arr(tuple(z),tuple(z+T),B,3.4).arr(tuple(z),tuple(z+n),R,3.4).pt(*z,None,ms=8)
m.txt(3.45,3.5,'tangent',c=B,fs=16).txt(.62,2.75,'normal',c=R,fs=16)
fig(8,'normals','Blue: tangent. Red: unit normal, always 1 long.',[m],w=6.4,h=5.6)
X=lambda t:1.7*cos(t)+.25*cos(2*t); Y=lambda t:1.15*sin(t)-.2*sin(2*t); q=P((-2.7,3.3),(-2.1,2.2),None,eq=True,axes=False).par(X,Y,0,2*pi,K,3)
for t in(.35,2.1,4.2):
    T=array((-1.7*sin(t)-.5*sin(2*t),1.15*cos(t)-.4*cos(2*t)));T/=linalg.norm(T); z=array((X(t),Y(t))); N=array((T[1],-T[0])); q.arr(tuple(z),tuple(z+T*.95),B,3).arr(tuple(z),tuple(z+N*.8),R,3).pt(*z,None,ms=6)
q.txt(0,0,'the region is\non your left',fs=13,c='#6b7680')
fig(9,'turn','Blue: tangent. Red: outward normal.',[q],w=6,h=4.4)
def M_(t,F,k,a,b_):
    p=P((-1.75,1.75),(-2.35,1.75),t,eq=True,axes=False); vfield(p,F,n=7,c='#8fa9bf',k=k,lw=1.6,xs=list(linspace(-1.5,1.5,7)),ys=list(linspace(-1.5,1.5,7))); return p.par(cos,sin,0,2*pi,K,3).txt(0,-1.98,'along '+a+', across '+b_,fs=16)
fig(10,'four','Along and across for the unit circle.',[M_('spring $(x,y)$',lambda x,y:(x,y),.8,'0','$2\\pi$'),M_('whirl $(-y,x)$',lambda x,y:(-y,x),.8,'$2\\pi$','0'),M_('both $(x-y,x+y)$',lambda x,y:(x-y,x+y),.9,'$2\\pi$','$2\\pi$'),M_('stream $(1,0)$',lambda x,y:(1+0*x,0*y),.7,'0','0')],w=9,h=8.6,cols=2)
