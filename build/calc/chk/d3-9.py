g=lambda P_:.5*P_*(1-P_/200)
near(g(2),.99); near(g(20),9); near(g(100),25); near(g(180),9); near(g(260),-39); near(.2*10*.8,1.6)
f=200/(1+9*exp(-x/2)); eq(simplify(diff(f,x)-f*(1-f/200)/2),0); eq(f.subs(x,0),20); eq(1/y+1/(7-y),7/(y*(7-y))); near(2*log(9),4.39,2e-3); r=log(1.3)/5; near(r,.0525,1e-3); near(800/(1+15*exp(-20*r)),128,1e-3); near(50*1.3**4,143,2e-3); near(log(15)/r,51.6,1e-3); near(1.3**-4,.35,1e-3)
near(.02*75*75,112.5); near(log(4)/.3,4.62,1e-3); near(60/6,10); D(log(exp(x)+9),exp(x)/(exp(x)+9)); near(f.subs(x,2*log(9)-2).evalf()/200,.27,1e-2); near(f.subs(x,2*log(9)+2).evalf()/200,.73,3e-3)
