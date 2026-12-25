from math import *
f=lambda x:(x-3)**3/6-1.6*(x-3)+3
p=P((0,6.4),(0,6.4),None,xt=[],yt=[]).f(f,R,.45,3,lw=3.2).f(f,G,3,5.75,lw=3.2)
for a in(.75,1.21,1.9): p.tan(f,a,K,half=.5 if a>1 else .33,lw=1.6)
for a in(4.1,4.79,5.45): p.tan(f,a,K,half=.5 if a<5 else .33,lw=1.6)
p.pt(3,3,'inflection point',c=O,dx=12,dy=8,fs=14).txt(1.55,5.6,'cap: slope decreasing',c=R,fs=14).txt(4.75,.62,'cup: slope increasing',c=G,fs=14)
fig(1,'idea','First the slope decreases (cap), then it increases (cup).',[p],w=7,h=4)
def pc(t,fn,s1,s2,c): return P((0,4),(0,4),axes=False).rect(0,0,4,4,fc='white',ec='#bbbbbb').f(fn,c,.5,3.5,lw=3.6).txt(2,4.4,t,fs=13).txt(.25,-.45,"$f'$ %s"%s1,ha='left',fs=14).txt(2.3,-.45,"$f''$ %s"%s2,ha='left',fs=14)
fig(2,'four','The four kinds of pieces: green bends like a cup, red like a cap.',[pc('up, steeper',lambda x:.5+3*((x-.5)/3)**2.2,'> 0','> 0',G),pc('up, flatter',lambda x:3.5-3*((3.5-x)/3)**2.2,'> 0','< 0',R),pc('down, flatter',lambda x:.5+3*((3.5-x)/3)**2.2,'< 0','> 0',G),pc('down, steeper',lambda x:3.5-3*((x-.5)/3)**2.2,'< 0','< 0',R)],w=12,h=3.2,cols=4)
g=lambda x:(x**3-12*x)/6
q=P((-4.6,4.6),(-4,4),None,step=2,ystep=2).f(g,R,-4,0,lw=3).f(g,G,0,4,lw=3)
for a in(-2,0,2): q.dash((a,-4),(a,4))
q.pt(-2,g(-2),None).pt(2,g(2),None).pt(0,0,None,c=O)
for i,x in enumerate((-3.2,-1,1,3.2)): q.txt(x,3.6,str(i+1),fs=17,c=K)
fig(3,'read','Direction changes at $-2$ and 2. The bend changes at 0.',[q],w=6.8,h=3.9)
h=lambda x:x**3/6-2*x
a=P((-4,4),(-3.6,3.6),'$f$',step=2,ystep=2).f(h,R,-3.9,0,lw=3).f(h,G,0,3.9,lw=3).pt(0,0,None,c=O).txt(-2.6,3.25,'cap',c=R,fs=13).txt(2.6,-3.2,'cup',c=G,fs=13)
b=P((-4,4),(-3.6,6.4),"$f'$: lowest at 0",step=2,ystep=2).f(lambda x:x*x/2-2,R,-3.9,0,lw=3).f(lambda x:x*x/2-2,G,0,3.9,lw=3).pt(0,-2,None,c=O)
c=P((-4,4),(-4,4),"$f''$: changes sign at 0",step=2,ystep=2).f(lambda x:x,R,-3.9,0,lw=3).f(lambda x:x,G,0,3.9,lw=3).pt(0,0,None,c=O).txt(-2.4,1,'negative',c=R,fs=13).txt(2.4,-1,'positive',c=G,fs=13)
fig(4,'stack',"The same place seen in $f$, in $f'$ and in $f''$.",[a,b,c],w=11,h=3.5,cols=3)
u=lambda x:2.6*sin(pi*x/2.2+.42)*.75-.16*x
import numpy as np
from scipy.optimize import brentq
r=[ (k*pi-.42)*2.2/pi for k in(-1,0,1)]
s=P((-4.4,4.4),(-3.2,3.6),None,step=1,ystep=1)
L_=[-3.9]+r+[3.9]
for i in range(4):
    A,Z=L_[i],L_[i+1]; m=(A+Z)/2; cup=sin(pi*m/2.2+.42)<0; s.f(u,G if cup else R,A,Z,lw=3.2).txt(m,3.3 if not cup else -2.95,'cup' if cup else 'cap',c=G if cup else R,fs=14)
for v in r: s.pt(v,u(v),None,c=O)
fig(5,'count','Cap, cup, cap, cup: three changes, three inflection points.',[s],w=7.4,h=3.8)

cu=lambda x:.6+.5*(x-3)**2; ca=lambda x:5.2-.5*(x-3)**2
a=P((0,6),(-.6,6.2),'cup: above its tangent lines',xt=[],yt=[]).f(cu,G,.1,5.9,lw=3.2); b=P((0,6),(-.6,6.2),'cap: below its tangent lines',xt=[],yt=[]).f(ca,R,.1,5.9,lw=3.2)
for x0 in(1.4,3,4.6): a.tan(cu,x0,K,half=1.25,lw=1.8).pt(x0,cu(x0),None,c=K); b.tan(ca,x0,K,half=1.25,lw=1.8).pt(x0,ca(x0),None,c=K)
fig(0,'tangents','The curve leaves the tangent line upward in a cup and downward in a cap.',[a,b],w=9.6,h=3.6,cols=2)
def kd(t,f,c1,c2,x=1.9,n=801): return P((-2.2,2.2),(-2.4,2.4),t,xt=[],yt=[]).f(f,c1,-x,0,lw=3.2,n=n).f(f,c2,0,x,lw=3.2,n=n).pt(0,0,None,c=O)
fig(0,'kinds','The first three have an inflection point at 0. The last one has none.',[kd('$\\frac{x^3}{3}+\\frac{x}{2}$: yes',lambda x:x**3/3+x/2,R,G,1.6),kd('$\\frac{x^3}{2}$: yes',lambda x:x**3/2,R,G,1.66),kd('$\\sqrt[3]{x}$: yes',lambda x:float(np.cbrt(x)),G,R,2.1),kd('$\\frac{x^4}{4}$: no',lambda x:x**4/4,G,G,1.74)],w=12.4,h=3.1,cols=4)
w_=lambda x:1.5*sin(x)+.25*x+1.6
c=P((-.9,9.6),(0,5.9),None,xt=[],yt=[]).f(w_,B,0,9.1,lw=3.2,n=500)
for n,x0,dx,dy in(('A',1.738,0,12),('B',pi,10,8),('C',4.545,0,-24),('D',5.35,14,-10),('E',2*pi,-14,6)): c.pt(x0,w_(x0),n,c=K,dx=dx,dy=dy,ha='center',fs=18)
fig(0,'labels','Test every letter: is the bend different before and after it?',[c],w=7.2,h=3.8)
