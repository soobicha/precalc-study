V=lambda *q:Matrix(q); veq=lambda p,q:[eq(i,j) for i,j in zip(p,q)]; gr=lambda f,*v:Matrix([diff(f,k) for k in v]); Q=Rational
z,h=symbols('z h',real=True); X,YY=symbols('X Y',positive=True); dot=lambda p,q:sum(i*j for i,j in zip(p,q)); n,k=symbols('n k',positive=True)
g=lambda f,*pt:[diff(f,j).subs(dict(zip((x,y,z),pt))) for j in(x,y,z)[:len(pt)]]; at=lambda f,*p:f.subs(dict(zip((x,y,z),p)))
veq(g(x**2-3*y,2,5),(4,-3)); eq((Q('3.01')**2-9)/Q('0.01'),Q('6.01')); veq(gr(x**3-x*y**2,x,y),(3*x**2-y**2,-2*x*y)); veq(gr(x*y,x,y),(y,x))
# step 2
f=x**2*y-2*y; eq(at(f,3,1),7); veq(g(f,3,1),(6,7)); eq(at(f,Q('3.01'),1),Q('7.0601')); eq(at(f,3,Q('1.01')),Q('7.07')); eq((at(f,Q('3.01'),1)-at(f,Q('2.99'),1))/Q('0.02'),6); eq(at(f,Q('2.99'),1),Q('6.9401')); eq(f.subs(x,3),7*y); eq(g(x*y**2,1,3)[1],6); eq(Q('3.01')**2,Q('9.0601'))
# step 3
f=4-y**2/4+x*y/2; eq(at(f,1,2),4); eq(f.subs(x,1),4-y**2/4+y/2); eq(f.subs(y,2),3+x); veq(gr(f,x,y),(y/2,x/2-y/2)); veq(g(f,1,2),(1,-Q(1,2))); eq(diff(f,x).subs(y,-2),-1)
# steps 4 to 6
f=exp(x)*cos(2*y); eq(diff(f,x,x),f); eq(diff(f,x,y),-2*exp(x)*sin(2*y)); eq(diff(f,y,x),-2*exp(x)*sin(2*y)); eq(diff(f,y),-2*exp(x)*sin(2*y)); eq(diff(f,y,y),-4*exp(x)*cos(2*y)); eq(simplify(diff(X**n*YY**k,X,YY)-n*k*X**(n-1)*YY**(k-1)),0); eq(diff(x**4*y**5,x,y),20*x**3*y**4)
f=x*y*(x**2-y**2)/(x**2+y**2); eq(simplify(f.subs(x,h)/h-y*(h**2-y**2)/(h**2+y**2)),0); eq(limit(f.subs({x:h,y:YY})/h,h,0),-YY); eq(limit(f.subs({x:X,y:h})/h,h,0),X); eq(simplify(diff(f,x,y)-diff(f,y,x)),0); eq(simplify(f.subs(y,x)),0)
f=x**2*exp(x*y)*cos(x); eq(diff(f,y),x**3*exp(x*y)*cos(x)); eq(diff(f,y,2),x**4*exp(x*y)*cos(x)); eq(diff(f,y,y,x),4*x**3*exp(x*y)*cos(x)+x**4*y*exp(x*y)*cos(x)-x**4*exp(x*y)*sin(x)); eq(diff(f,x,y,y),diff(f,y,y,x))
# steps 7 to 9
veq(gr(x*y-y**2/2,x,y),(y,x-y)); veq(gr(z-x*y+z**2/2,x,y,z),(-y,-x,1+z)); f=cos(x)+cos(y); veq(gr(f,x,y),(-sin(x),-sin(y)))
for p,v in(((0,0),2),((pi,pi),-2),((pi,0),0)): eq(at(f,*p),v); veq(g(f,*p),(0,0))
f=x*z-y**2; veq(g(f,1,2,3),(3,-4,1)); eq(dot((3,-4,1),(1,-2,2)),13); eq(dot((2,1),(3,-1)),5); near(5/sqrt(10),1.58,.002)
# step 10
f=x**2*y-2*y; eq(Q('0.6')*6+Q('0.8')*7,Q('9.2'))
def row(hh,a1,fy,b1,r): p=3+Q('0.6')*hh; near(at(f,p,1)-7,a1,1e-5); near(p**2-2,fy,5e-5); near(at(f,p,1+Q('0.8')*hh)-at(f,p,1),b1,5e-5); near((at(f,p,1+Q('0.8')*hh)-7)/hh,r,5e-4)
[row(*i) for i in((Q('0.1'),.3636,7.3636,.5891,9.527),(Q('0.01'),.036036,7.0360,.056288,9.232),(Q('0.001'),.0036,7.0036,.005603,9.203))]
near((3+Q('0.3'))**2-2,8.89,1e-9); eq(-Q('0.8')*6+Q('0.6')*7,-Q('0.6'))
# step 11
f=cos(x*y); veq(g(f,pi/2,1),(-1,-pi/2)); eq(dot((-1,-pi/2),(3/sqrt(10),1/sqrt(10))),-(6+pi)/(2*sqrt(10))); near(-(6+pi)/(2*sqrt(10)),-1.45,.005); near(-3-pi/2,-4.57,.002)
# step 12
eq(4*4+3*3,25); eq(4**2+3**2,25); eq(5*4,20); eq(25-16,9); eq(sqrt(36+9+4),7); eq(6*6+3*3+2*2,49); eq(4*3+3*4,24)
# check yourself
eq((Q('2.01')**2-4)/Q('0.01'),Q('4.01')); f=x*cos(y); eq(diff(f,x,x),0); eq(diff(f,y,y),-x*cos(y)); eq(diff(f,x,y),-sin(y)); f=x*z*y**3+sin(z); eq(diff(f,z),x*y**3+cos(z)); eq(diff(f,z,y,y),6*x*y); D(x**2*exp(x)*sin(x),2*x*exp(x)*sin(x)+x**2*exp(x)*sin(x)+x**2*exp(x)*cos(x))
veq(gr(x-x*z+y**2,x,y,z),(1-z,2*y,-x)); veq(g(x**2+y**2-4*x,2,0),(0,0)); veq(g(x**2-3*x*y,1,-1),(5,-3)); eq(dot((5,-3),(Q(5,13),Q(12,13))),-Q(11,13)); near(-Q(11,13),-.85,.005); veq(g(exp(x*y),0,2),(2,0)); near(2/sqrt(5),.89,.005); eq(sqrt(25+144),13); eq(4+2*(-2),0); D(cos(5*x),-5*sin(5*x)); D(cos(x*y),-y*sin(x*y))
veq(g(x*y**2,3,-1),(1,-6)); eq(Q('0.8')+Q('3.6'),Q('4.4')); veq(g(x**2*y,1,2),(4,1)); eq(dot((4,1),(3,-4)),8); eq(2*Q('0.03')+Q('0.02'),Q('0.08'))
