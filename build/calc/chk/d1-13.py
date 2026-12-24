F=lambda q: integrate(t**2+1,(t,1,1+q))/q
near(F(1),3.3333,1e-4); near(F(Rational(1,10)),2.1033,1e-4); near(F(Rational(1,100)),2.0100,1e-4); near(1.01**2+1,2.0201,1e-9); near(1.1**2+1,2.21,1e-9); eq(((3+h)**2-9)/h,6+h); eq(x**2+7-integrate(2*t,(t,3,x)),16); I(3/x,1,E**2,6)
