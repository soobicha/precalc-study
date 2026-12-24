f=lambda x:6/x
xt=[1,1.5,2,2.5,3]
fig(1,'lr','The same four strips with two choices of the height.',[P((0,3.5),(0,7),'left sum 7.7: too large',xt=xt,ystep=2).bars(f,1,3,4,'left',O).f(f,B,.9,3.4,lw=2.8),P((0,3.5),(0,7),'right sum 5.7: too small',xt=xt,ystep=2).bars(f,1,3,4,'right',G).f(f,B,.9,3.4,lw=2.8)],w=9.6,h=3.7)
u=lambda x:.5+(x-.3)**2*1.1; v=lambda x:3.2-(x-2.1)**2*.8
def pan(g,t): return P((-.1,2.9),(0,3.8),t,nox=True,noy=True).poly([(.5,0),(.5,g(.5)),(2,g(2)),(2,0)],fc='#fbe3cd',ec=O).f(g,B,.15,2.4,lw=2.8).seg((.5,g(.5)),(2,g(2)),O,2.4)
fig(2,'bend','For trapezoids the bend decides, not rising or falling.',[pan(u,'bent upward: $T$ too large'),pan(v,'bent downward: $T$ too small')],w=9,h=3.4)
X=[0,2,3,7,10];Y=[5,8,9,6,1];q=P((0,11),(0,10.5),xl='t',yl='rate',step=1,ystep=2)
for i in range(4): q.poly([(X[i],0),(X[i],Y[i]),(X[i+1],Y[i+1]),(X[i+1],0)],fc='#dcefdc',ec=G).txt((X[i]+X[i+1])/2,2.4,num((X[i+1]-X[i])*(Y[i]+Y[i+1])/2),fs=14)
for a_,b_ in zip(X,Y): q.pt(a_,b_,None,R)
fig(3,'table','Every strip has its own width. Together 62.',[q],w=7.4,h=3.8)
