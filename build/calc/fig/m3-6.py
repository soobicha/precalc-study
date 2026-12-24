from numpy import *
p=P((0,13.2),(0,2.6),None,axes=False)
for i,(a,b) in enumerate((('write','$\\mathcal{L}=f-\\lambda(g-c)$'),('solve','$\\nabla\\mathcal{L}=\\vec{0}$'),('compare','values of $f$'))):
    x=.3+i*4.5; p.rect(x,.4,3.6,1.8,fc='#eef3f8',ec=B,lw=2).txt(x+1.8,1.75,a,c=B,fs=15).txt(x+1.8,.98,b,fs=16)
    if i<2: p.arr((x+3.65,1.3),(x+4.45,1.3),K,2.6)
fig(1,'recipe','Always the same three steps.',[p],w=8.8,h=2.1)
q=P((-3.6,3.8),(-2.9,3.1),None,eq=True,step=1)
for k in(-7.5,-2.5,0,2.5,7.5): q.f(lambda x:(k-x)/2,'#b9c3cc',-3.6,3.8,lw=1.4)
q.f(lambda x:(5-x)/2,R,-3.6,3.8,lw=3).f(lambda x:(-5-x)/2,B,-3.6,3.8,lw=3).ell(0,0,sqrt(5),sqrt(5),ec=K,lw=3).pt(1,2,'(1, 2)',c=R,dx=16,dy=12).pt(-1,-2,'(−1, −2)',c=B,dx=-24,dy=-14).txt(3.1,1.45,'$x+2y=5$',c=R,fs=14).txt(-2.75,-1.65,'',fs=1)
fig(2,'line','Contour lines of $x+2y$ and the constraint circle.',[q],w=6.4,h=5.2)
c=P((-1.5,3),(-1.4,2),None,eq=True,axes=False).ell(0,0,1,1,ec='#cccccc',lw=1.4); th=arctan2(1.3,2.2); L=hypot(2.2,1.3)
for k in range(16):
    t=th+k*pi/8; d=cos(t-th); c.arr((0,0),(cos(t),sin(t)),tuple(heat((d+1)/2)*.9),2.6)
c.arr((0,0),(2.2,1.3),K,3.4,t='$\\vec v$',at=1,dx=10,dy=8).txt(1.55,.42,'largest',c=O,fs=14).txt(-1.0,-.98,'smallest',c=B,fs=14)
fig(3,'dot','Orange: large dot product. Blue: negative dot product.',[c],w=5.8,h=4.6)
