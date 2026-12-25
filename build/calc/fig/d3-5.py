import numpy as np
m=lambda x,y:2*x-y; Y=lambda x:2*x-2+5*np.exp(-x)
def E_(h,b=2,x=0,y=3):
    r=[(x,y)]
    for _ in range(round((b-x)/h)): x,y=r[-1]; r.append((x+h,y+h*m(x,y)))
    return r
p=P((-.15,2.5),(0,3.5),step=.5,ystep=1).field(m,[.25*k for k in range(0,10)],[.5+.25*k for k in range(0,11)],c='#9aa5b1').f(Y,B,0,2.35,lw=3)
r=E_(.5)
for a,b in zip(r,r[1:]): p.seg(a,b,R,2.8)
for a,t,dx,dy in zip(r,(None,'1.5','1.25','1.625','2.3125'),(0,-10,0,8,8),(0,-10,-15,-13,-11)): p.pt(*a,t,c=R,dx=dx,dy=dy)
p.txt(1.55,2.55,'true curve',c=B,bg=True,fs=14).txt(.62,.85,'Euler, $h=0.5$',c=R,bg=True,fs=14)
fig(1,'walk',"$y'=2x-y$ from $(0,3)$. At every red corner the slope is read again.",[p],w=6.8,h=4.6)
q=P((-.1,2.5),(0,3.4),step=.5,ystep=1).f(Y,B,0,2,lw=3.2)
for h,c in((1,R),(.5,O),(.25,G)):
    r=E_(h)
    for a,b in zip(r,r[1:]): q.seg(a,b,c,2.4)
    q.pt(*r[-1],'%s'%('$h=1$' if h==1 else '$h=0.5$' if h==.5 else '$h=0.25$'),c=c,dx=9,dy=-4 if h<1 else 0,ms=6)
q.pt(2,Y(2),'true: 2.68',c=B,dx=9,dy=7,ms=6)
fig(3,'steps','Half the step, about half the error.',[q],w=6.6,h=4.2)
f=lambda w:w*w
def J(h,n,c,t,xm,ym):
    a=P((-xm,xm),(-ym*.09,ym),title=t,step=1,ystep=4 if ym>9 else 1,xl='w',yl='L').f(f,B,lw=2.6); w=2
    for i in range(n): v=w-2*h*w; a.arr((w,f(w)),(v,f(v)),c,2); a.pt(w,f(w),None,c=c,ms=6); w=v
    return a.pt(w,f(w),None,c=c,ms=6)
fig(5,'rate','Gradient descent on $L=w^2$ from $w=2$. Left it reaches the bottom, right it climbs out of the valley.',[J(.4,3,G,'learning rate 0.4',2.6,5.2),J(1.1,5,R,'learning rate 1.1',5.6,30)],w=10,h=3.9)
o=P((-.1,3.4),(0,3.6),nox=True,noy=True).f(lambda x:1+.55*x*x*.6+.15*x,B,0,3.05,lw=3.2)
F_=lambda x:1+.33*x*x+.15*x; a_=1.; m_=.66*a_+.15; o.seg((a_,F_(a_)),(2.8,F_(a_)+1.8*m_),R,3).pt(a_,F_(a_),'$(x,\\,y)$',c=K,dx=-16,dy=12).seg((a_,F_(a_)),(2.8,F_(a_)),D,1.6).seg((2.8,F_(a_)),(2.8,F_(a_)+1.8*m_),O,3).seg((2.8,F_(a_)+1.8*m_),(2.8,F_(2.8)),V,3).pt(2.8,F_(a_)+1.8*m_,None,c=R).txt(1.9,F_(a_)-.22,'$h$',c=D,fs=16).txt(2.88,F_(a_)+.75,'slope $\\cdot\\,h$',c=O,ha='left').txt(2.88,3.3,'error',c=V,ha='left').txt(1.15,2.9,'true curve',c=B,ha='left').txt(1.55,1.72,'tangent',c=R,ha='left',bg=True)
fig(2,'onestep','One step: $h$ to the right, slope times $h$ up. The curve bends away a little.',[o],w=6.6,h=4.2)
e_=P((-.08,1.32),(.8,2.95),step=.5,ystep=.5).f(np.exp,B,0,1,lw=3.4)
for n,c in((1,R),(2,O),(5,G)):
    v=[(i/n,(1+1/n)**i) for i in range(n+1)]
    for a,b in zip(v,v[1:]): e_.seg(a,b,c,2.4)
    e_.pt(*v[-1],'%d step%s: %.4g'%(n,'' if n==1 else 's',v[-1][1]),c=c,dx=9,dy=-4,ms=6)
e_.pt(1,np.e,'$e=2.718$',c=B,dx=9,dy=2,ms=6)
fig(4,'euler_e',"$y'=y$ from $(0,1)$. More steps come closer to $e$.",[e_],w=6.6,h=4.2)
