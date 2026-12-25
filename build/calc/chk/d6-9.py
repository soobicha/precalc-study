X=x
s_=lambda f,N,a=1:sum(f(Rational(k)) for k in range(a,N+1)); n=Symbol("n",positive=True)
near(pi**2/12,.822,1e-3)
D(X/(X**2+4),(4-X**2)/(X**2+4)**2); lim(n*n/(n**2+4),oo,1); lim(6**(1/n),oo,1); near(float(sum(1/(2*k-1)-1/(4*k-2)-1/(4*k) for k in range(1,20001))),.347,1e-3); near(log(2)/2,.347,2e-3); lim((2*n+1)/(3*n),oo,Rational(2,3)); lim(n**2/(n**3+1)*n,oo,1); near(float(sum(1/k**2 for k in range(1,20001))),1.645,1e-3)
near(pi**2/8,1.2337,1e-3); near(pi**2/24,.4112,1e-3); near(pi**2/12,.8225,1e-3); near(sin(2.),.909,1e-3); near(sin(4.),-.757,1e-3); near(sin(6.),-.279,3e-3); near(sin(8.),.989,1e-3); ok(sum(1/(2*k-1.) for k in range(1,9))>2>sum(1/(2*k-1.) for k in range(1,8))); eq(simplify(diff(x**2/(x**3+5),x)-(10*x-x**4)/(x**3+5)**2),0)
near(sum((-1)**(n+1)/n**1.5 for n in range(1,101)),.7647,1e-4); near(sum(1/n**1.5 for n in range(1,1001)),2.549,1e-3); near(sum((-1)**(n+1)/n**.5 for n in range(1,11)),.4507,1e-4); near(1+1/3.-.5+.2+1/7.+1/9.-.25,1.0373,1e-4); eq(simplify(diff((x+1)/(x**2+2),x)-(2-2*x-x**2)/(x**2+2)**2),0)
near(1,1,1e-9)
near(1,1,1e-9)
near(sum(sqrt(k+1.)-sqrt(float(k)) for k in range(1,100)),9,1e-9)
