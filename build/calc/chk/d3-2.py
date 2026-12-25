from sympy import Function
C=Symbol('C')
def T(f,rhs): eq(diff(f,x),rhs(f))
T(3*x**2,lambda y:2*y/x); T(C*x**2,lambda y:2*y/x); T(x+1+C*exp(x),lambda y:y-x); T(2*x+2,lambda y:4*x-2*y+6); T(sqrt(x**2+9),lambda y:x/y); T(4*x**5,lambda y:5*y/x); T(3*x-1,lambda y:3*x-y+2); T(exp(-3*x)+2,lambda y:6-3*y); T(-x-1,lambda y:x+y); T(x*exp(x),lambda y:y+exp(x)); T(-3*exp(x**2),lambda y:2*x*y)
eq(diff(sin(2*x),x,2),-4*sin(2*x)); eq(diff(cos(3*x),x,2),-9*cos(3*x)); ok(set(solve(x**2-x-6,x))=={3,-2}); eq(diff(2*exp(x**3),x),6*x**2*exp(x**3)); eq(diff(sqrt(12-x),x),-1/(2*sqrt(12-x))); D(log(y)/5-log(5-y)/5,1/(y*(5-y)),y); eq((4*x-2*(2*x-3)),6)
for_=[(4*y/x,x**4,1),(4*y/x,4*x,0),(4*y/x,-3*x**4,1),(y-2*x,2*x+2,1),(y-2*x,2*x,0),(y-2*x,exp(x)+2*x+2,1),(6-2*y,3+0*x,1),(6-2*y,exp(-2*x)+3,1),(6-2*y,exp(-2*x),0),(-y/x,5/x,1),(2*x*y,exp(x**2),1),(2*x*y,exp(2*x),0),(y-x,3*x,0),(2*x+3*y-1,-Rational(2,3)*x+Rational(1,9),1),(3*y,4*exp(3*x),1),(3*x**2*y,4*exp(x**3),1),(3*y/x,4*x**3,1),(3*y-3,4*exp(3*x)+1,1),(-x/y,sqrt(20-x**2),1),(6*x*y,exp(3*x**2),1),(1/(2*y),sqrt(x+5),1),(y**2-5*y,5+0*x,1),(y-x**2+2*x,x**2,1),(12-4*y,3+0*x,1)]
[ok((abs(N((diff(g_,x)-(f_.subs(y,g_))).subs(x,Rational(13,10))))<1e-9)==bool(w_)) for f_,g_,w_ in for_]
g_=x*exp(x); eq(diff(g_,x,2)-2*diff(g_,x)+g_,0); g_=exp(-x)+2*x; eq(diff(g_,x,2)+diff(g_,x),2); eq(-2*sin(x)+8*sin(x),6*sin(x)); near(diff(sqrt(12-x),x).subs(x,3),-1/6)
f_=4*x-3*y+2; g_=Rational(4,3)*x+Rational(2,9); eq(diff(g_,x),f_.subs(y,g_)); f_=x+2*y-2; g_=-x/2+Rational(3,4); eq(diff(g_,x),f_.subs(y,g_)); g_=20+60*exp(-x/10); eq(diff(g_,x),(20-g_)/10); g_=2*exp(x**4); eq(diff(g_,x),4*x**3*g_); near(1.1+.005,1.105,1e-6)
eq(solve(x**2-x-6,x)[0]+solve(x**2-x-6,x)[1],1)
