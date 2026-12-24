f=lambda a,b:a-b
ok(f(-1,2)==-3 and f(1,1)==0 and f(2,1)==1 and f(0,1)==-1); ok(-2*3-1==-7); ok(3*1-2==1 and 3*(-1)-(-1)==-2); ok((0+1)*(0-2)==-2); ok(1-2*(-1)==3); g=x-1; eq(diff(g,x),x-g); g=-x-1; eq(diff(g,x),x+g); ok(2*1-0==2 and 2*0-1==-1); ok(2-2*1==0 and 1-0==1); g=sqrt(4-x**2); eq(diff(g,x),-x/g)
