from numpy import *
F=lambda x,y:(1+.25*y,.75*cos(1.2*x)); r=lambda t:(t,.9*sin(1.25*t)); d=lambda t:array((1,1.125*cos(1.25*t)))
p=vfield(P((-2.8,3),(-1.9,2),None,eq=True,axes=False),F,n=10,c='#b9c3cc').par(lambda t:r(t)[0],lambda t:r(t)[1],-2.5,2.6,K,3)
for t in(-2.2,-1.25,.0,1.25,2.2):
    a=array(r(t)); u=d(t)/linalg.norm(d(t)); w=array(F(*a)); p.arr(tuple(a),tuple(a+u*.75),B,3).arr(tuple(a),tuple(a+w*.62),R,2.8).pt(*a,None,ms=5)
fig(1,'wind','Blue: the step. Red: the field. Add up all dot products.',[p],w=7.4,h=5)
f=lambda x,y:2.4*exp(-((x-.6)**2+(y-.5)**2)/2.2)+1.3*exp(-((x+1.4)**2+(y+.8)**2)/1.2); A,B_=(-2.2,.6),(1.6,-.9)
q=cmap(P((-3,3),(-2.2,2.4),None,eq=True,axes=False),f,linspace(.2,2.4,9),lab=False,lw=1.3)
def bz(c1,c2,c): q.par(lambda t:(1-t)**3*A[0]+3*(1-t)**2*t*c1[0]+3*(1-t)*t*t*c2[0]+t**3*B_[0],lambda t:(1-t)**3*A[1]+3*(1-t)**2*t*c1[1]+3*(1-t)*t*t*c2[1]+t**3*B_[1],0,1,c,3.4)
bz((-1.2,3.2),(2.6,2.6),R);bz((-.8,.6),(.4,-.2),K);bz((-3,-2.4),(0,-3),G); q.pt(*A,'$A$',ms=9,dx=-14,dy=8,fs=17).pt(*B_,'$B$',ms=9,dx=12,dy=-6,fs=17)
fig(2,'paths','Three ways, the same difference in height.',[q],w=6.8,h=5)
m=P((0,10),(0,5.4),None,axes=False).txt(5,4.8,'$f=x^2y+3x-2y^2$',c=K,fs=17).txt(2,.6,'$P=2xy+3$',c=B,fs=17).txt(8,.6,'$Q=x^2-4y$',c=G,fs=17).arr((3.7,4.3),(1.7,1.2),B,2.6).arr((2.5,1.2),(4.4,4.3),B,2.6).arr((6.3,4.3),(8.3,1.2),G,2.6).arr((7.5,1.2),(5.6,4.3),G,2.6).txt(1.5,3,'derive\nby $x$',c=B,fs=13).txt(8.5,3,'derive\nby $y$',c=G,fs=13).txt(4.45,2.2,'integrate\nby $x$',c=B,fs=12).txt(5.75,1.3,'integrate\nby $y$',c=G,fs=12)
fig(3,'reverse','Down: derive. Up: integrate.',[m],w=7,h=4)
