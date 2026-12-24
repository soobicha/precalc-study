import numpy as np
f=lambda t:.5+t*5.6; g=lambda t:.6+2.6*t*t+.9*np.sin(3*t)
p=P((0,7.2),(0,5.1),axes=False).par(f,g,0,1.05,B,3); a,b=.45,.78; A=(f(a),g(a)); C=(f(b),g(b))
p.poly([A,(C[0],A[1]),C],'#fdf0e3',None).seg(A,(C[0],A[1]),O,2.8).seg((C[0],A[1]),C,G,2.8).seg(A,C,R,3).txt((A[0]+C[0])/2,A[1]-.33,"$x'(t)\\,dt$",c=O,fs=17).txt(C[0]+.15,(A[1]+C[1])/2,"$y'(t)\\,dt$",c=G,fs=17,ha='left').txt((A[0]+C[0])/2-.35,(A[1]+C[1])/2+.4,'$ds$',c=R,fs=18)
fig(1,'speed','In a tiny time the way is the hypotenuse.',[p],w=6.2,h=4)
a=P((-.2,3.5),(-.2,2.5),title='$L=3.66$',step=1,ystep=1).par(lambda t:3*t*t,lambda t:2*t**3,0,1,B,3).seg((0,0),(3,2),R,1.8,(0,(5,4))).pt(3,2,'$(3,2)$',dx=6,dy=6).txt(1.35,1.35,'straight: 3.61',c=R,fs=13.5,ha='right')
b=P((-.4,7),(-.3,2.6),title='$L=8$',xt=[],step=1,ystep=1,eq=True).par(lambda t:t-np.sin(t),lambda t:1-np.cos(t),0,2*np.pi,B,3)
t=2.2; b.par(lambda w:t+np.cos(w),lambda w:1+np.sin(w),0,2*np.pi,D,1.6).seg((t,1),(t-np.sin(t),1-np.cos(t)),D,1.4).pt(t-np.sin(t),1-np.cos(t),None,c=R,ms=9).txt(6.28,-.28,'$2\\pi$',fs=14)
fig(2,'two','Left $x=3t^2,\\ y=2t^3$. Right the path of a light on a rolling wheel.',[a,b],w=11,h=3.3,wr=[1,1.7])
