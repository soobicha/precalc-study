X=Symbol('X',positive=True); W=lambda R_,r_,lo,hi,v:near(integrate(expand(R_**2-r_**2),(X,lo,hi)),v)
W(2-X**2,2-sqrt(X),0,1,31/30); near(31*pi/30,3.25,2e-3); W(sqrt(X)+1,X**2+1,0,1,29/30); near(29*pi/30,3.04,2e-3); W(3-X**2,3-sqrt(X),0,1,17/10); near(1.7*pi,5.34,1e-3)
near(integrate(X*(sqrt(X)-X**2),(X,0,1))*3,.45); near(2/3*1.55,31/30); near(2/3*1.45,29/30); near(2/3*2.55,1.7); near(8*pi**2,79,1e-3)
W(5-X**2,5-2*X,0,2,136/15); W(2-X/2,2-sqrt(X),0,4,8/3); near((16-4)*2,24); W(sin(X)+1,1,0,pi,pi/2+4); W(1,1-sin(X),0,pi,4-pi/2); W(1-X**2,0,0,1,8/15)
