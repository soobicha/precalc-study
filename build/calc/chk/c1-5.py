f1=x+2; f2=2-x; g1=2-x; g2=x+2
lim(f1+g1,1,4); lim(f2+g2,1,4); lim(f1*g1,1,3); lim(f2*g2,1,3); lim(f1/g1,1,3); lim(f2/g2,1,Rational(1,3)); lim(f1-g1,1,2); lim(f2-g2,1,-2)
eq(f1.subs(x,-1),1); eq(g1.subs(x,-1),3); eq(f2.subs(x,3),-1); eq(g2.subs(x,3),5); eq(f2.subs(x,2),0); eq(g2.subs(x,2),4); eq(f1.subs(x,0),2); eq(g1.subs(x,0),2)
eq(3*(-2)-5,-11); eq(-2*5+4,-6); eq(4*6-9,15); eq((-2)**3+1,-7); near(1/(1+exp(-4*.5+2)),.5); eq((2*x-5)**2,4*x**2-20*x+25); eq((1-2)**2,(3-2)**2)
near(5-.6*0+.35*0,5)
eq((2*1-3)**2+1,2); eq(8**Rational(2,3),4); eq(27**Rational(2,3),9); eq(27**Rational(-1,3),Rational(1,3)); near(3.2*2.1,6.72); near((1.99+2)/(2-1.99),399,1e-6); near((2.01+2)/(2-2.01),-401,1e-6); eq((1-2)**2,1); eq(Rational(3,-2),-Rational(3,2)); eq(1-(-1),2)
