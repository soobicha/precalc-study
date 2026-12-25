F=lambda q: integrate(t**2+1,(t,1,1+q))/q
near(F(1),3.3333,1e-4); near(F(Rational(1,10)),2.1033,1e-4); near(F(Rational(1,100)),2.0100,1e-4); near(1.01**2+1,2.0201,1e-9); near(1.1**2+1,2.21,1e-9); eq(((3+h)**2-9)/h,6+h); eq(x**2+7-integrate(2*t,(t,3,x)),16); I(3/x,1,E**2,6)
near(((Rational(11,10)**3/3+Rational(11,10))-(Rational(1,3)+1)).evalf(),.2103,.0001); near((7/3)**.5,1.53,.01); near((2.1033-1)**.5,1.050,.001); near((2.0100333-1)**.5,1.005,.001); eq((2+2.4)/2*.4,.88); near(sum(2*(1+.05*i)*.05 for i in range(40)),7.9); near(sum(2*(1+.005*i)*.005 for i in range(400)),7.99); I(3*x**2,0,2,8)
