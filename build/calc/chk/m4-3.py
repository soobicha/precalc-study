import math
Q=Rational
W=lambda P_,Q_,r_,a_,b_:simplify(integrate(simplify(sympify(P_).subs({x:r_[0],y:r_[1]},simultaneous=True)*diff(r_[0],t)+sympify(Q_).subs({x:r_[0],y:r_[1]},simultaneous=True)*diff(r_[1],t)),(t,a_,b_)))
gr=lambda f_:(diff(f_,x),diff(f_,y))
con=lambda P_,Q_:simplify(diff(sympify(P_),y)-diff(sympify(Q_),x))==0
pot=lambda f_,P_,Q_:simplify(diff(f_,x)-P_)==0 and simplify(diff(f_,y)-Q_)==0
at=lambda f_,p_,q_:simplify(f_.subs({x:p_,y:q_},simultaneous=True))
eq(2*4-3,5); ok(diff(x**2*y,x)==2*x*y and diff(x*y**2,x)==y**2)
eq(sqrt(1600+900),50); ok([40*a_+30*b_ for a_,b_ in((10,0),(8,6),(-6,8),(-10,0))]==[400,500,0,-400]); eq(200*Q(3,2),300); eq(3*4-2*5,2)
ok([4*q_-q_*q_ for q_ in range(5)]==[0,3,4,3,0]); ok([4*q_-q_*q_ for q_ in(.5,1.5,2.5,3.5)]==[1.75,3.75,3.75,1.75]); near(2*(1.75+3.75),11,1e-9)
eq(W(4*y-y**2,0,(t,t),0,4),Q(32,3)); ok([round(2*q_*q_-q_**3/3,2) for q_ in(1,2,3)]==[1.67,5.33,9.0]); eq(W(x,2,(t**2,t),0,2),12)
eq(diff(sin(t)-t*cos(t),t),t*sin(t)); eq(diff(sin(2*t)/4-t*cos(2*t)/2,t),t*sin(2*t)); eq(W(y*sin(x),x*sin(y),(t,2*t),0,pi),pi)
eq(integrate(t+2*t**2,(t,0,2)),Q(22,3)); eq(integrate(3*sin(t)**2-cos(t)**2,(t,0,pi/2)),pi/2); eq(integrate(sin(t)**2,(t,0,pi/2)),pi/4); eq(W(4,x+y,(2*t,t+1),0,1),Q(21,2))
c4=(4*cos(t),4*sin(t))
eq(W(-y/2,x/2,c4,0,2*pi),16*pi); near(16*math.pi,50.3,.05); eq(W(y/2,-x/2,c4,0,2*pi),-16*pi); eq(W(x,y,c4,0,2*pi),0); eq(W(3,0,c4,0,2*pi),0); eq(W(3,0,c4,0,pi),-24)
eq(W(-3*y,3*x,(2*cos(t),-2*sin(t)),0,2*pi),-24*pi); eq(W(y**2,x,(3*t,2*t),0,1),7)
ok([((5-q_)**2,3*(5-q_)) for q_ in(1,3,4)]==[(16,12),(4,6),(1,3)]); ok((math.cos(math.pi)==-1) and math.cos(0)==1)
eq(W(y,2,(t,2*t),0,2),12); eq(W(y,2,(2-t,4-2*t),0,2),-12); eq(integrate(2*t*sqrt(5),(t,0,2)),4*sqrt(5)); eq(integrate((4-2*t)*sqrt(5),(t,0,2)),4*sqrt(5)); near(4*math.sqrt(5),8.94,.005); eq((t**2+4*t).subs(t,1),5)
f1=x**2*y+y
ok(gr(f1)==(2*x*y,x**2+1)); eq(at(f1,3,2)-at(f1,1,1),18); eq(at(f1,3,2),20); eq(integrate(2*x,(x,1,3)),8); eq(W(2*x*y,x**2+1,(1+2*t,1+t),0,1),18); eq(expand(4*(1+2*t)*(1+t)+(1+2*t)**2+1),12*t**2+16*t+6); eq(W(-y,x,(1+2*t,1+t),0,1),-1); eq(-2+3,1)
eq(at(x*y**2,2,3)-at(x*y**2,1,2),14); eq(at(x**2-y,6,8)-at(x**2-y,0,2),30); ok([(q_**3-q_,2*q_*q_) for q_ in(1,2)]==[(0,2),(6,8)])
ok([con(p_,q_) for p_,q_ in((2*x*y,x**2+1),(4*x**3+exp(x),7),(x**2*y**3,x**3*y**2),(-y,x),(cos(y),sin(x)),(x*y**2+1,x**2*y**2))]==[True,True,True,False,False,False])
eq(integrate(2*x,(x,1,2)),3); eq(integrate(4*x,(x,1,2)),6); eq(3+5-6-2,0); eq(-1+2+2-1,2)
ok(con(3*x**2*y**2,2*x**3*y)); ok(pot(x**2*y+3*x-2*y**2,2*x*y+3,x**2-4*y)); ok(pot(3*x**2+5*x*y-4*y**2,6*x+5*y,5*x-8*y)); ok(pot(4*x**3*y**3+x/3,12*x**2*y**3+Q(1,3),12*x**3*y**2)); ok(pot(x*sin(y)-exp(-y),sin(y),x*cos(y)+exp(-y))); ok(pot(exp(x*y)+2*y,y*exp(x*y),x*exp(x*y)+2))
f2=x**2*y+3*x-2*y**2
eq(at(f2,-2,0)-at(f2,2,0),-12); eq(W(2*x*y+3,x**2-4*y,(2*cos(t),2*sin(t)),0,pi),-12); eq(W(2*x*y+3,x**2-4*y,(2*cos(t),2*sin(t)),0,2*pi),0); eq(integrate(3,(x,2,-2)),-12)
eq(W(2*x*y,x**2+x,(2*cos(t),2*sin(t)),0,pi),2*pi); eq(W(0,x,(2*cos(t),2*sin(t)),0,pi),2*pi); ok(pot(x*y+y**2,y,x+2*y)); eq(at(x*y+y**2,3,1),4)
eq(at(x**2+x*y,2,3),10); eq(integrate(14*t,(t,0,1)),7); eq(integrate(6*t,(t,0,1)),3); near(.2-.9,-.7,1e-9)
eq(6*5,30); eq(-8*5,-40); eq(W(2,x+y,(t,2*t+1),0,1),7); eq(integrate(2*t**2+t,(t,0,3)),Q(45,2)); eq(W(cos(x),y,(t,t**2),0,pi),pi**4/2); near(math.pi**4/2,48.7,.05)
eq(W(x**2,y,(cos(t),sin(t)),0,pi/2),Q(1,6)); eq(W(-2*y,2*x,(3*cos(t),3*sin(t)),0,2*pi),36*pi); eq(W(x*y,-y**2,(2*t,t),0,3),27)
ok([(8-q_,(7-q_)**3) for q_ in(2,5)]==[(6,125),(3,8)] and [(q_+1,q_**3) for q_ in(2,5)]==[(3,8),(6,125)]); eq(at(x**2-x*y,6,9),-18); eq(at(y*cos(x),0,-1)-at(y*cos(x),0,1),-2)
ok([con(p_,q_) for p_,q_ in((sin(y),x*cos(y)),(x**2*y,x*y),(exp(x),log(1+y**2)),(y,-x))]==[True,False,True,False])
ok(pot(3*x**2+x*y-y**3,6*x+y,x-3*y**2)); ok(pot(sin(x+y)+x,cos(x+y)+1,cos(x+y))); ok(pot(x**4*y**3,4*x**3*y**3,3*x**4*y**2)); eq(at(x**4*y**3,1,2),8); ok(not con(2*x,2*x)); ok(not con(0,x))
eq(W(y,x,(3*t,4*t),0,1),12); eq(integrate(35*t,(t,0,1)),Q(35,2)); eq(diff(t**2+t**4,t).subs(t,1),6)
