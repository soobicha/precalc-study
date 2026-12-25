A_=lambda r,a,b:integrate(expand(r**2),(x,a,b))/2
near(A_(4+0*x,0,pi/8),pi); near(A_(2*sin(x),0,pi),pi); near(A_(1+cos(x),0,2*pi),3*pi/2); near(3*pi/2,4.71,1e-3); near(A_(4*cos(3*x),-pi/6,pi/6),4*pi/3); near(A_(x+1,pi/2,pi),9.01,1e-3); near(pi**3/6,5.17,1e-3); near(A_(1+2*cos(x),2*pi/3,4*pi/3),pi-3*sqrt(3)/2,1e-9); near(pi-3*sqrt(3)/2,.544,1e-3); eq(expand((2+3*sin(x))**2/2),2+6*sin(x)+9*sin(x)**2/2)
near(A_(3+0*x,0,pi/2),9*pi/4); near((E**2-1)/4,1.60,2e-3); near(integrate(sin(x),(x,0,pi))/2,1); near(A_(10*cos(x),-pi/2,pi/2),25*pi); near(A_(2-2*sin(x),0,2*pi),6*pi); near(A_(sin(2*x),0,pi/2),pi/8)
ar=lambda r,a,b:integrate(expand(r**2)/2,(t,a,b))
near(sum([(1+cos(pi*k/12))**2/2*pi/6 for k in (1,3,5)]),2.190,1e-3); eq(ar(1+cos(t),0,pi/2),1+3*pi/8); eq(ar(1+cos(t),0,2*pi),3*pi/2); eq(ar(3+cos(t),0,2*pi),19*pi/2); near(Integral((t+cos(t))**2/2,(t,pi/2,pi)).evalf(),2.344,1e-3)
eq(ar(1-sqrt(2)*cos(t),0,pi/4),pi/4-Rational(3,4)); eq(ar(cos(t)**2,-pi/2,pi/2),3*pi/16); eq(ar(2-2*cos(t),0,pi),3*pi); eq(ar(2*sin(3*t),0,pi/3),pi/3); eq(ar(6*cos(2*t),-pi/4,pi/4),9*pi/2); eq(ar(6*t,0,pi),6*pi**3)
eq(ar(4*sin(t),pi/6,pi/3),2*pi/3); eq(ar(1+2*cos(t),-2*pi/3,2*pi/3),2*pi+3*sqrt(3)/2); eq(ar(1+2*cos(t),0,2*pi),3*pi); near(75*pi/12,19.6,2e-3); near(pi/3*4.25**2,18.9,2e-3); eq(ar(2*cos(3*t),0,pi),pi); eq(ar(1+t,1,2),Rational(19,6))
near(((3*pi/2-1)**3-(pi-1)**3)/6,6.89,2e-3); near((3*pi/2-1)**3/6,8.53,2e-3); near((pi-1)**3/6,1.64,3e-3); eq(integrate(cos(2*t)/2,(t,-pi/4,pi/4)),Rational(1,2)); eq(integrate(sin(3*t)/2,(t,0,pi/3)),Rational(1,3)); eq(ar(3+cos(2*t),0,2*pi),19*pi/2)
near(sum((1+cos((k+.5)*pi/4))**2 for k in range(4)),6,1e-9); I((5+sin(x))**2/2,0,2*pi,51*pi/2); I(2*cos(2*x)**2,0,2*pi,2*pi); I(2*cos(3*x)**2,0,pi,pi)
