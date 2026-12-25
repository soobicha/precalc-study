from numpy import *
def L3(t,f,z,k=.8):
    s=S3((-1.5,1.5),(-1.5,1.5),z,t,ticks=False,box=False,view=(-58,26)).surf(f,n=30,al=.85); s.face3([(i*k,j*k,f(0,0)) for i,j in((-1,-1),(1,-1),(1,1),(-1,1))],fc=O,ec=O,lw=1.4,al=.45).pt(0,0,f(0,0),None,c=R,lift=10); return s
fig(0,'three','The gradient is $(0,0)$ at all three points.',[L3('peak',lambda x,y:2-x*x-y*y,(-2.5,2.3)),L3('valley',lambda x,y:x*x+y*y,(-.3,4.5)),L3('saddle',lambda x,y:x*x-y*y,(-2.4,2.4))],w=12,h=4,ws=.02)
fig(0,'onevar','Flat at 1 and at 3. The bending tells the peak from the valley.',[P((-.3,4.6),(-.7,6.4),None,step=1,ystep=1).f(lambda x:x**3-6*x*x+9*x+1,B,-.17,4.25,lw=3).seg((.25,5),(1.75,5),R,2.4).seg((2.25,1),(3.75,1),G,2.4).pt(1,5,None,c=R).pt(3,1,None,c=G).txt(1.05,5.75,"$f''=-6$: a frown",c=R,fs=15).txt(3.0,.3,"$f''=6$: a smile",c=G,fs=15)],w=7,h=4.4)
g=lambda x,y:2.4*exp(-.9*((x+1.2)**2+(y-.2)**2))+1.25*exp(-.9*((x-1.35)**2+(y-.5)**2))-1.3*exp(-.9*((x-.5)**2+(y+1.6)**2))
X_,Y_=meshgrid(linspace(-3,3,601),linspace(-3,3,601)); Z_=g(X_,Y_)
def spot(m,s): W=where(m,Z_*s,-9); i=unravel_index(argmax(W),W.shape); return X_[i],Y_[i]
a1=spot(X_<0,1); a2=spot(X_>.6,1); a3=spot(Y_<0,-1)
t=linspace(a1[0],a2[0],400); yy=linspace(-.5,1.5,400); M_=array([[g(u,v) for v in yy] for u in t]); r_=M_.max(axis=1); k=argmin(r_); ps=(t[k],yy[argmax(M_[k])])
l=S3((-3,3),(-3,3),(-1.4,2.8),None,ticks=False,box=False,view=(28,30),scale=(1,1,.75)).surf(g,n=44,al=.92)
for q,c,n,dx,dy in((a1,R,'global maximum',-70,14),(a2,O,'local maximum',10,14),(a3,B,'minimum',12,-14),(ps,K,'pass',2,-24)): l.pt(q[0],q[1],g(*q),n,c=c,dx=dx,dy=dy,lift=20,fs=15)
fig(0,'land','At all four points the ground is level.',[l],w=8.4,h=5)
def cm(t,f,lv,c): return cmap(P((-2,2),(-2,2),t,eq=True,axes=False),f,lv,c,lw=1.8,fs=11).pt(0,0,None,c=K)
fig(0,'maps','Rings around a peak and a valley. Crossing lines at a saddle.',[cm('peak',lambda x,y:4-x*x-y*y,[0,1,2,3],R),cm('valley',lambda x,y:x*x+y*y,[1,2,3,4],B),cm('saddle',lambda x,y:2*x*x-y*y,[-3,-2,-1,0,1,2,4],G)],w=12,h=4.2,ws=.06)
def S_(t,f,z): return S3((-1,1),(-1,1),z,t,ticks=False,box=False,view=(-58,28)).surf(f,n=28,al=.85)
r=sqrt(1/6.)
fig(0,'count','Red: gradient $(0,0)$.',[S_('none',lambda x,y:-(x+2*y)/3,(-1.1,1.1)),S_('one',lambda x,y:x*x-y*y,(-1.1,1.1)).pt(0,0,0,None,c=R,lift=9),S_('two',lambda x,y:2*x**3-x+y*y/2,(-1.1,1.6)).pt(r,0,2*r**3-r,None,c=R,lift=9).pt(-r,0,-2*r**3+r,None,c=R,lift=9),S_('infinitely many',lambda x,y:x*x,(-.2,1.3)).cur(lambda t:(0,t,0),-1,1,R,4,lift=9)],cols=4,w=14,h=3.7,ws=.02)
w=lambda x,y:x**4/4-2*x*x+y*y/2
fig(0,'wells','Two valleys and a pass. Red: the cut along $x$. Green: the cut along $y$.',[S3((-3,3),(-2.6,2.6),(-4.3,5.8),None,ticks=False,box=False,view=(-24,34),scale=(1,.85,.8)).surf(w,n=40,al=.88).cur(lambda t:(t,0*t,w(t,0*t)),-3,3,R,3,lift=9).cur(lambda t:(0*t,t,w(0*t,t)),-2.6,2.6,G,3,lift=9).pt(0,0,0,None,c=K,lift=20).pt(2,0,-4,None,c=K,lift=20).pt(-2,0,-4,None,c=K,lift=20),cmap(P((-3,3),(-2.6,2.6),None,eq=True,step=1,ystep=1),w,[-3.5,-2.5,-1.5,-.7,0,1,2.5,4.5],'#7f97b3',lab=False,lw=1.7).pt(0,0,'saddle',c=R,dx=8,dy=16).pt(2,0,'$-4$',c=B,dx=-10,dy=12).pt(-2,0,'$-4$',c=B,dx=-10,dy=12)],w=12,h=4.8,ws=.08)
def Q_(p): return S3((-1.8,1.8),(-1.1,1.1),(-4.6,9),'$p=%d$'%p,ticks=False,box=False,view=(-28,28)).surf(lambda x,y:x*x+4*y*y+p*x*y,n=34,al=.88).cur(lambda t:(t,0*t,t*t),-1.8,1.8,K,1.8,lift=5).cur(lambda t:(0*t,t,4*t*t),-1.1,1.1,K,1.8,lift=5).cur(lambda t:(-2*t,t,(8-2*p)*t*t),-.9,.9,R,3.4,lift=6)
fig(0,'mixed','Black: along the axes it always goes up. Red: the line $x=-2y$.',[Q_(0),Q_(4),Q_(6)],w=12,h=4,ws=.02)
q=P((0,10),(0,6),None,axes=False)
def bx(x,y,w,h,s,fc,ec,c=K,fs=16): q.rect(x-w/2,y-h/2,w,h,fc=fc,ec=ec,lw=1.6).txt(x,y,s,c=c,fs=fs,ha='center')
bx(5,5.3,5.4,1,'$D=f_{xx}f_{yy}-f_{xy}^2$','#f4f4f4',K)
bx(1.6,3,2.8,.95,'saddle','#fde8e6',R,R); bx(5,3,2.6,.95,'look at $f_{xx}$','#f4f4f4',K); bx(8.4,3,2.8,.95,'no answer','#eeeeee',D,D)
bx(3.1,.7,3,.95,'minimum','#e3edf7',B,B); bx(6.9,.7,3,.95,'maximum','#fdf0e2',O,O)
for a,b,s,x,y in(((3.6,4.75),(1.8,3.55),'$D<0$',1.85,4.3),((5,4.75),(5,3.55),'$D>0$',5.75,4.12),((6.4,4.75),(8.2,3.55),'$D=0$',8.15,4.3),((4.5,2.5),(3.3,1.25),'$+$',3.45,2.0),((5.5,2.5),(6.7,1.25),'$-$',6.55,2.0)): q.arr(a,b,K,1.8).txt(x,y,s,fs=15)
fig(0,'tree','First the sign of $D$. Only if it is positive, the sign of $f_{xx}$.',[q],w=7.6,h=4.6)
h_=lambda x,y:x**3+3*x*y*y-15*x-12*y
c=cmap(P((-3.4,3.4),(-3.2,3.2),None,eq=True,step=1,ystep=1),h_,[-60,-44,-34,-26,-15,-5,5,15,26,34,44,60],'#c3ccd6',lab=False,lw=1.2).par(lambda t:sqrt(5)*cos(t),lambda t:sqrt(5)*sin(t),0,2*pi,R,2.6).f(lambda x:2/x,B,.6,3.4,2.6).f(lambda x:2/x,B,-3.4,-.6,2.6)
c.pt(1,2,'saddle',c=K,dx=10,dy=8).pt(2,1,'min',c=K,dx=12,dy=2).pt(-1,-2,'saddle',c=K,dx=-54,dy=-16).pt(-2,-1,'max',c=K,dx=-42,dy=-6).txt(-1.7,2.35,'$f_x=0$',c=R,fs=15,bg=True).txt(2.75,.2,'$f_y=0$',c=B,fs=15,bg=True)
fig(0,'cross','Red: $x^2+y^2=5$. Blue: $xy=2$. Both slopes are 0 where they cross.',[c],w=7.4,h=6.2)
D_=[(0,1),(1,2),(2,4)]; m,b=1.5,5/6.; u=P((-.35,2.7),(-.4,5),None,step=1,ystep=1).f(lambda x:m*x+b,B,-.3,2.6,2.8)
for x,y in D_: u.seg((x,y),(x,m*x+b),R,2.6).pt(x,y,None,c=K)
L_=lambda m,b:(b-1)**2+(m+b-2)**2+(2*m+b-4)**2
fig(0,'fitline','Left: the misses in red. Right: the loss for every $m$ and $b$.',[u.txt(1.75,1.55,'$y=1.5x+0.83$',c=B,fs=15,bg=True),cmap(P((0,3),(-1,2.6),None,step=1,ystep=1,xl='m',yl='b'),L_,[.4,1,2,4,7,11,16],'#7f97b3',lab=False,lw=1.7).pt(m,b,None,c=R).txt(2.3,1.75,'lowest: 1/6',c=R,fs=15,bg=True)],w=11.4,h=4.6,ws=.14)
def Z3(t,f,z): return S3((-1.2,1.2),(-1.2,1.2),z,t,ticks=False,box=False,view=(24,26)).surf(f,n=30,al=.88).cur(lambda t:(0*t,t,f(0*t,t)),-1.2,1.2,R,3.4,lift=9).pt(0,0,0,None,c=K,lift=12)
fig(0,'zero','$D=0$ three times, and three different answers. Red: the cut along $y$.',[Z3('$x^2+y^4$',lambda x,y:x*x+y**4,(-.4,3.6)),Z3('$x^2-y^4$',lambda x,y:x*x-y**4,(-2.2,1.6)),Z3('$x^2+y^3$',lambda x,y:x*x+y**3,(-1.9,3.3))],w=12,h=4,ws=.02)
