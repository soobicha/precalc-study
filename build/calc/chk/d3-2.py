from sympy import Function
C=Symbol('C')
def T(f,rhs): eq(diff(f,x),rhs(f))
T(3*x**2,lambda y:2*y/x); T(C*x**2,lambda y:2*y/x); T(x+1+C*exp(x),lambda y:y-x); T(2*x+2,lambda y:4*x-2*y+6); T(sqrt(x**2+9),lambda y:x/y); T(4*x**5,lambda y:5*y/x); T(3*x-1,lambda y:3*x-y+2); T(exp(-3*x)+2,lambda y:6-3*y); T(-x-1,lambda y:x+y); T(x*exp(x),lambda y:y+exp(x)); T(-3*exp(x**2),lambda y:2*x*y)
eq(diff(sin(2*x),x,2),-4*sin(2*x)); eq(diff(cos(3*x),x,2),-9*cos(3*x)); ok(set(solve(x**2-x-6,x))=={3,-2}); eq(diff(2*exp(x**3),x),6*x**2*exp(x**3)); eq(diff(sqrt(12-x),x),-1/(2*sqrt(12-x))); D(log(y)/5-log(5-y)/5,1/(y*(5-y)),y); eq((4*x-2*(2*x-3)),6)
