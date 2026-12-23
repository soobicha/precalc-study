f=(sqrt(x+5)-3)/(x-4)
for v,r in ((3.9,.16713),(3.99,.16671),(3.999,.16667),(4.001,.16666),(4.01,.16662),(4.1,.16621)): near(f.subs(x,v),r,4e-5)
lim(f,4,Rational(1,6)); g=(x**3-8)/(x-2); lim(g,2,12); near(g.subs(x,1.99),11.9401,1e-6); near(g.subs(x,2.001),12.006001,1e-6)
k0=(2**x-1)/x; lim(k0,0,log(2)); near(k0.subs(x,-.1),.66967,2e-5); near(k0.subs(x,.01),.69556,2e-5); near(k0.subs(x,-.001),.69291,2e-5); near(k0.subs(x,.001),.69339,2e-5); near(k0.subs(x,.1),.71773,2e-5)
lim(sin(5*x)/x,0,5); near(sin(.5)/.1,4.794,1e-3); near(sin(.05)/.01,4.998,1e-4); lim((sqrt(x**2+16)-4)/x**2,0,Rational(1,8))
near(sin(pi/.3),-.8660,1e-3); near(sin(pi/.03),-.8660,1e-3); near(sin(pi/.003),-.8660,1e-3)
import math; q9=lambda v:(math.sqrt(v*v+16)-4)/v**2
near(q9(.1),.12498,2e-5); near(q9(.01),.1249998,1e-6); near(q9(1e-6),.124345,1e-5); near(q9(1e-7),.0888178,1e-5); assert q9(1e-8)==0
near(sqrt(8.99)+300,303,1e-3); lim((x**2+x-6)/(x-2),2,5); near(((x**2+x-6)/(x-2)).subs(x,1.99),4.99,1e-6)
near((1.1)**10,2.59374,1e-5); near(1.01**100,2.70481,1e-5); near(1.001**1000,2.71692,1e-5); near((1+1e-5)**1e5,2.71827,1e-5)
eq(cos(2*pi/Rational(4,10)),-1); eq(cos(2*pi/Rational(4,100)),1)
