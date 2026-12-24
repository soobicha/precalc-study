f=lambda x:6/x
Lf=lambda f,a,b,n:sum(f(a+(b-a)*i/n) for i in range(n))*(b-a)/n
Rf=lambda f,a,b,n:sum(f(a+(b-a)*(i+1)/n) for i in range(n))*(b-a)/n
Mf=lambda f,a,b,n:sum(f(a+(b-a)*(i+.5)/n) for i in range(n))*(b-a)/n
near(Lf(f,1,3,4),7.7,1e-9); near(Rf(f,1,3,4),5.7,1e-9); near(Mf(f,1,3,4),6.54,1e-3); E0=float(6*log(3)); near(E0,6.5917,1e-5)
near(Lf(f,1,3,4)-E0,1.108,1e-3); near(Lf(f,1,3,8)-E0,.528,2e-3); near(Lf(f,1,3,16)-E0,.257,3e-3)
tr=lambda n:(Lf(f,1,3,n)+Rf(f,1,3,n))/2-E0
near(tr(4),.108,4e-3); near(tr(8),.028,2e-2); near(tr(16),.007,5e-2)
eq(2*(5+9+10),48); eq(2*(1+9),20); eq(10+8+36+18,72); eq(16+9+24+3,52); eq(5+16,21); eq(Lf(lambda x:x*x,0,3,3),5); eq(Rf(lambda x:x*x,0,3,3),14); eq(Mf(lambda x:x*x,0,3,3),8.75); eq(2*3+7+4*6,37); eq(2*7+6+4*2,28); near(2*(1/7+1/5+1/3),1.35,3e-3); eq(8*8/128,.5); eq(3+10+10,23); eq(13+8.5+30+10.5,62)
