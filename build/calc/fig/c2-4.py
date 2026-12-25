from scipy.interpolate import PchipInterpolator as PI, CubicSpline as CS
X=[0,4,7,9,14];Y=[20,31,43,40,25]
c=CS([0,4,5.5,7,9,14],[20,31,37.6,43,40,25],bc_type='natural')
m=float(c(5,1))
def base(t=None): return P((-.8,15.4),(-3,52),t,step=2,ystep=10)
def pts(p,hot=()):
    for x,y in zip(X,Y): p.pt(x,y,c=R if x in hot else K)
    return p
s=lambda x:31+4*(x-4)
fig(1,'idea','The slope of the secant through the two closest points (red) is close to the slope of the tangent at $x=5$ (blue).',
 [pts(base().f(c,D,a=0,b=14,lw=1.6).seg((2.2,s(2.2)),(8.6,s(8.6)),R).seg((3.6,float(c(5))-1.4*m),(6.6,float(c(5))+1.6*m),B,2.4),(4,7)).txt(8.8,48.6,'secant: slope 4',c=R,ha='left').dash((5,0),(5,float(c(5)))).txt(3.7,33.6,'(4, 31)',c=R,ha='right',fs=12).txt(6.5,45.6,'(7, 43)',c=R,ha='right',fs=12)],w=7,h=4.3)
z=P((3,10),(27,47),step=1,ystep=5).seg((4,31),(7,43),B,1.8).seg((7,43),(9,40),G,1.8).seg((4,31),(9,40),R,2.6)
for x in(4,7,9): z.pt(x,Y[X.index(x)],f'({x}, {Y[X.index(x)]})',dx=(-6 if x==4 else 0 if x==7 else 8),dy=(14 if x==4 else 13 if x==7 else 6),ha='right' if x==4 else 'center' if x==7 else None)
z.txt(5.35,38.6,'4',c=B).txt(8.1,42.6,'−1.5',c=G,ha='left').txt(6.6,34.1,'1.8',c=R,ha='left')
fig(2,'sides','Three slopes around $x=7$: 4 on the left, −1.5 on the right, and 1.8 across both sides.',[z],w=6.4,h=4)
w=CS([0,2,4,5,5.8,7,8,9,11.5,14],[20,31,31,26.5,28,43,46,40,28,25],bc_type='natural'); assert float(w(5,1))<-2,float(w(5,1))
fig(3,'many','The same table, two functions. At $x=5$ one rises and the other falls. A table can only suggest.',
 [pts(base('(a) a calm curve').f(c,B,a=0,b=14)),pts(base('(b) a wild one').f(w,R,a=0,b=14))],h=4)
_a=P((2.6,9.4),(24,50),'(a) the two columns around 5',step=1,ystep=5).seg((4,31),(7,31),G,2).seg((7,31),(7,43),O,2).seg((4,31),(7,43),R,2.4).pt(4,31,'(4, 31)',dx=-22,dy=16).pt(7,43,'(7, 43)',dx=8,dy=6).txt(5.5,29.4,'3 to the right',c=G).txt(7.95,36.6,'12 up',c=O)
_b=P((0,10),(0,10),'(b) four numbers',axes=False)
for _y,_n,_t,_c in [(8.4,'4','slope: 12 over 3','#e2f2e2'),(6.1,'12','only the 12 up','#fbe0dd'),(3.8,'37','average height, no rate','#fbe0dd'),(1.5,r'$\frac{1}{4}$','upside down','#fbe0dd')]:
    _b.rect(.3,_y-.85,1.7,1.7,fc=_c,ec='#8a8f98').txt(1.15,_y,_n,fs=14).txt(5.7,_y,_t,fs=12.5)
fig(0,'steps','Only the first number is a rate. The other three are typical wrong choices.',[_a,_b],h=3.6)
_f=lambda x:.35*(x-1)**2+1
_c=P((-.4,7.2),(-.6,11.4),'',step=1,ystep=2)
_s=lambda p,q:(_f(q)-_f(p))/(q-p)
_c.f(_f,B,a=0,b=6.2)
for _p,_q,_k,_n,_x,_y in [(4,5.6,R,'right: too steep',2.1,8.6),(2.4,4,O,'left: too flat',5.95,3.9)]: _c.f(lambda x,m=_s(_p,_q):_f(4)+m*(x-4),_k,a=2.55 if _k==R else 1.4,b=6.2 if _k==R else 6.5,lw=1.6).txt(_x,_y,_n,c=_k)
_c.f(lambda x:_f(2.4)+_s(2.4,5.6)*(x-2.4),G,a=1.7,b=6.4,lw=2.2).f(lambda x:_f(4)+2.1*(x-4),K,a=2.3,b=6.4,lw=1.4).pt(4,_f(4),'').pt(2.4,_f(2.4),'').pt(5.6,_f(5.6),'').txt(3.0,6.2,'across',c=G).arr((3.3,5.75),(3.7,4.95),G,1).txt(6.75,8.6,'tangent',c=K)
fig(0,'sided','The secant across both sides (green) is parallel to the tangent (black) here.',[_c],w=6,h=4.4)
_a=P((-3,56),(-30,420),'(a) total cases',step=10,ystep=100,xl='day',yl='cases').seg((0,4),(10,24),B,2).seg((10,24),(20,104),B,2).seg((20,104),(30,264),B,2).seg((30,264),(40,344),B,2).seg((40,344),(50,364),B,2)
for _x,_y in [(0,4),(10,24),(20,104),(30,264),(40,344),(50,364)]: _a.pt(_x,_y,'')
_b=P((-3,56),(-1.4,19),'(b) new cases per day',step=10,ystep=5,xl='day',yl='cases')
for _x,_y in [(0,2),(10,8),(20,16),(30,8),(40,2)]: _b.rect(_x+.6,0,8.8,_y,fc='#f3cfa6',ec=O).txt(_x+5,_y+.8,str(_y),c=O)
fig(0,'outbreak','The slopes of the left graph are the heights of the right one.',[_a,_b],h=3.6)
