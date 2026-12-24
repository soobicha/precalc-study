X=x
s_=lambda f,N,a=1:sum(f(Rational(k)) for k in range(a,N+1)); n=Symbol("n",positive=True)
a=lambda k:3*k/(k+2)
eq(simplify(3-a(n)),6/(n+2)); near(a(5),2.143,1e-3); near(a(11),2.538,1e-3); near(a(59),2.902,1e-3); near(6/.1-2,58); near(6/.25-2,22); ok(3-a(10)>=.5 and 3-a(11)<.5); eq(s_(lambda k:2**k,6,0),127); I(X**-3,1,oo,Rational(1,2)); near(zeta(3),1.202,1e-3); eq(s_(lambda k:3**k,4,0),121); eq(s_(lambda k:Rational(1,2)**k,5),Rational(31,32)); I(X**Rational(-6,5),1,oo,5); near(zeta(1.5),2.612,1e-3); near(1/.01**2,10000)
