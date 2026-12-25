V=lambda *q:Matrix(q); veq=lambda p,q:[eq(i,j) for i,j in zip(p,q)]; Q=Rational; T=symbols('T',positive=True); h=symbols('h',real=True)
d=lambda r:[diff(i,T) for i in r]; at=lambda r,v:[sympify(i).subs(T,v) for i in r]; le=lambda r:sqrt(sum(sympify(i)**2 for i in r)); sp=lambda r,s:eq(simplify(le(d(r))**2-s**2),0)
veq(d((exp(-2*T),sqrt(T))),(-2*exp(-2*T),1/(2*sqrt(T)))); veq(at((2*T,T**2),1),(2,1)); veq(at((2*T,T**2),2),(4,4)); eq(le((3,-4)),5)
r=(T**2,2*T); [veq(at(r,Q(i,2)),j) for i,j in((1,(Q(1,4),1)),(2,(1,2)),(3,(Q(9,4),3)),(4,(4,4)))]; veq(d(r),(2*T,2)); veq(at(d(r),1),(2,2))
w=lambda hh:[(i-j)/hh for i,j in zip(at(r,1+hh),at(r,1))]; veq(w(1),(3,2)); veq(w(Q(1,2)),(Q(5,2),2)); veq(w(Q(1,10)),(Q('2.1'),2)); veq(w(Q(1,100)),(Q('2.01'),2)); eq(Q('1.01')**2-1,Q('0.0201')); veq((Q('0.06')/Q('0.02'),-Q('0.02')/Q('0.02')),(3,-1))
veq(d((exp(-3*T),sin(T))),(-3*exp(-3*T),cos(T))); veq(d((T**2+3,4*sqrt(T))),(2*T,2/sqrt(T))); veq(d((3/T,log(T))),(-3/T**2,1/T)); veq(d((T*exp(T),sympify(5))),(exp(T)+T*exp(T),0)); veq(d((5*T**3-T,2*log(T))),(15*T**2-1,2/T))
r=(2*T,4*T-T**2); veq(d(r),(2,4-2*T)); [veq(at(r,i),j) for i,j in((0,(0,0)),(1,(2,3)),(2,(4,4)),(3,(6,3)),(4,(8,0)))]; [veq(at(d(r),i),(2,j)) for i,j in((0,4),(1,2),(2,0),(3,-2),(4,-4))]; eq((2*x-x**2/4).subs(x,2*T),4*T-T**2); eq(diff(2*x-x**2/4,x).subs(x,2),1)
F=lambda u:4*u-u**2
r1=(T,F(T)); r2=(2*T,8*T-4*T**2); r3=(4-T,4*T-T**2); r4=(T**2,4*T**2-T**4); r5=(3*T,12*T-9*T**2); [eq(expand(F(i[0])-i[1]),0) for i in(r1,r2,r3,r4,r5)]
for i,t0,v in((r1,1,(1,2)),(r2,Q(1,2),(2,4)),(r3,3,(-1,-2)),(r5,Q(1,3),(3,6)),(r4,1,(2,4))): veq(at(i,t0),(1,3)); veq(at(d(i),t0),v)
veq(d(r4),(2*T,8*T-4*T**3)); veq(at(d(r4),0),(0,0)); eq(le((2,4)),2*sqrt(5))
sp((2*T**3,T**3),3*sqrt(5)*T**2); sp((T**3-T,2*T**2),sqrt(9*T**4+10*T**2+1)); sp((4*cos(T),4*sin(T),3*T),5); veq(d((4*cos(T),4*sin(T),3*T)),(-4*sin(T),4*cos(T),3)); r=(sin(T)**2,sin(T)*cos(T),3*T); veq([simplify(i-j) for i,j in zip(d(r),(sin(2*T),cos(2*T),3))],(0,0,0)); sp(r,sqrt(10)); eq(simplify(1-2*sin(T)**2-cos(2*T)),0); r=(2*sin(3*T),2*cos(3*T)); veq(d(r),(6*cos(3*T),-6*sin(3*T))); sp(r,6)
near(10*pi,31.4,.02); eq(400/80,5); veq(at(d((T**2,3*T)),2),(4,3)); eq(le((Q('0.4'),Q('0.3'))),Q('0.5'))
veq(d((exp(3*T),cos(T))),(3*exp(3*T),-sin(T))); veq(d((T**2-5,6*sqrt(T))),(2*T,3/sqrt(T))); veq(d((4/T,2*exp(5*T))),(-4/T**2,10*exp(5*T))); veq(d((4*log(T),Q(2,5)*exp(5*T))),(4/T,2*exp(5*T))); veq(d((10*T,4*sin(2*T))),(10,8*cos(2*T))); veq(d((3*T**2,-2*cos(T**2))),(6*T,4*T*sin(T**2)))
sp((6*cos(T),6*sin(T),8*T),10); sp((T**2,T**2),2*T*sqrt(2)); sp((T,2*T,exp(T)),sqrt(5+exp(2*T))); sp((T**3-2*T,T**2),sqrt(9*T**4-8*T**2+4)); sp((2*sin(5*T),2*cos(5*T),T**2),2*sqrt(25+T**2)); veq((Q('0.4')/Q('0.1'),-Q('0.2')/Q('0.1')),(4,-2)); sp((3*T,4*T),5); sp((sin(T)*cos(T),sin(T)**2),1); veq((diff(x**2+y,x).subs(x,1),1),(2,1)); eq(2*1+1*2,4)
r=(3*cos(T),3*sin(T)); veq(d(r),(-3*sin(T),3*cos(T))); veq(at(d((3*sin(T),3*cos(T))),0),(3,0)); r=(T**3-3*T,T**2); veq(d(r),(3*T**2-3,2*T)); [ (veq(at(r,i),j),veq(at(d(r),i),k)) for i,j,k in((0,(0,0),(-3,0)),(-1,(2,1),(0,-2)),(1,(-2,1),(0,2)),(sqrt(3),(0,3),(6,2*sqrt(3))),(-sqrt(3),(0,3),(6,-2*sqrt(3))))]
veq(d((1+3*T,2-T)),(3,-1)); r=(T**2-6*T,T**3-3*T); eq(d(r)[0].subs(T,3),0); eq(d(r)[1].subs(T,1),0)
[near(sqrt(4+(4-2*i)**2),j,.005) for i,j in((0,4.47),(1,2.83),(2,2),(3,2.83),(4,4.47))]; r=(exp(T)*cos(T),exp(T)*sin(T)); veq([simplify(i-j) for i,j in zip(d(r),(exp(T)*(cos(T)-sin(T)),exp(T)*(sin(T)+cos(T))))],(0,0)); sp(r,sqrt(2)*exp(T))
r=(2*exp(-2*T),exp(-6*T)); veq(d(r),(-4*exp(-2*T),-6*exp(-6*T))); veq(d(r),(-2*r[0],-6*r[1])); [[near(i,j,.0051) for i,j in zip((*at(r,t0),*at(d(r),t0),le(at(d(r),t0))),v)] for t0,v in((0,(2,1,-4,-6,7.21)),(.25,(1.21,.22,-2.43,-1.34,2.77)),(.5,(.74,.05,-1.47,-.30,1.50)),(1,(.27,0,-.54,-.01,.54)))]
veq(at(d((4*exp(-T),2*exp(-5*T))),0),(-4,-10)); veq(at(d((5*exp(-2*T),2*exp(-4*T))),0),(-10,-8)); veq((2*5,4*2),(10,8)); r=(T**2-4*T,12*T-T**3); veq(at(d(r),2),(0,0)); veq(at(r,2),(-4,16))
