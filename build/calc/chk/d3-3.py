f=lambda a,b:a-b
ok(f(-1,2)==-3 and f(1,1)==0 and f(2,1)==1 and f(0,1)==-1); ok(-2*3-1==-7); ok(3*1-2==1 and 3*(-1)-(-1)==-2); ok((0+1)*(0-2)==-2); ok(1-2*(-1)==3); g=x-1; eq(diff(g,x),x-g); g=-x-1; eq(diff(g,x),x+g); ok(2*1-0==2 and 2*0-1==-1); ok(2-2*1==0 and 1-0==1); g=sqrt(4-x**2); eq(diff(g,x),-x/g)
m_=lambda e,a,b: e.subs({x:a,y:b}); eq(m_(3*y-2*x,-2,1),7); eq(m_(3*y-2*x,0,-1),-3); eq(m_(3*y-2*x,3,2),0); eq(m_(y-2*x,-3,1),7); eq(m_(x-y,-4,-2),-2); eq(m_(-x/(2*y),-1,2),Rational(1,4)); eq(m_(-x/(2*y),2,1),-1); eq(m_(-x*y,2,1),-2); near(atan(2)*180/pi,63,.01); near(atan(3)*180/pi,72,.01); near(atan(Rational(1,2))*180/pi,27,.02)
eq(m_(y-3*x,-2,-1),5); eq(m_(y-3*x,0,4),4); eq(m_(y-3*x,1,5),2); eq(m_(2*x-y,2,0),4)
D(exp(x**2/4),x*exp(x**2/4)/2)
eq(10-20/2,0); eq(10-Rational(40,4),0)
