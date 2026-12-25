V=lambda *q:Matrix(q); veq=lambda p,q:[eq(i,j) for i,j in zip(p,q)]
f=lambda t:V(t/pi*cos(t),t/pi*sin(t)); veq(f(pi/2),V(0,Rational(1,2))); veq(f(pi),V(-1,0)); veq(f(3*pi/2),V(0,-Rational(3,2))); veq(f(2*pi),V(2,0)); f=lambda t:V(1+3*t,2-2*t); veq(f(0),V(1,2)); veq(f(1),V(4,0)); veq(f(Rational(1,2)),V(Rational(5,2),1))
veq(V(4*cos(3*pi/2),4*sin(3*pi/2)),V(0,-4)); eq((2*x/2)**2/4*1,x**2/4); f=lambda t:V(2-2*t,5-6*t); veq(f(1),V(0,-1)); veq(f(Rational(1,2)),V(1,2)); near(2*pi/4,1.57)
T=lambda t,s:V((5+2*cos(s))*cos(t),(5+2*cos(s))*sin(t),2*sin(s)); veq(T(0,0),V(7,0,0)); veq(T(t,pi),V(3*cos(t),3*sin(t),0)); veq(T(t,0),V(7*cos(t),7*sin(t),0)); veq(T(0,pi/2),V(5,0,2)); veq(T(0,t),V(5+2*cos(t),0,2*sin(t)))
F=lambda x,y:V(y**2-4,x*y); veq(F(3,1),V(-3,3)); veq(F(3,3),V(5,9)); near(F(3,1).norm(),4.2,.05); ok(F(3,3).norm()>10); eq(V(3,4).norm(),5)
F=lambda x,y,z:V(x*z,y*z,x*y); veq(F(1,-2,3),V(3,-6,-2)); f=lambda t:V(2+3*t,-1+4*t); veq(f(1),V(5,3)); F=lambda x,y:V(y,-x); veq(F(1,0),V(0,-1)); veq(F(0,1),V(1,0)); veq(F(-1,0),V(0,1)); eq(sqrt(16+9),5); eq(cos(-pi/2),0); F=lambda x,y:V(-y,x); veq(F(2,1),V(-1,2)); eq(6+cos(pi),5)
