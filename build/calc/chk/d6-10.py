s_=lambda f,N,a=1:sum(f(Rational(k)) for k in range(a,N+1)); n=Symbol("n",positive=True)
A=lambda N,f:float(s_(lambda k:(-1)**(k+1)*f(k),N))
near(A(4,lambda k:1/k**2),.7986,1e-4); near(pi**2/12,.8225,1e-4); near(1/49,.0204,1e-3); near(1/51,.0196,1e-3); near(1-1/6+1/120,.84167,1e-5); near(sin(1),.84147,1e-5); near(1/5040,.0002,1e-2); near(1/120,.0083,5e-3); ok(1/400**.5<=.05); near(1000**.5,31.6,1e-3); near(A(3,lambda k:1/k**2),.861,1e-3); near(A(5,lambda k:1/k**2),.8386,1e-4)
ok(8**2>=50>7**2); near(pi**2/6-float(s_(lambda k:1/k**2,10)),.095,2e-3); near(25**1.5,125); near(1/76,.0132,4e-3); near(1/40320,.000025,1e-2); ok(720<1000<=5040)
