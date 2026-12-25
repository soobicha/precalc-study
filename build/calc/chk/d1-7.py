F=(x-1)*(x-4)/2; near(integrate(F,(x,0,1)),.92,1e-2); I(F,1,4,-2.25); near(integrate(F,(x,4,6)),4.33,1e-2); I(F,0,6,3); near(integrate(F,(x,0,4)),-1.33,1e-2); root(diff(F,x),2.5); I(4-x,0,4,8); I(x**2-9,0,3,-18); eq(2*sqrt(8+1),6); eq(-Rational(4,3)+2,Rational(2,3))
eq(20+7.5,27.5); eq(-6+4,-2)
b_=Rational(35,100)*(x-3)**2+Rational(1,2); I(b_,0,3,Rational(35,100)*9+1.5); D(Rational(4,10)*(x-3)**3/3,Rational(4,10)*(x-3)**2)
eq(-1+1+4+1-1,4); I(x**2-4*x+3,1,3,Rational(-4,3)); eq(solve(x**2-4*x+3,x)[0],1)
