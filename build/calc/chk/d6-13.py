X=x
n=Symbol('n',positive=True); lim(n/(n+1),oo,1); near(sum(.5**k/k for k in range(1,200)),.69,5e-3); near(-log(1-2.9/3),3.4,1e-3)
L=lambda a:limit(simplify(gammasimp(a.subs(n,n+1)/a)),n,oo)
eq(L(X**n/(n*3**n)),X/3); eq(L(X**n/5**n),X/5); eq(L(X**n/n**2),X); eq(L(X**n/factorial(n)),0); eq(L((4*X)**n/n),4*X); eq(L((2*X)**n/n),2*X); eq(L(X**n/(2**n*sqrt(n))),X/2); eq(L(X**n/(n*4**n)),X/4); eq(L(n*X**n),X); eq(L(X**n/(n*6**n)),X/6); eq(L((5*X)**n/n**2),5*X)
near(2*log(2),1.3863,1e-4); eq(limit((2*x+2)*(2*x+1)/(x+1)**2,x,oo),4); near(1.5-1.125,.375,1e-9); near(1.5-1.125+1.125,1.5,1e-9); near(1.5-1.125+1.125-1.5**4/4,.234,2e-3); eq(sympify(4)/(1-Rational(1,3)),6)
