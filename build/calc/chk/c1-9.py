lim(sin(x)/x,0,1); lim((1-cos(x))/x,0,0); lim(x**2*sin(1/x),0,0); lim(sin(4*x)/x,0,4); lim(sin(3*x)/sin(5*x),0,Rational(3,5)); lim(sin(7*x)/(2*x),0,Rational(7,2)); lim(sin(9*x)/x,0,9); lim(sin(2*x)/sin(7*x),0,Rational(2,7)); lim(tan(x)/x,0,1); lim(sin(x)**2/x,0,0); lim(sin(x)/x,pi/2,2/pi); lim(sin(x)/sin(2*x),0,Rational(1,2))
near(.5/sin(.5),1.043,1e-3); near(sin(.5)/.5,.9589,1e-4); near(cos(.5),.8776,1e-4); near(sin(.1),.09983,1e-4); near(sin(.1*pi/180),.00175,4e-3); near(sin(.01*pi/180)/.01,.01745,1e-3); near(2/pi,.637,1e-3); eq(sin(4*pi/4),0)
eq((1-cos(x)**2),sin(x)**2)
for v in (.5,-.5,.2,-.2): assert 1-v*v<=float(v/sin(v))<=1+v*v and .5-v*v<=float(v/sin(v))<=1.5+v*v and 1-abs(v)<=float(v/sin(v))<=1+abs(v)
