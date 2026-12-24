A_=lambda r,a,b:integrate(expand(r**2),(x,a,b))/2
near(A_(4*cos(x),-pi/3,pi/3)-A_(2+0*x,-pi/3,pi/3),4*pi/3+2*sqrt(3),1e-9); near(4*pi/3+2*sqrt(3),7.65,1e-3); near(2*(A_(2+0*x,0,pi/3)+A_(4*cos(x),pi/3,pi/2)),8*pi/3-2*sqrt(3),1e-9); near(8*pi/3-2*sqrt(3),4.91,1e-3); near(2*A_(2*sin(x),0,pi/4),pi/2-1); near(A_(sin(x),0,pi/2)+A_(1+cos(x),pi/2,pi),pi/2-1); near(pi/2-1,.571,1e-3); near(A_(1+cos(x),pi/2,pi),3*pi/8-1)
near(A_(6*sin(x),pi/6,5*pi/6)-A_(3+0*x,pi/6,5*pi/6),3*pi+9*sqrt(3)/2,1e-9); near(3*pi+9*sqrt(3)/2,17.2,2e-3); near(9*pi-A_(1+cos(x),0,2*pi),15*pi/2); near((4*pi/3+2*sqrt(3))/4,pi/3+sqrt(3)/2); near(pi/3+sqrt(3)/2,1.91,2e-3); near(2*sin(2*pi/12),1); near(1+cos(pi/6),1.87,3e-3)
eq(expand((4*cos(x)**2-2-2*cos(2*x)).rewrite(exp)),0)
