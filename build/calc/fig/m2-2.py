from numpy import *
bowl=lambda x,y:x*x+y*y
fig(1,'field','The gradient of $x^2+y^2$ on the contour map.',[vfield(cmap(P((-3.2,3.2),(-3.2,3.2),None,eq=True,step=1),bowl,[1,2,4,6,8]),lambda x,y:(2*x,2*y),n=8,c=R)],w=6,h=5.6)
f=lambda x,y:5-x*x-y*y/2
s=S3((-2,2),(-2,2),(0,5.4),None,view=(-50,20)).surf(f,al=.75,n=26)
p=array((1.,1,3.5)); g=array((-2.,-1)); q=g/linalg.norm(g)*.95; sl=linalg.norm(g); n_=linalg.norm(g)
s.arr3(tuple(p),(p[0]+q[0]*.6,p[1]+q[1]*.6,p[2]+.57*sl),R,3.4,t='$\\nabla f$, uphill',lift=9,dx=8,dy=10).arr3(tuple(p),(p[0]-q[0]*.6,p[1]-q[1]*.6,p[2]-.57*sl),B,3.4,t='$-\\nabla f$, downhill',lift=9,dx=8,dy=-6).pt(1,1,3.5,None,lift=9).pt(0,0,5,'peak: $\\nabla f=\\vec 0$',c=K,lift=9,dx=-10,dy=14)
fig(2,'onhill','The gradient, drawn on the surface.',[s],w=7,h=5)
h=cmap(P((-.4,4.4),(-.4,4.2),None,eq=True,step=1),lambda x,y:x*y,[1,2,3,4,6,8]).arr((2,1),(2.62,2.24),R,3).pt(2,1,'(2, 1)',dx=-8,dy=-10).txt(3.15,2.05,'$\\nabla f=(1,2)$',c=R,fs=15,bg=True)
h.poly([(2,1),(2+.09*2,1-.09),(2+.09*2+.09,1-.09+.18),(2+.09,1.18)],fc='white',ec=K,lw=1.3,z=5)
fig(3,'perp','The gradient of $xy$ at (2, 1) is perpendicular to the line $xy=2$ and points uphill.',[h],w=6,h=5.2)
