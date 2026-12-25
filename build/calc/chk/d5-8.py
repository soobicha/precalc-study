A_=lambda r,a,b:integrate(expand(r**2),(x,a,b))/2
near(A_(4*cos(x),-pi/3,pi/3)-A_(2+0*x,-pi/3,pi/3),4*pi/3+2*sqrt(3),1e-9); near(4*pi/3+2*sqrt(3),7.65,1e-3); near(2*(A_(2+0*x,0,pi/3)+A_(4*cos(x),pi/3,pi/2)),8*pi/3-2*sqrt(3),1e-9); near(8*pi/3-2*sqrt(3),4.91,1e-3); near(2*A_(2*sin(x),0,pi/4),pi/2-1); near(A_(sin(x),0,pi/2)+A_(1+cos(x),pi/2,pi),pi/2-1); near(pi/2-1,.571,1e-3); near(A_(1+cos(x),pi/2,pi),3*pi/8-1)
near(A_(6*sin(x),pi/6,5*pi/6)-A_(3+0*x,pi/6,5*pi/6),3*pi+9*sqrt(3)/2,1e-9); near(3*pi+9*sqrt(3)/2,17.2,2e-3); near(9*pi-A_(1+cos(x),0,2*pi),15*pi/2); near((4*pi/3+2*sqrt(3))/4,pi/3+sqrt(3)/2); near(pi/3+sqrt(3)/2,1.91,2e-3); near(2*sin(2*pi/12),1); near(1+cos(pi/6),1.87,3e-3)
eq(expand((4*cos(x)**2-2-2*cos(2*x)).rewrite(exp)),0)
hf=Rational(1,2); J=lambda e,a,b:integrate(expand(e)/2,(t,a,b))
eq(J(16-(3+cos(t))**2,0,2*pi),13*pi/2); eq(simplify(J(25*sin(t)**2-(2+sin(t))**2,pi/6,5*pi/6)-8*pi/3-sqrt(3)),0); eq(2*J(16*sin(t)**2,0,pi/4),2*pi-4); eq(simplify(J(16*sin(2*t)**2,0,pi/6)+J(16*cos(t)**2,pi/6,pi/2)-2*pi+3*sqrt(3)/2),0); eq(J(1,0,pi)+J((1+sin(t))**2,pi,2*pi),5*pi/4-2)
eq(J((2+2*cos(t))**2-4,-pi/2,pi/2),8+pi); near(4.91/20.22,.243,2e-3); near(2.25*(2*pi-4),5.137,1e-3)
eq(simplify(J(9*cos(t)**2-(1+cos(t))**2,-pi/3,pi/3)),pi); near(2*J(4*sin(2*t)**2,0,pi/12)+J(1,pi/12,5*pi/12),.61,5e-3); near(J(4*sin(2*t)**2-1,pi/12,5*pi/12),.96,5e-3); eq(J(4*sin(2*t)**2,0,pi/2),pi/2); eq(J(3*cos(t)**2,-pi/2,pi/2),3*pi/4); near(2*J(4*sin(2*t)**2,0,pi/12),.09,2e-2)
I(2*(1-cos(x))**2,0,pi/2,3*pi/2-4); near(3*pi/2-4,.712,5e-4)
