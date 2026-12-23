f=lambda x:x**2+2*x; eq((f(1+h)-f(1))/h,4+h); eq((f(x)-3)/(x-1),x+3); g=lambda x:x**2-4*x; lim((g(3+h)-g(3))/h,0,2); lim((x**2+1-5)/(x-2),2,4); D(x**2,2*x); D(3*x**2-x,6*x-1); eq((3*(x+h)**2-(x+h)-(3*x**2-x))/h,6*x+3*h-1)
eq(((2+h)**3-8)/h,12+6*h+h**2); eq(12*(x-2)+8,12*x-16); eq(4*(x-1)+3,4*x-1); eq(expand((2+h)**3),8+12*h+6*h**2+h**3); eq(sin(pi/6),Rational(1,2)); eq(cos(pi),-1); eq(3**5,243); eq(5**3,125)
k=lambda x:2*x**2+3; lim((k(-2+h)-k(-2))/h,0,-8); D(x**2-6*x,2*x-6); D(x**3,3*x**2); eq(3*(x+1)-1,3*x+2); lim((1/(2+h)-Rational(1,2))/h,0,-Rational(1,4)); lim((sqrt(25+h)-5)/h,0,Rational(1,10)); c=lambda t:20*t-2*t**2; eq(c(2),32); eq((c(2+h)-c(2))/h,12-2*h); eq(-2*(x-6)+4,-2*x+16)
eq(Rational(1-5,4),-1); eq(Rational(7-1,3),2)
