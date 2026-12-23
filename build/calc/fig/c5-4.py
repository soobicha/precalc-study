from math import *
def sh(t,fn,a,c,b): return P((0,4),(0,4),None,xt=[(2,'$c$')],yt=[],xl='x',yl='y').f(fn,B,.35,3.65,lw=3).seg((1.35,fn(2)),(2.65,fn(2)),K,2).pt(2,fn(2),None,c=c).txt(2,4.35,t,c=c,fs=14).txt(.75,.42,a,c=G if a=='+' else R,fs=22).txt(3.3,.42,b,c=G if b=='+' else R,fs=22)
fig(1,'idea',"The signs of $f'$ before and after the level place decide.",[sh('maximum',lambda x:3.3-.75*(x-2)**2,'+',R,'−'),sh('minimum',lambda x:1.1+.75*(x-2)**2,'−',G,'+'),sh('neither',lambda x:2.2+.42*(x-2)**3,'+',D,'+'),sh('neither',lambda x:2.2-.42*(x-2)**3,'−',D,'−')],w=12.4,h=3.1,cols=4)
f=lambda x:x**5-5*x**4
p=P((-2.4,5.8),(-300,150),None,step=1,ystep=100).f(f,G,-2,0,lw=3).f(f,R,0,4,lw=3).f(f,G,4,5.25,lw=3).pt(0,0,'maximum (0, 0)',dx=8,dy=12).pt(4,-256,'minimum (4, −256)',dx=-12,dy=-2,ha='right')
fig(2,'poly','$f(x)=x^5-5x^4$: up, down, up.',[p],w=6.4,h=3.9)
import numpy as np
g=lambda x:np.cbrt((x*x-4)**2)
q=P((-4,4),(-.5,4.4),None,step=1,ystep=1).f(g,B,-3.4,3.4,lw=3,n=2401).pt(-2,0,None,c=G).pt(2,0,None,c=G).pt(0,16**(1/3),None,c=R).seg((-.8,16**(1/3)),(.8,16**(1/3)),R,2).txt(.25,3.15,"maximum, $f'=0$",c=R,fs=13,ha='left').txt(3.3,.8,'minimum,\n$f\'$ undefined',c=G,fs=12.5).txt(-3.3,.8,'minimum,\n$f\'$ undefined',c=G,fs=12.5)
fig(3,'cusp','$f(x)=(x^2-4)^{2/3}$ has three critical points. Two of them are sharp.',[q],w=6.8,h=3.7)
h=lambda x:x*x/(x-3)
r=P((-6,13),(-16,28),None,step=3,ystep=5).f(h,B,-6,2.75,lw=3).f(h,B,3.25,13,lw=3).dash((3,-16),(3,28),O).pt(0,0,'relative maximum 0',c=R,dx=-6,dy=14,ha='right').pt(6,12,'relative minimum 12',c=G,dx=2,dy=-16,ha='left').txt(3.3,-11,'no value at 3',c=O,fs=12,ha='left')
fig(4,'quotient','$f(x)=\\frac{x^2}{x-3}$. The minimum on the right is higher than the maximum on the left.',[r],w=6.8,h=4.1)
