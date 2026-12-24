r=lambda t:(2*t,4*t-t*t); near(r(2.2/2)[1],3.19,1e-9); near(r(1.5)[1],3.75); near((r(1.1)[1]-3)/.1,1.9)
V=lambda *e_:[diff(k,x) for k in e_]; C=lambda A,B_:[near((a-b).subs(x,1.3)+1,1,1e-9) for a,b in zip(A,B_)]
C(V(exp(-4*x),cos(3*x)),(-4*exp(-4*x),-3*sin(3*x))); C(V(x**3-7,6*sqrt(x)),(3*x**2,3/sqrt(x))); C(V(log(x),x*exp(x)),(1/x,exp(x)+x*exp(x))); C(V(*V(x**3-7,6*sqrt(x))),(6*x,-3/(2*sqrt(x**3)))); C(V(*V(exp(-4*x),cos(3*x))),(16*exp(-4*x),-9*cos(3*x)))
C(V(5*x**4,sin(2*x)),(20*x**3,2*cos(2*x))); C(V(*V(5*x**4,sin(2*x))),(60*x**2,-4*sin(2*x))); C(V(*V(1/x,exp(3*x))),(2/x**3,9*exp(3*x))); near(V(2*sqrt(x+5),0*x)[0].subs(x,4),1/3); near(diff(2*sqrt(x+5),x,2).subs(x,4),-1/54); near(diff(x**3-3*x,x).subs(x,2),9)
