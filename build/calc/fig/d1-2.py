f=lambda x:6/x
xt=[1,1.5,2,2.5,3]
fig(1,'lr','The same four strips with two choices of the height.',[P((0,3.5),(0,7),'left sum 7.7: too large',xt=xt,ystep=2).bars(f,1,3,4,'left',O).f(f,B,.9,3.4,lw=2.8),P((0,3.5),(0,7),'right sum 5.7: too small',xt=xt,ystep=2).bars(f,1,3,4,'right',G).f(f,B,.9,3.4,lw=2.8)],w=9.6,h=3.7)
u=lambda x:.5+(x-.3)**2*1.1; v=lambda x:3.2-(x-2.1)**2*.8
def pan(g,t): return P((-.1,2.9),(0,3.8),t,nox=True,noy=True).poly([(.5,0),(.5,g(.5)),(2,g(2)),(2,0)],fc='#fbe3cd',ec=O).f(g,B,.15,2.4,lw=2.8).seg((.5,g(.5)),(2,g(2)),O,2.4)
fig(7,'bend','For trapezoids the bend decides, not rising or falling.',[pan(u,'bent upward: $T$ too large'),pan(v,'bent downward: $T$ too small')],w=9,h=3.4)
X=[0,2,3,7,10];Y=[5,8,9,6,1];q=P((0,11),(0,10.5),xl='t',yl='rate',step=1,ystep=2)
for i in range(4): q.poly([(X[i],0),(X[i],Y[i]),(X[i+1],Y[i+1]),(X[i+1],0)],fc='#dcefdc',ec=G).txt((X[i]+X[i+1])/2,2.4,num((X[i+1]-X[i])*(Y[i]+Y[i+1])/2),fs=14)
for a_,b_ in zip(X,Y): q.pt(a_,b_,None,R)
fig(8,'table','Every strip has its own width. Together 62.',[q],w=7.4,h=3.8)
g1=lambda x: (lambda X,Y:sum(Y[i]*np.prod([(x-X[j])/(X[i]-X[j]) for j in range(4) if j!=i]) for i in range(4)))([1,3,5,7],[2,6,5,1])
q=P((0,8.4),(0,7.6),step=1,ystep=1,grid=True)
for i,b_ in((1,2),(3,6),(5,5)): q.rect(i,0,2,b_,fc='#fbe3cd',ec=O,al=.75).txt(i+1,b_/2,f'$2\\cdot{b_}$',c=O,fs=15)
fig(3,'graph','Read the heights at the left ends: 2, 6 and 5.',[q.f(g1,B,.7,7.3,lw=2.8).pt(1,2,'(1, 2)',B,-6,14,ha='right').pt(3,6,'(3, 6)',B,-2,14,ha='right').pt(5,5,'(5, 5)',B,8,10).pt(7,1,'(7, 1)',B,8,10)],w=6.8,h=4.4)
f=lambda x:6/x
fig(4,'order','A falling curve: right sum, then the area, then the left sum.',[P((.6,3.4),(0,7),t_,nox=True,noy=True).f(f,B,.9,3.3,lw=2.6) if m=='a' else P((.6,3.4),(0,7),t_,nox=True,noy=True).bars(f,1,3,4,m,c_).f(f,B,.9,3.3,lw=2.6) for m,t_,c_ in(('right','right sum: too small',G),('a','the area',B),('left','left sum: too large',O))],w=11,h=3)
fig(6,'mid','A bit too much on the right of each middle, a bit too little on the left.',[P((0,3.5),(0,7),xt=[1.25,1.75,2.25,2.75],ystep=2).bars(f,1,3,4,'mid',V).f(f,B,.9,3.4,lw=2.8).pt(1.25,4.8,None,R).pt(1.75,6/1.75,None,R).pt(2.25,6/2.25,None,R).pt(2.75,6/2.75,None,R)],w=6.6,h=3.7)
g2=lambda t:7.9*(1-exp(-t/4.1))
q=P((0,13),(0,9),xl='seconds',yl='meters per second',step=3,ystep=2)
for i,b_ in((0,4),(3,6),(6,7),(9,7.5)): q.rect(i,0,3,b_,fc='#fbe3cd',ec=O,al=.8).txt(i+1.5,b_/2,num(3*b_),c=O,fs=15).pt(i+3,b_,None,R)
fig(9,'bike','Each rectangle is a distance: speed at the end times 3 seconds. Together 73.5 m, too much.',[q.f(g2,B,0,12,lw=2.6).pt(0,0,None,R)],w=7,h=3.8)
_f=lambda x:x*(4-x)
def _hh(t,s):
    q=P((0,4.6),(0,4.6),title=t,step=1,ystep=1)
    for i in range(4): q.rect(i,0,1,_f(i+s)+1e-6,'#d6e4f5',B,1.4)
    return q.f(_f,K,0,4,2.8)
fig(5,'hill','Up and then down: both sums are too small.',[_hh('left: 10',0),_hh('right: 10',1)],w=8.6,h=3.5)
_f=lambda x:x*x+1
def _p(t): return P((0,4.4),(0,19),t,step=1,ystep=5)
q=[]
for t,k,c in [('left: 18',0,B),('right: 34',1,O),('middle: 25',.5,G)]:
    p=_p(t)
    for i in range(4): p.rect(i,0,1,_f(i+k),{B:'#cfe3f8',O:'#fbe3c4',G:'#bfe6cf'}[c],c,1.4)
    q.append(p.f(_f,K,0,4.15,2.2))
p=_p('trapezoids: 26')
for i in range(4): p.poly([(i,0),(i,_f(i)),(i+1,_f(i+1)),(i+1,0)],'#e4d7f1',V)
q.append(p.f(_f,K,0,4.15,2.2))
fig(2,'foursums','Same curve, same strips, four answers. The area is 25.33.',q,w=8,h=6,cols=2)
