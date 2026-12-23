D(3*x**2-5*x+7,6*x-5); D(5*x**3,15*x**2); D(x**4/8,x**3/2); D(-4*x**6,-24*x**5); D(x**3/6,x**2/2); D(2*x**3-7*x**2+3*x-100,6*x**2-14*x+3); D(x**5-2*x**3+9*x-1,5*x**4-6*x**2+9); eq(2*5-4*(-3),22); eq(-5+3*(-3),-14)
D(4*x**2+11,8*x); D(x**2/4-3*x,x/2-3); eq(diff(2*x**3-x**2+5,x).subs(x,-1),8); eq(4*(-2)+Rational(1,2)*6,-5); eq(-2-30,-32); eq(diff(x**2/50+15*x+800,x).subs(x,100),19); D(3*x**2-pi,6*x); eq(diff(4*sqrt(x),x).subs(x,16),Rational(1,2))
f=lambda x:x**2/4+Rational(2,5); g=lambda x:x/2+Rational(3,5); eq(f(2)+g(2),3); eq(diff(f(x)+g(x),x).subs(x,2),Rational(3,2)); near(.7*2*2,2.8)
