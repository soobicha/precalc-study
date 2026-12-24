X=x
s_=lambda f,N,a=1:sum(f(Rational(k)) for k in range(a,N+1)); n=Symbol("n",positive=True)
T=lambda f,c,k:diff(f,X,k).subs(X,c)/factorial(k)
near(T(sqrt(1+X),0,2),-1/8); near(T(sqrt(1+X),0,1),.5); near(sqrt(1.2),1.09545,1e-5); near(1.1-.04/8,1.095); eq(T(exp(3*X),0,2),Rational(9,2)); eq(T(2*X**5+X**2,1,3),20); eq(Rational(4,8)/6,Rational(1,12)); eq(T(X**4,2,2),24); eq(Rational(4,3)/6,Rational(2,9)); eq(T(1/(1+X),0,2),1); eq(T((1+X)**Rational(-1,3),0,2),Rational(2,9)); eq(T(3*X**4-X**3,-1,2),21); eq(sqrt(Rational(4))/9/6,Rational(1,27)); eq(T(log(X),1,2),-Rational(1,2)); near(cos(.2),.98007,1e-5); near(1/720,.0014,1e-2)
