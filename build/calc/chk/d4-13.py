from math import hypot
q=lambda n:sum(hypot(1/n,((i+1)/n)**2-(i/n)**2) for i in range(n))
near(q(1),1.4142,1e-4); near(q(2),1.4604,1e-4); near(q(4),1.4743,1e-4); near(q(8),1.4778,1e-4)
N=lambda e_,a,b:Integral(e_,(x,a,b)).evalf()
near(N(sqrt(1+4*x**2),0,1),1.4789,1e-4); near(N(sqrt(1+cos(x)**2),0,pi),3.820,1e-4); near(N(sqrt(1+4*x**2),0,2),4.65,1e-3); near(N(sqrt(1+x),0,3),14/3,1e-9); near(sqrt(21),4.58,1e-3); near(2/27*(10**1.5-1),2.27,2e-3); near(N(sqrt(1+9*x),0,1),2/27*(10**1.5-1),1e-9)
f=x**3/3+1/(4*x); eq(1+diff(f,x)**2,(x**2+1/(4*x**2))**2); near(N(sqrt(1+diff(f,x)**2),1,2),59/24,1e-9); near(sqrt(1+(f.subs(x,2)-f.subs(x,1))**2),2.424,2e-4); eq(1+(x/2-1/(2*x))**2,(x/2+1/(2*x))**2)
near(N(sqrt(x),1,4),14/3,1e-9); near(N(x/2+1/(2*x),1,E),(E**2+1)/4,1e-9); near((exp(2)+1)/4,2.10,2e-3); eq(expand(1+((exp(x)-exp(-x))/2)**2),expand(((exp(x)+exp(-x))/2)**2)); near((E-1/E)/2,1.18,5e-3); X=Symbol('X',positive=True); eq(diff(X**2*log(X),X),2*X*log(X)+X); near(sqrt(10),3.16,1e-3)
