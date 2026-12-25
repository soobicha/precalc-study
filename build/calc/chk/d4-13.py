from math import hypot
q=lambda n:sum(hypot(1/n,((i+1)/n)**2-(i/n)**2) for i in range(n))
near(q(1),1.4142,1e-4); near(q(2),1.4604,1e-4); near(q(4),1.4743,1e-4); near(q(8),1.4778,1e-4)
N=lambda e_,a,b:Integral(e_,(x,a,b)).evalf()
near(N(sqrt(1+4*x**2),0,1),1.4789,1e-4); near(N(sqrt(1+cos(x)**2),0,pi),3.820,1e-4); near(N(sqrt(1+4*x**2),0,2),4.65,1e-3); near(N(sqrt(1+x),0,3),14/3,1e-9); near(sqrt(21),4.58,1e-3); near(2/27*(10**1.5-1),2.27,2e-3); near(N(sqrt(1+9*x),0,1),2/27*(10**1.5-1),1e-9)
f=x**3/3+1/(4*x); eq(1+diff(f,x)**2,(x**2+1/(4*x**2))**2); near(N(sqrt(1+diff(f,x)**2),1,2),59/24,1e-9); near(sqrt(1+(f.subs(x,2)-f.subs(x,1))**2),2.424,2e-4); eq(1+(x/2-1/(2*x))**2,(x/2+1/(2*x))**2)
near(N(sqrt(x),1,4),14/3,1e-9); near(N(x/2+1/(2*x),1,E),(E**2+1)/4,1e-9); near((exp(2)+1)/4,2.10,2e-3); eq(expand(1+((exp(x)-exp(-x))/2)**2),expand(((exp(x)+exp(-x))/2)**2)); near((E-1/E)/2,1.18,5e-3); X=Symbol('X',positive=True); eq(diff(X**2*log(X),X),2*X*log(X)+X); near(sqrt(10),3.16,1e-3)
near(integrate(sqrt(1+9*x**4),(x,1,2)).evalf(),7.08,1e-3); eq(integrate(sqrt(1+4*x),(x,0,2)),Rational(13,3)); eq(integrate(sqrt(1+x),(x,0,8)),Rational(52,3)); near(sqrt(4+Rational(128,9)),4.27,1e-3); eq(asin(Rational(1,2)),pi/6); near(10*(E-1/E),23.5,1e-3); near(Integral(sqrt(1+4*cos(x)**2),(x,0,pi)).evalf(),5.27,1e-3); eq(integrate(sqrt(1+16*x),(x,0,3)),Rational(57,4)); near(asin(1)-asin(.8),.6435,1e-3); near(asin(.6)-asin(.4),.232,3e-3)
near(sqrt(2)+sqrt(10),4.576,1e-3); near(sum(sqrt(.25+((k+1)**2/4.-k**2/4.)**2) for k in range(4)),4.629,1e-3); near(sqrt(1.25),1.118,1e-3); near(sqrt(1.01),1.005,1e-4); near(sqrt(101),10.05,1e-3); I(x**2/2+1/(2*x**2),1,3,Rational(14,3)); near(2*3.8202,7.640,1e-3); near(sum((1+cos(pi*(k+.5)/400)**2)**.5*pi/400 for k in range(400)),3.8202,1e-3)
