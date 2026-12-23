from math import *
a=P((0,4),(0,4.2),'minimum',xt=[(2,'$c$')],yt=[]).f(lambda x:1+.75*(x-2)**2,G,.1,3.9,lw=3).seg((1.1,1),(2.9,1),K,2).pt(2,1,None,c=G).txt(2,2.6,"$f'(c)=0$\n$f''(c)>0$",c=K,fs=15)
b=P((0,4),(0,4.2),'maximum',xt=[(2,'$c$')],yt=[]).f(lambda x:3.4-.75*(x-2)**2,R,.1,3.9,lw=3).seg((1.1,3.4),(2.9,3.4),K,2).pt(2,3.4,None,c=R).txt(2,1.6,"$f'(c)=0$\n$f''(c)<0$",c=K,fs=15)
fig(1,'idea','Level and a cup: minimum. Level and a cap: maximum.',[a,b],w=8.6,h=3.6)
def z(t,fn,s): return P((-2,2),(-3,3),t,step=1,ystep=1).f(fn,B,-1.32 if '4' in t else -1.42,1.32 if '4' in t else 1.42,lw=3).pt(0,0,None,c=O).txt(1.1,1.7 if 'max' in s else -1.5,s,fs=13)
fig(2,'zero',"All three have $f'(0)=0$ and $f''(0)=0$. The two numbers can't tell them apart.",[z('$x^4$',lambda x:x**4,'minimum'),z('$-x^4$',lambda x:-x**4,'maximum'),z('$x^3$',lambda x:x**3,'neither')],w=10.4,h=3.5,cols=3)
f=lambda x:x**3-3*x**2-24*x+10
p=P((-5.2,7.2),(-90,60),None,step=2,ystep=20).f(f,B,-4.8,6.9,lw=3).pt(-2,38,"$f''(-2)=-18$:\nmaximum",c=R,dx=-16,dy=20,ha='center').pt(4,-70,"$f''(4)=18$: minimum",c=G,dx=0,dy=-14,ha='center').seg((-3,38),(-1,38),R,2).seg((3,-70),(5,-70),G,2)
fig(3,'example','$f(x)=x^3-3x^2-24x+10$. One number for each critical point is enough.',[p],w=6.8,h=4.1)
