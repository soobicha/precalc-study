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
