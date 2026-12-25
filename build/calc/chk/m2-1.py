V=lambda *q:Matrix(q); veq=lambda p,q:[eq(i,j) for i,j in zip(p,q)]; gr=lambda f,*v:Matrix([diff(f,k) for k in v]); at=lambda e,**k:e.subs({Symbol(a,real=True):b for a,b in k.items()}); Q=Rational
z,w,t=symbols('z w t',real=True); w1,w2=symbols('w1 w2',real=True); h=symbols('h',real=True); X=symbols('X',positive=True)
# warm-up, step 1
D(5*x**3+7,15*x**2); D(sin(3*x),3*cos(3*x)); D(cos(x**2),-2*x*sin(x**2)); eq((x**2*y).subs(y,4),4*x**2)
for d,o in((Q(1,10),'9.61'),(Q(1,100),'9.0601'),(Q(1,1000),'9.006001')): eq((3+d)**2,Q(o)); eq(((3+d)**2-9)/d,6+d)
eq(Q('3.4')**2-9,Q('2.56')); D(3**x,log(3)*3**x); D(sin(5*x),5*cos(5*x)); D(exp(x**2),2*x*exp(x**2)); D(x*exp(x),exp(x)+x*exp(x)); eq(20-3*Q('0.2'),Q('19.4'))
# steps 2 to 4
f=x**2*y+3*y**2; eq(at(f,x=1,y=2),14); veq(gr(f,x,y),(2*x*y,x**2+6*y)); veq(at(gr(f,x,y),x=1,y=2),(4,13)); eq(at(f,x=Q(101,100),y=2),Q('14.0402')); eq(at(f,x=1,y=Q(201,100)),Q('14.1303'))
eq(at(f,x=Q(6,5),y=2),Q('14.88')); eq(at(f,x=1,y=Q(11,5)),Q('16.72')); eq(Q('0.88')/Q('0.2'),Q('4.4')); eq(Q('2.72')/Q('0.2'),Q('13.6')); eq((at(f,x=Q('1.05'),y=2)-14)/Q('0.05'),Q('4.1')); eq((at(f,x=1,y=Q('2.05'))-14)/Q('0.05'),Q('13.15'))
eq(f.subs(y,2),2*x**2+12); eq(f.subs(x,1),y+3*y**2)
g=X*y**3+log(X); eq(diff(g,X).subs({X:2,y:1}),Q(3,2)); eq(diff(g,y).subs({X:2,y:1}),6); near(log(2).evalf(),.69,.004)
f=x*y+y**2; veq(at(gr(f,x,y),x=3,y=-1),(-1,1)); eq(f.subs(y,-1),1-x); eq(f.subs(x,3),3*y+y**2)
f=x**3*y**2-4*y+7*x; veq(gr(f,x,y),(3*x**2*y**2+7,2*x**3*y-4)); veq(gr(x**4*y-5*x+y**3,x,y),(4*x**3*y-5,x**4+3*y**2))
# step 5
veq(gr(x**5/5+y**4,x,y),(x**4,4*y**3)); veq(gr(y**2*sin(x)+x,x,y),(y**2*cos(x)+1,2*y*sin(x))); D(cos(y**3),-3*y**2*sin(y**3),y); eq(diff(exp(y)-5*y,x),0); veq(gr(cos(y)+y**2,x,y),(0,-sin(y)+2*y))
# step 6
D(exp(x)+sin(y**3),3*y**2*cos(y**3),y); D(a+sin(a*b),a*cos(a*b),b); D(a+sin(a*b),1+b*cos(a*b),a); D(x**3*cos(y),-x**3*sin(y),y); D(y*sin(x),y*cos(x)); D(x*exp(x*y),exp(x*y)+x*y*exp(x*y)); D(x*exp(x*y),x**2*exp(x*y),y)
D((x**3-x)/cos(y),(3*x**2-1)/cos(y)); D((x**2+1)/y,-(x**2+1)/y**2,y); eq(diff(X**(3*y),X)-3*y*X**(3*y-1),0); eq(diff(X**(3*y),y)-3*log(X)*X**(3*y),0)
D(y**2*sin(x),y**2*cos(x)); D(exp(x*y),y*exp(x*y)); D(x**2/y,2*x/y); D(y/x**2,-2*y/x**3); D(2**(x*y),y*log(2)*2**(x*y)); D(y**3*log(x),y**3/x); D(y**3*log(x),3*y**2*log(x),y)
# steps 7 and 8
f=5-x**2-y**2/2; eq(at(f,x=1,y=1),Q(7,2)); veq(at(gr(f,x,y),x=1,y=1),(-2,-1)); eq(f.subs(y,1),Q(9,2)-x**2); eq(f.subs(x,1),4-y**2/2); eq(Q(9,2)-1+2*1-2*x,Q(11,2)-2*x)
W=x**2*y*z**3; veq(gr(W,x,y,z),(2*x*y*z**3,x**2*z**3,3*x**2*y*z**2)); veq(gr(W,x,y,z).subs({x:1,y:2,z:1}),(4,1,6))
Lo=(2*w1+5*w2-12)**2; veq(gr(Lo,w1,w2).subs({w1:1,w2:1}),(-20,-50)); eq(diff(x*y+z**2*log(y),y),x+z**2/y); veq(gr(x+y,x),(1,)); D(x*y,y)
# step 9
f=x**2*y; eq(expand(f.subs({x:3+h,y:2})),18+12*h+2*h**2); eq(limit((f.subs({x:3+h,y:2})-18)/h,h,0),12); eq(at(diff(f,x),x=3,y=2),12); eq(12+2*Q('0.3'),Q('12.6'))
# steps 10 to 12
f=x**3*y**2; eq(diff(f,x),3*x**2*y**2); eq(diff(f,y),2*x**3*y); eq(diff(f,x,x),6*x*y**2); eq(diff(f,y,y),2*x**3); eq(diff(f,x,y),6*x**2*y); eq(diff(f,y,x),6*x**2*y); eq(diff(f,x)**2,9*x**4*y**4)
f=5-x**2-y**2/2; eq(diff(f,x,2),-2); eq(diff(f,y,2),-1); f=x**2+3*x*y+y**4; eq(diff(f,x,2),2); eq(diff(f,y,2),12*y**2); eq(diff(f,x,y),3)
f=x**2*y**3+exp(x*y); eq(diff(f,x),2*x*y**3+y*exp(x*y)); eq(diff(f,y),3*x**2*y**2+x*exp(x*y)); r=6*x*y**2+exp(x*y)+x*y*exp(x*y); eq(diff(f,x,y),r); eq(diff(f,y,x),r)
f=x**2*y; c=[at(f,x=i,y=j) for i,j in((1,1),(2,1),(1,3),(2,3))]; veq(c,(1,4,3,12)); eq((c[3]-c[2])-(c[1]-c[0]),6); eq((c[3]-c[1])-(c[2]-c[0]),6); eq(12-4-3+1,6)
R_=Q(2,100)*a+Q(1,2)*w+Q(1,100)*a*w; eq(diff(R_,w),Q(1,2)+a/100); eq(diff(R_,w,a),Q(1,100)); eq(diff(x*y**2+exp(cos(y)),x,y),2*y); eq(diff(x**3+log(1+x**4)+5*x*y**2,x,y),10*y)
f=y**2*log(x)+x**3; eq(diff(f,x),y**2/x+3*x**2); eq(diff(f,x,2),-y**2/x**2+6*x); eq(diff(x*sin(y),x,2),0); eq(diff(exp(2*x*y),y),2*x*exp(2*x*y)); eq(diff(exp(2*x*y),y,2),4*x**2*exp(2*x*y))
eq(simplify(diff(X**(3*y),X,2)-3*y*(3*y-1)*X**(3*y-2)),0); eq(diff(x**4*y,x),4*x**3*y); eq(diff(x**4*y,x,2),12*x**2*y); eq(diff(x**4*y,x,3),24*x*y); f=cos(2*x)+y**3; eq(diff(f,x),-2*sin(2*x)); eq(diff(f,x,2),-4*cos(2*x)); eq(diff(f,x,3),8*sin(2*x))
f=x**3-2*x*y+y**2; eq(diff(f,x),3*x**2-2*y); eq(diff(f,x,y),-2); f=x**2*exp(y)+7*x*y; eq(diff(f,y),x**2*exp(y)+7*x); eq(diff(f,y,2),x**2*exp(y)); eq(diff(f,x,y),2*x*exp(y)+7)
# check yourself
D(x**4/4+y**3,x**3); veq(gr(3*x*sin(y)-2*y,x,y),(3*sin(y),3*x*cos(y)-2)); eq(diff(5*y**2-exp(y),x),0); D(log(x)+sin(y**2),2*y*cos(y**2),y); D(b-sin(a*b),-b*cos(a*b),a); D(3**a*(2+b),3**a,b); D(3**a*(2+b),log(3)*3**a*(2+b),a); D(x**4*cos(y),-x**4*sin(y),y); D(y**3/x,-y**3/x**2); D(y**3/x,3*y**2/x,y); D((x-log(x))/y**2,(1-1/x)/y**2)
D(y*exp(x*y),exp(x*y)+x*y*exp(x*y),y); D(y*exp(x*y),y**2*exp(x*y)); eq(at(diff(x**2-x*y,x),x=2,y=3),1); eq(30+4*Q('0.05'),Q('30.2')); eq(30-10*Q('0.05'),Q('29.5')); veq(at(gr(x**2-y**2,x,y),x=1,y=-2),(2,4))
eq(diff(y*sin(x)+log(x),x,2),-y*sin(x)-1/x**2); eq(diff(exp(3*x*y),y,2),9*x**2*exp(3*x*y)); eq(diff(5*x*y-x+exp(y**2),x,y),5); eq(diff(sin(x)+y**5,x,3),-cos(x)); D(x**2+y**2,2*x)
Bm=80+Q('0.4')*w-3*t+Q('0.05')*w*t; eq(diff(Bm,t).subs(w,70),Q(1,2)); eq(diff(Bm,w,t),Q('0.05')); eq((x**2-3*y).subs(y,2),x**2-6); eq(at(diff(x**2-3*y,x),x=1,y=2),2)
