f=lambda x:6/x
Lf=lambda f,a,b,n:sum(f(a+(b-a)*i/n) for i in range(n))*(b-a)/n
Rf=lambda f,a,b,n:sum(f(a+(b-a)*(i+1)/n) for i in range(n))*(b-a)/n
Mf=lambda f,a,b,n:sum(f(a+(b-a)*(i+.5)/n) for i in range(n))*(b-a)/n
near(Lf(f,1,3,4),7.7,1e-9); near(Rf(f,1,3,4),5.7,1e-9); near(Mf(f,1,3,4),6.54,1e-3); E0=float(6*log(3)); near(E0,6.5917,1e-5)
near(Lf(f,1,3,4)-E0,1.108,1e-3); near(Lf(f,1,3,8)-E0,.528,2e-3); near(Lf(f,1,3,16)-E0,.257,3e-3)
tr=lambda n:(Lf(f,1,3,n)+Rf(f,1,3,n))/2-E0
near(tr(4),.108,4e-3); near(tr(8),.028,2e-2); near(tr(16),.007,5e-2)
eq(2*(5+9+10),48); eq(2*(1+9),20); eq(10+8+36+18,72); eq(16+9+24+3,52); eq(5+16,21); eq(Lf(lambda x:x*x,0,3,3),5); eq(Rf(lambda x:x*x,0,3,3),14); eq(Mf(lambda x:x*x,0,3,3),8.75); eq(2*3+7+4*6,37); eq(2*7+6+4*2,28); near(2*(1/7+1/5+1/3),1.35,3e-3); eq(8*8/128,.5); eq(3+10+10,23); eq(13+8.5+30+10.5,62)
eq(2*(1+4+16),42); eq(2*(Rational(1,4)+1+4),10.5); eq(2*(Rational(1,7)+Rational(1,5)+Rational(1,3)),Rational(142,105)); near(.5*(8+4+8/3+2),8.33); eq(2*(3+3+11),34); eq(2*(2+6+5),26); eq(2*(6+5+1),24); eq(3*(22+15+9),138); eq(3*(30+22+15),201); eq(2*(5+1+5),22); eq(2*(2+2+10),28); eq(2*(1+5+17),46); I(x**2+1,-2,4,30); eq(2.5+1.75+1.35+1.1,6.7); eq(.25*26.8,6.7); eq(3*24.5,73.5); eq(3*17,51); eq((73.5+51)/2,62.25); eq(4+14+10+3,31); eq(2*14,28); eq(6*Rational(3,4),4.5)
near(1+2**.5+3**.5,4.146,1e-3); I(sqrt(x+1),0,3,Rational(14,3)); near(2**.5+3**.5+2,5.146,1e-3); I(x*(4-x),0,4,Rational(32,3)); eq(Rational(4+9,2)+Rational(9+16,2)+Rational(16+25,2),Rational(79,2)); I(x**2,2,5,39); eq(Rational(25,4)+Rational(49,4)+Rational(81,4),Rational(155,4)); eq((2*Rational(155,4)+Rational(79,2))/3,39); near(12*log(3),13.18,.01); eq(60+150+360+150+60,780)
near(64/3.+4,25.333,1e-3); near(7*94,658,1e-9); near((1/1.+1/1.25+1/1.5+1/1.75)/4,.7595,1e-4); near(sum(1/(1+(k+.5)/8) for k in range(8))/8,.6927,1e-4); near(sum(1/(1+k/8.) for k in range(8))/8,.7254,1e-4); near(sum(1/(1+k/8.) for k in range(8))/8-1/32.,.6941,1e-4); near((1/1.25+1/1.75)/2,.6857,1e-4); I(x**2-4,0,3,-3); eq(6.5+18+20+4,48.5)
