f=lambda t:t**3+t-5
eq(f(1),-3); eq(f(2),5); near(f(1.5),-.125,1e-9); near(f(1.75),2.109,1e-3); near(f(1.625),.916,1e-3); near(f(1.5625),.377,1e-3); near(nsolve(x**3+x-5,1.5),1.516,1e-3); eq(1**3+1,2); eq(8+2,10); eq(2**4,16); eq(3**4,81); near(cos(1)-1,-.46,1e-2); near(2.5**2-7,-.75); near(2.75**2-7,.5625); near(sqrt(7),2.646,1e-3)
eq(int(limit(x**3/(x**2+1),x,oo)==oo),1); eq(int(1/2**10<0.001),1)
eq(1.5**3+1.5-5,-.125); near(float(exp(1))-3,-.282,.001); near(float(exp(2))-2,5.389,.001); near(float(nsolve(exp(x)+x-4,1)),1.07,.005); near(float(exp(-1)),.368,.001); near(float(log(4)),1.386,.001); near(1/.6,1.667,.001); near(1/1024,.00098,.00001); near(float(tan(2)),-2.19,.01); near(3*3.14159/4,2.36,.005); near(1/(1+float(exp(2))),.119,.001); near(1/(1+float(exp(-3))),.953,.001)
f=2*x**3-9*x+4; eq(f.subs(x,0),4); eq(f.subs(x,1),-3); eq(f.subs(x,2),2); eq(f.subs(x,-3),-23); eq(sqrt(Rational(5,4)+5),Rational(5,2)); near(float(sin(1)),.841,.001); eq((x**2-3*x).subs(x,1),-2); eq((x**2-3*x).subs(x,4),4); eq(6-2**3,-2)
ok(all(float(tan(t/100))>-1.0 or t>157 for t in range(0,200))); near(float(tan(2.0)),-2.185,.001)
