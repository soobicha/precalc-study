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
fig(2,'steps','Half the step, about half the error.',[q],w=6.6,h=4.2)
f=lambda w:w*w
def J(h,n,c,t,xm,ym):
    a=P((-xm,xm),(-ym*.09,ym),title=t,step=1,ystep=4 if ym>9 else 1,xl='w',yl='L').f(f,B,lw=2.6); w=2
    for i in range(n): v=w-2*h*w; a.arr((w,f(w)),(v,f(v)),c,2); a.pt(w,f(w),None,c=c,ms=6); w=v
    return a.pt(w,f(w),None,c=c,ms=6)
fig(3,'rate','Gradient descent on $L=w^2$ from $w=2$. Left it reaches the bottom, right it climbs out of the valley.',[J(.4,3,G,'learning rate 0.4',2.6,5.2),J(1.1,5,R,'learning rate 1.1',5.6,30)],w=10,h=3.9)
