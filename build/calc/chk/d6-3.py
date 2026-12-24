s_=lambda f,N,a=1:sum(f(Rational(k)) for k in range(a,N+1)); n=Symbol("n",positive=True)
lim((2*n+1)/(5*n),oo,Rational(2,5)); lim(n/(n+7),oo,1); lim((n+1)/n**3,oo,0); lim(3*n**2/(n**2+1),oo,3); lim(3*n/(n**2+1),oo,0); lim(5**(1/n),oo,1); lim(cos(1/n),oo,1); lim(sin(1/n),oo,0); lim((1+1/n)**n,oo,E); lim((n**2+1)/n**3,oo,0); lim(4*n/sqrt(n**2+1),oo,4)
lim((6*n**2-n)/(2*n**2+9),oo,3); lim((n+4)/(n**2*(n+1)),oo,0); lim(7**(-1/n),oo,1); lim(log((n+1)/n),oo,0); eq(gammasimp(factorial(n+2)/factorial(n)),(n+1)*(n+2)); eq(Rational(3,4)/(1-Rational(1,4)),1)
near(s_(lambda k:(2*k+1)/(5*k),1000).evalf(),400,1e-2)
