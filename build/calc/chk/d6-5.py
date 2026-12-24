X=x
s_=lambda f,N,a=1:sum(f(Rational(k)) for k in range(a,N+1)); n=Symbol("n",positive=True)
near(harmonic(10),2.93,1e-3); near(harmonic(100),5.19,1e-3); near(harmonic(1000),7.49,1e-3); near(log(10**6)+EulerGamma,14.39,1e-3); near(harmonic(10000),9.79,1e-3); near(log(10),2.3,2e-3); I(X**Rational(-3,2),1,oo,2); near(zeta(1.5),2.61,1e-3); near(zeta(2),1.645,1e-3); I(X**Rational(-101,100),1,oo,100); eq(n*n**Rational(1,3),n**Rational(4,3)); eq(sqrt(n)/n**2,n**Rational(-3,2)); ok(2**5>25); near(1/1.2,.83,5e-3); I(X**-5,1,oo,Rational(1,4)); eq(Rational(1,4)/(1-Rational(1,4)),Rational(1,3))
