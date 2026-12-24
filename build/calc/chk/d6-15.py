X=x
se=lambda f,N:series(f,X,0,N).removeO()
eq(se(exp(-X**2),7),1-X**2+X**4/2-X**6/6); eq(se(X**2*sin(3*X),8),3*X**3-Rational(9,2)*X**5+Rational(81,40)*X**7); eq(se(cos(2*X),5),1-2*X**2+Rational(2,3)*X**4); eq(se(X**2*sin(X),8),X**3-X**5/6+X**7/120); near(1-1/6+1/120,.842,1e-3); near(E**2,7.389,1e-4); near(pi**2/2,4.93,1e-3); near(sum(2.**k/factorial(k) for k in range(10)),7.3887,1e-5)
eq(se(exp(4*X),3),1+4*X+8*X**2); eq(se(sin(X**2),11),X**2-X**6/6+X**10/120); eq(se(X*cos(X),6),X-X**3/2+X**5/24); near(exp(-2),.135,3e-3); eq(se(cos(X**3),13),1-X**6/2+X**12/24); eq(se(X**2*cos(X),5),X**2-X**4/2)
