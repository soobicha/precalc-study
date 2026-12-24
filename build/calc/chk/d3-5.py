E_=lambda m,x,y,h,n:y if n==0 else E_(m,x+h,y+h*m(x,y),h,n-1)
m=lambda a,b:2*a-b
for n,v in((1,1.5),(2,1.25),(3,1.625),(4,2.3125),(5,3.15625)): near(E_(m,0,3,.5,n),v)
f=2*x-2+5*exp(-x); eq(diff(f,x),2*x-f); near(f.subs(x,2),2.677,2e-4)
for h,n,v,e in((1,2,2,.677),(.5,4,2.313,.364),(.25,8,2.501,.176),(.1,20,2.608,.069),(.01,200,2.670,.007)): w=E_(m,0,3,h,n); near(w,v,3e-4); near(float(f.subs(x,2))-w,e,3e-2)
near(E_(lambda a,b:a+b,1,2,.1,1),2.3); near(4+1.5-.5+1,6); near(2+8-6,4); near(E_(lambda a,b:a+b,3,-2,.2,2),-1.52); near(E_(lambda a,b:2*b,0,1,.5,3),8); near(exp(3),20.1,1e-3)
near(E_(lambda a,b:2*a+3*b-1,0,.5,1,2),5); near(E_(lambda a,b:a-2*b,0,4,1,1),-4); near(E_(lambda a,b:-2*b,0,2,.1,3),1.024); near(E_(lambda a,b:-2*b,0,2,1.1,3),-3.456)
near(E_(lambda a,b:a+b,1,2,.5,2),6); near(E_(lambda a,b:4-b,0,0,.5,3),3.5); near(E_(lambda a,b:b/a,2,1,.5,2),1.5); near(E_(lambda a,b:a-b+1,0,1,.1,2),1.01); near(E_(lambda a,b:3*a+b,0,2,1,2),11); near(1.25**4,2.44,2e-3); D(exp(x**2),2*x*exp(x**2)); near(2+.25*.2,2.05)
