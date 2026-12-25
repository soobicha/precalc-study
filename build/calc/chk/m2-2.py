V=lambda *q:Matrix(q); veq=lambda p,q:[eq(i,j) for i,j in zip(p,q)]; gr=lambda f,*v:Matrix([diff(f,k) for k in v]); Q=Rational
z,h=symbols('z h',real=True); X,Y,Z=symbols('X Y Z',positive=True); dot=lambda p,q:sum(i*j for i,j in zip(p,q)); r2=sqrt(2)/2
g=lambda f,*pt:[diff(f,k).subs(dict(zip((x,y,z),pt))) for k in(x,y,z)[:len(pt)]]
eq(dot((3,4),(Q('0.6'),Q('0.8'))),5); eq(4*cos(pi/3),2); veq(gr(x**2*y,x,y),(2*x*y,x**2))
# step 2
veq(gr(x**2*y+3*y,x,y),(2*x*y,x**2+3)); veq(g(x**2*y+3*y,1,2),(4,4)); veq(gr(3*x*y+cos(x),x,y),(3*y-sin(x),3*x)); veq(gr(y*exp(x),x,y),(y*exp(x),exp(x))); veq(g(y*exp(x),0,5),(5,1)); veq(gr(log(X*Y*Z),X,Y,Z),(1/X,1/Y,1/Z)); veq(gr(x*y+z**2,x,y,z),(y,x,2*z)); veq(g(x*y+z**2,2,-1,3),(-1,2,6))
D(tan(x),1/cos(x)**2); eq(simplify(diff(X**sqrt(2),X)-sqrt(2)*X**(sqrt(2)-1)),0); veq(gr(x*exp(2*y),x,y),(exp(2*y),2*x*exp(2*y))); veq(g(x*exp(2*y),3,0),(1,6))
# steps 3 to 6
f=x**2+y**2; veq(gr(f,x,y),(2*x,2*y)); veq(g(f,1,2),(2,4)); veq(g(f,-2,1),(-4,2)); near(sqrt(20),4.5,.03); veq(gr(3*x-y,x,y),(3,-1))
f=2*x**2-x**4-y**2; veq(gr(f,x,y),(4*x-4*x**3,-2*y)); veq(g(f,2,0),(-24,0)); near(g(f,Q('1.1'),0)[0],-.92,.005); veq(g(f,1,0),(0,0)); veq(g(f,-1,0),(0,0)); veq(g(f,0,0),(0,0)); ok(f.subs({x:1,y:0})==1 and f.subs({x:0,y:0})==0)
veq(g(y**2,0,1),(0,2)); f=x**2/4+y**2; eq(f.subs({x:2,y:1}),2); veq(g(f,2,1),(1,2)); s=symbols('s'); eq(expand(f.subs({x:2+s,y:1+2*s})),2+5*s+Q(17,4)*s**2)
r=[i for i in solve(5*s+Q(17,4)*s**2-Q(1,10),s) if i>0][0]*sqrt(5); near(r,.044,.0002); near(Q(1,10)/r,2.3,.04); near(sqrt(5),2.24,.004)
# step 7
f=x**2-3*x*y; veq(gr(f,x,y),(2*x-3*y,-3*x)); veq(g(f,1,2),(-4,-3)); eq(dot((-4,-3),(Q(3,5),Q(4,5))),-Q(24,5)); near(f.subs({x:Q('1.006'),y:Q('2.008')}),-5.0481,.00005); eq(f.subs({x:1,y:2}),-5)
f=x*y/z; veq(gr(f,x,y,z),(y/z,x/z,-x*y/z**2)); veq(g(f,2,3,1),(3,2,-6)); eq(dot((3,2,-6),(Q(2,3),Q(1,3),-Q(2,3))),Q(20,3)); eq(Q(4,9)+Q(1,9)+Q(4,9),1); veq(g(x*y**2,3,1),(1,6)); eq(dot((1,6),(-1,2)),11)
# step 8
f=5-x**2-y**2/2; veq(g(f,1,1),(-2,-1)); eq(dot((-2,-1),(r2,r2)),-3*sqrt(2)/2); near(-3*sqrt(2)/2,-2.12,.002); eq(-6/sqrt(8),-3/sqrt(2)); t=symbols('t'); eq(diff(f.subs({x:1+t*r2,y:1+t*r2}),t).subs(t,0),-3*sqrt(2)/2); eq(dot((2,2),(Q(3,5),Q(4,5))),Q(14,5))
eq(dot((-2,-1),(-1/sqrt(5),2/sqrt(5))),0); near(1/sqrt(5),.45,.003); near(2/sqrt(5),.89,.005)
# step 9
f=x**2+y; eq(expand(f.subs({x:1+2*h,y:3+h})),4+5*h+4*h**2); eq(dot(g(f,1,3),(2,1)),5); f=x**2-x*y; veq(g(f,2,1),(3,-2)); eq(dot((3,-2),(r2,r2)),r2); eq(limit((f.subs({x:2+h*r2,y:1+h*r2})-2)/h,h,0),r2); eq(diff(cos(x)+y-z**3,z).subs(z,2),-12)
# step 10
eq(cos(pi/3),Q(1,2)); near(3*sqrt(2)/2,2.12,.002); eq(dot((2,1),(2/sqrt(5),1/sqrt(5))),sqrt(5)); eq(sqrt(Q(9,4)+4),Q(5,2)); eq(sqrt(9+16),5)
for i,w in enumerate((2,2.12,1,-.71,-2,-2.12,-1,.71)): near(2*cos(i*pi/4)+sin(i*pi/4),w,.005)
# step 11
F=lambda a,b:a*a+3*b*b; st=lambda a,b,k:(a-k*2*a,b-k*6*b); k=Q(1,10); p=(Q(2),Q(1)); eq(F(*p),7); p=st(*p,k); veq(p,(Q('1.6'),Q('0.4'))); eq(F(*p),Q('3.04')); p=st(*p,k); veq(p,(Q('1.28'),Q('0.16'))); near(F(*p),1.72,.005); p=st(*p,k); veq(p,(Q('1.024'),Q('0.064')))
k=Q(4,10); p=st(Q(2),Q(1),k); veq(p,(Q('0.4'),Q('-1.4'))); eq(F(*p),Q('6.04')); p=st(*p,k); veq(p,(Q('0.08'),Q('1.96'))); near(F(*p),11.53,.005); eq(1+4,5); eq(Q(1,4)+1,Q('1.25'))
# check yourself
veq(g(x**2-2*x*y,1,-1),(4,-2)); veq(gr(5*x*y+sin(y),x,y),(5*y,5*x+cos(y))); veq(g(x*y+y*z,2,3,-1),(3,1,3)); veq(gr(sin(x*y*z),x,y,z),(y*z*cos(x*y*z),x*z*cos(x*y*z),x*y*cos(x*y*z))); veq(g(x**2+4*y**2,2,1),(4,8)); eq((x**2+4*y**2).subs({x:2,y:1}),8)
eq(Q(1,5)*Q(1,2),Q(1,10)); veq(g(x*y*z,1,2,3),(6,3,2)); eq(dot((6,3,2),(Q(2,3),-Q(2,3),Q(1,3))),Q(8,3)); eq(g(sin(y**2)-2*x*y,3,0)[1],-6); veq(g(x**2+x*y,1,1),(3,1)); eq(dot((3,1),(r2,-r2)),sqrt(2)); veq(g(x**2*y,-1,2),(-4,1)); near(-3/sqrt(2),-2.12,.002)
veq(g(20-x**2-y,1,2),(-2,-1)); eq(dot((-2,-1),(3,-1)),-5); veq(g(x**2+10*y**2,3,1),(6,20)); eq(Q('2.7')**2,Q('7.29')); eq(9+10,19); eq(diff(x**2*exp(y),x,y),2*x*exp(y))
veq(gr(x**2-y**2,x,y),(2*x,-2*y)); veq(g(x**2-y**2,2,0),(4,0)); veq(g(x**2-y**2,0,2),(0,-4)); veq(gr(x**2+y**2+7,x,y),(2*x,2*y)); veq(g(sqrt(x**2+y**2),3,4),(Q(3,5),Q(4,5))); veq(g(x*y,1,2),(2,1)); eq(Q(dot((2,1),(3,4)),5),2)
veq(g(x**2-3*y,2,1),(4,-3)); eq(dot((4,-3),(3,4)),0)
