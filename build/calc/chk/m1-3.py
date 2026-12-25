f=lambda x,y:x**2+y**2; eq(f(2,1),5); eq(f(3,-1),10); eq(f(1,1),2); eq(f(-2,3),13); eq(2*13-6,20); eq(f(2,1)/10,Rational(1,2)); eq(3*f(2,1),15)
f=lambda x,y:x**2-y**2; eq(f(x,1),x**2-1); eq(f(1,y),1-y**2); eq(f(x,x),0); eq(f(x,-x),0)
f=lambda x,y:y*sin(x); eq(f(x,0),0); eq(f(x,2),2*sin(x)); eq(f(x,-1),-sin(x)); eq(f(pi/2,y),y)
f=lambda x,y:exp(x)*cos(y); eq(f(0,y),cos(y)); eq(f(x,0),exp(x)); f=lambda x,y:x**2+3*y; eq(f(2,y),4+3*y); f=lambda x,y:x+2*y; eq(f(6,0),6); eq(f(0,3),6)
near(sqrt(2),1.41); near(sqrt(3),1.73); f=lambda x,y:3*x-y**2; eq(f(2,1),5); eq(2*3,6); eq(-1*4,-4); f=lambda x,y:x**2+4*y**2; eq(f(x,1),x**2+4); f=lambda x,y:x*cos(y); eq(f(3,y),3*cos(y)); eq(f(x,pi),-x); eq(1*3+2*1+5*(-1),0)
V=lambda *q:Matrix(q); veq=lambda p,q:[eq(i,j) for i,j in zip(p,q)]
veq(V(1,0,1)+V(3,2,4),V(4,2,5)); veq(V(3,2,4)+V(1,-2,1),V(4,0,5)); veq(V(0,4,5)-V(2,1,0),V(-2,3,5)); veq(V(3,0,2)+V(1,4,-2),V(4,4,0)); veq(V(4,3)+V(-5,-1),V(-1,2))
