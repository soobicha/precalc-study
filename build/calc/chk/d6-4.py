X=x
s_=lambda f,N,a=1:sum(f(Rational(k)) for k in range(a,N+1)); n=Symbol("n",positive=True)
I(1/(X**2+1),1,oo,pi/4); near(pi/4,.785,1e-3); near(Sum(1/(n**2+1),(n,1,oo)).evalf(),1.077,1e-3); I(1/(2*X+1)**2,1,oo,Rational(1,6)); D(log(X)/X,(1-log(X))/X**2); D(log((X+6)/7),1/(X+6)); I(3**(-X),1,oo,1/(3*log(3))); near(1/(3*log(3)),.303,1e-2); D(log(log(X)),1/(X*log(X))); D(-1/log(X),1/(X*log(X)**2)); near(1/log(2),1.44,3e-3)
I(1/X**4,1,oo,Rational(1,3)); I(X*exp(-X**2),1,oo,1/(2*E)); near(1/(2*E),.184,1e-3); I(2**(-X),1,oo,1/(2*log(2))); near(1/(2*log(2)),.721,1e-3); near(zeta(4),1.082,1e-3); D(log(X)**2/2,log(X)/X); D(log(X**2+3)/2,X/(X**2+3)); I(X**-3,1,oo,Rational(1,2)); near(harmonic(1000)-log(1000),.58,6e-3)
