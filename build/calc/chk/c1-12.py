eq(Rational(1,3-5),3-Rational(7,2)); eq(Rational(1,3-2),3-2); eq(sqrt(4),6-4); lim((x-1)/(x**2-1),1,Rational(1,2)); eq(Rational(1,5-2),Rational(1,3)); I_=solveset(x**2-4>0,x,Reals); assert I_==Union(Interval.open(-oo,-2),Interval.open(2,oo)); eq(6*1,4+2)
assert 9-4>0 and 25-4>0 and not 1-4>0
eq(exp(3-3),1); near(float(exp(4))-1,53.6,.01); eq(cos(pi/2),0); eq(cos(0),1); near(float(exp(0))-2,-1); eq((-2)**3,-8); eq(Rational(1,4+4),Rational(1,8)); eq(1-4,-3)
eq(expand((x-2)*(x-3)),x**2-5*x+6); eq(9-25,-16); lim(sin(x)/x,0,1)
