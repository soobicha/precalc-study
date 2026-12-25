f=lambda x:x*x/2+1
s=dict(step=1,ystep=2)
fig(1,'idea','Four rectangles instead of the region under the curve.',[P((0,4.9),(0,10.4),None,**s).area(f,0,4,'#8a8a8a').bars(f,0,4,4,'left').f(f,B,0,4.15,lw=3)],w=5.8,h=3.7)
fig(2,'leftright','Left sum 11, right sum 19. The exact area lies between.',[P((0,4.9),(0,10.4),'left sum: 11',**s).bars(f,0,4,4,'left').f(f,B,0,4.15,lw=3).op(lambda ax:ax.plot([0,1,2,3],[f(i) for i in range(4)],'o',color='#c0392b',ms=8,zorder=9)),P((0,4.9),(0,10.4),'right sum: 19',**s).bars(f,0,4,4,'right').f(f,B,0,4.15,lw=3).op(lambda ax:ax.plot([1,2,3,4],[f(i) for i in range(1,5)],'o',color='#c0392b',ms=8,zorder=9))],w=9.2,h=3.7)
t=P((0,6.9),(0,9.4),None,step=1,ystep=2)
for a,b,y,c in((0,2,7,'#cfe2f5'),(2,5,3,'#dcefdc'),(5,6,8,'#fbe3cd')): t.rect(a,0,b-a,y,c,K,1.6)
for x,y,l,dx,ha in((0,4,'4',9,'left'),(2,7,'7',7,'left'),(5,3,'3',-7,'right'),(6,8,'8',7,'left')): t.pt(x,y,l,c=R,dx=dx,dy=7,ha=ha)
t.txt(1,3.2,'$2\\cdot7$',fs=15).txt(3.5,1.4,'$3\\cdot3$',fs=15).txt(5.5,3.6,'$1\\cdot8$',fs=14)
fig(3,'table','A right sum with three different widths: $14+9+8=31$.',[t],w=6,h=3.6)
g=lambda x:.9+.32*x*x; q=lambda x:6.3-.33*x*x
def m(t,fn,rule): return P((0,4.6),(0,7),t,axes=False).bars(fn,0,4,3,rule).f(fn,B,0,4,lw=3).seg((0,0),(4.4,0),K,1.5)
fig(4,'over','One rectangle is enough to see it.',[m('rising, left:\ntoo small',g,'left'),m('rising, right:\ntoo large',g,'right'),m('falling, left:\ntoo large',q,'left'),m('falling, right:\ntoo small',q,'right')],w=10,h=3.1)
tr=P((0,4.9),(0,10.4),'trapezoids: 15',**s)
for i in range(4): tr.poly([(i,0),(i+1,0),(i+1,f(i+1)),(i,f(i))],'#dcefdc',G,1.6)
fig(5,'midtrap','Both are close to the exact area 14.67.',[P((0,4.9),(0,10.4),'midpoints: 14.5',**s).bars(f,0,4,4,'mid').f(f,B,0,4.15,lw=3).op(lambda ax:ax.plot([.5,1.5,2.5,3.5],[f(i+.5) for i in range(4)],'o',color='#c0392b',ms=8,zorder=9)),tr.f(f,B,0,4.15,lw=3)],w=9.2,h=3.7)
import numpy as np
from math import *
cf=np.polyfit([1,3,5,7],[2,5,6,3],3); gr=lambda x:float(np.polyval(cf,x))
s=P((0,8),(0,7.4),None,step=1,ystep=1)
for i in range(1,8): s.seg((i,0),(i,7),'#d5dde6',.8)
for j in range(1,8): s.seg((0,j),(7.5,j),'#d5dde6',.8)
s.bars(gr,1,7,3,'right').f(gr,B,.6,7.3,lw=3).pt(1,2,'(1, 2)',c=B,dx=-6,dy=8,ha='right').pt(3,5,'(3, 5)',c=R,dx=-6,dy=8,ha='right').pt(5,6,'(5, 6)',c=R,dx=8,dy=7).pt(7,3,'(7, 3)',c=R,dx=9,dy=5)
fig(0,'graph','Right sum with 3 pieces of width 2: go up from 3, 5 and 7 to the curve.',[s],w=6.4,h=4.4)
u=lambda x:x*(6-x); v=lambda x:9-u(x)
def hb(fn,L): 
    p=P((0,6.9),(0,10.6),L,step=3,ystep=3)
    for i,y in enumerate((9,9)): p.rect(3*i,0,3,y if fn is not u else 9,'#fbe3cd',O,1.6)
    return p
a=P((0,6.9),(0,10.6),'hill: left sum 27, exact 36',step=3,ystep=3).area(u,0,6,'#8a8a8a').rect(3,0,3,9,'#fbe3cd',O,1.8).f(u,B,0,6,lw=3).pt(3,9,None,c=R).pt(0,0,None,c=R).txt(4.5,4,'$3\\cdot9$',fs=16).txt(1.45,1.6,'$3\\cdot0$',fs=16)
b=P((0,6.9),(0,10.6),'valley: left sum 27, exact 18',step=3,ystep=3).rect(0,0,3,9,'#fbe3cd',O,1.8).area(v,0,6,'#8a8a8a').f(v,B,0,6,lw=3).pt(0,9,None,c=R).pt(3,0,None,c=R).txt(1.9,6,'$3\\cdot9$',fs=16).txt(4.1,2.6,'$3\\cdot0$',fs=16)
fig(0,'hill','Left sums with two pieces. The right sums are 27, too.',[a,b],w=9.4,h=3.7)
q=P((0,6.6),(0,10.4),None,step=1,ystep=2)
H=[f(i) for i in range(5)]
for i in range(4): q.rect(i,0,1,H[i],'#e9eef5','#9aa7b5',1.2).rect(i,H[i],1,H[i+1]-H[i],'#fbe3cd',O,1.8).rect(5,H[i],1,H[i+1]-H[i],'#fbe3cd',O,1.8).seg((i+1.08,(H[i]+H[i+1])/2),(4.95,(H[i]+H[i+1])/2),'#d9b48c',1)
q.f(f,B,0,4,lw=3).txt(5.5,9.5,'8',c=O,fs=17).txt(5.5,.45,'width 1',fs=12)
fig(0,'gap','The four boxes together are as large as one column: width 1, height $9-1=8$.',[q],w=6.6,h=4)
r=P((0,4.8),(0,2.6),None,step=1,ystep=1)
for i in range(4): r.poly([(i,0),(i+1,0),(i+1,sqrt(i+1)),(i,sqrt(i))],'#dcefdc',G,2)
fig(0,'roots','Four trapezoids under $y=\\sqrt{x}$. The first is a triangle.',[r.f(sqrt,B,0,4.4,lw=2.4,n=500)],w=6.8,h=3.3)
d=P((0,9.2),(0,9.4),None,step=1,ystep=2,xl='t',yl='c'); T=[0,1,2,4,8]; C=[0,6,8,5,1]
for i in range(4): d.poly([(T[i],0),(T[i+1],0),(T[i+1],C[i+1]),(T[i],C[i])],['#cfe2f5','#dcefdc','#fbe3cd','#e7ddf3'][i],K,1.6)
for x,y in zip(T[1:],C[1:]): d.pt(x,y,str(y),c=R,dx=-5 if x==1 else 5,dy=7,ha='right' if x==1 else 'left')
fig(0,'drug','Five blood samples, four trapezoids: $3+7+13+12=35$.',[d.pt(0,0,None,c=R).txt(.68,1.3,'3',fs=16).txt(1.5,2.8,'7',fs=16).txt(3,2.8,'13',fs=16).txt(5.4,1.4,'12',fs=16)],w=7,h=3.7)
