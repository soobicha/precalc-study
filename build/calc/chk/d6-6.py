s_=lambda f,N,a=1:sum(f(Rational(k)) for k in range(a,N+1)); n=Symbol("n",positive=True)
ok(all(1/(2**k+5)<1/2**k for k in range(1,40))); ok(all(1/(k**.5-.5)>k**-.5 for k in range(1,99))); ok(all((k-1)/(k**4+3)<1/k**3 for k in range(2,99))); ok(5/7**.5<2)
lim((2*n+3)/(n**2+n)*n,oo,2); near(5/2,2.5); near(7/6*2,2.33,2e-3); lim(2**n/(2**n-1),oo,1); lim((n+4)/(n**3+2*n)*n**2,oo,1); lim(sqrt(n**3)/sqrt(n**3+1),oo,1); lim((4*n**2+1)/((n+1)*(n+2)*(n+3))*n,oo,4); ok(s_(lambda k:1/k,8,5)>.5 and s_(lambda k:1/k,32,17)>.5)
ok(all((k-3)/(k**7+2)<1/k**6 for k in range(4,99))); lim((3*n-1)*n/((n+4)*(n+6)),oo,3); lim(n**2/sqrt(n**4+7),oo,1); lim(n**2/(n**2-3),oo,1); eq(n*n**Rational(1,4),n**Rational(5,4))
