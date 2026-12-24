s_=lambda f,N,a=1:sum(f(Rational(k)) for k in range(a,N+1)); n=Symbol("n",positive=True)
S7=lambda N:float(s_(lambda k:(-1)**(k+1)/k,N))
near(S7(3),.833,1e-3); near(S7(4),.583,1e-3); near(S7(5),.783,1e-3); near(S7(6),.617,1e-3); near(log(2),.693,1e-3); ok(all(1/log(k)>1/k for k in range(2,99))); lim(n/(2*n+1),oo,Rational(1,2)); lim((n+3)/n**2,oo,0); lim(3*n/(n+1),oo,3); lim(sin(1/n),oo,0); ok(cos(pi*3)==-1); near(.6/1.6,.375)
