s_=lambda f,N,a=1:sum(f(Rational(k)) for k in range(a,N+1)); n=Symbol("n",positive=True)
g=lambda a,r:a/(1-Rational(r)); R=Rational
eq(g(6,R(1,3)),9); eq(g(7,R(2,9)),9); eq(7*R(2,9)**2/(1-R(2,9)),R(4,9)); eq(g(R(5,2),R(1,2)),5); near(g(100,R(3,5)),250); near(g(1,R(3,5)),2.5); near(g(1,-R(3,5)),.625); eq(8+2*g(6,R(3,4)),56); eq(g(R(27,100),R(1,100)),R(3,11)); eq(g(R(513,1000),R(1,1000)),R(19,37)); eq(g(1,R(13,14)),14)
eq(4**(n-1)*R(1,5)**n,R(4,5)**n/4); eq(3**(n+1)/2**n,3*R(3,2)**n); eq(2**n*3**(1-n),3*R(2,3)**n); near(1-.5**8,.996,1e-3); near(100+60+36+21.6,217.6)
eq(g(9,R(2,3)),27); eq(g(1,-R(2,5)),R(5,7)); eq(g(1,R(8,9)),9); eq(g(2,R(1,3)),3); eq(g(R(1,6),R(5,6)),1); eq(s_(lambda k:2*3**(k-1),5),242); eq(5+2*g(3,R(3,5)),20); eq(4/(1-R(3,5)),10); eq(g(R(4,5),R(1,5)),1); eq(4*R(3)/4-4*R(2)/3,R(1,3))
F1=lambda a,r:Rational(a)/(1-Rational(r))
eq(F1(Rational(1,4),Rational(1,4)),Rational(1,3)); eq(F1(-1,-Rational(1,2)),-Rational(2,3)); eq(F1(4,-Rational(3,5)),Rational(5,2)); eq(F1(3,Rational(3,5)),Rational(15,2)); eq(F1(1,Rational(8,9)),9); eq(12+2*F1(4,Rational(1,3)),24); eq(Rational(2,5)+Rational(1,15),Rational(7,15)); near(.4+.0666667,7/15.,1e-6); near(17/90.,.188889,1e-5)
eq(F1(1,Rational(12,13)),13); eq(F1(1,-Rational(1,6)),Rational(6,7)); near(250*.6**5,19.44,1e-3); near(250*.6**10,1.51,3e-3); eq(F1(16,Rational(3,4))-8,56); near(-.2+.8-3.2+12.8-51.2,-41,1e-9); eq(Rational(36,99),Rational(4,11))
eq(F1(14,Rational(1,5)),Rational(35,2)); near(.135/.1,1.35,1e-9); near(6*.15**2,.135,1e-9); eq(Rational(75,9999),Rational(25,3333)); near(20+16/.6,46.667,1e-4); eq(F1(18,-Rational(1,2)),12); near(log(.01)/log(.6),9.015,1e-3); ok(.5**7<=.01<.5**6); ok(.8**21<=.01<.8**20); ok(.95**90<=.01<.95**89); near(5000/1.04/(1-1/1.04),125000,1e-9)
