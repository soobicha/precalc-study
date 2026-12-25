from math import *
f=lambda x:x**3-3*x**2-9*x+5
p=P((-3,7),(-32,70),None,step=1,ystep=20).f(f,B,-2,6,lw=3).pt(-2,3,'end',c=D,dx=-6,dy=11,ha='right').pt(-1,10,'critical',c=D,dx=0,dy=14,ha='center').pt(3,-22,'critical: lowest',c=G,dx=8,dy=-10).pt(6,59,'end: highest',c=R,dx=-10,dy=2,ha='right').dash((-2,0),(-2,3)).dash((6,0),(6,59))
fig(1,'idea','Four candidates. The highest and the lowest value are among them.',[p],w=6.8,h=4.1)
g=lambda x:x-4*sqrt(x)
q=P((0,10),(-4.8,1),None,step=1,ystep=1).f(g,D,0,1,lw=1.6,ls='--').f(g,B,1,9,lw=3).f(g,D,9,10,lw=1.6,ls='--').pt(1,-3,'(1, −3)',c=R,dx=8,dy=10).pt(9,-3,'(9, −3)',c=R,dx=-6,dy=12,ha='right').pt(4,-4,'(4, −4)',c=G,dx=0,dy=-15,ha='center').dash((1,-3),(9,-3),R)
fig(2,'sqrt','$f(x)=x-4\\sqrt{x}$ on $[1,9]$. The largest value $-3$ is reached at both ends.',[q],w=6.8,h=3.6)
a=P((-3,14),(-4,2.6),'$x\\,e^{-x/4}$',step=4,ystep=1).f(lambda x:x*exp(-x/4),B,-2.3,14,lw=3).pt(4,4/e,'maximum',c=R,dx=0,dy=13,ha='center').txt(6.5,-2.2,'no minimum',c=D,fs=13)
b=P((0,3),(-.8,3.2),'$x\\,\\ln x$',step=1,ystep=1).f(lambda x:x*log(x),B,.0005,2.9,lw=3,n=900).pt(1/e,-1/e,'minimum',c=G,dx=10,dy=-10).txt(1.0,2.1,'no maximum',c=D,fs=13)
c=P((-4,4),(-.4,1.4),'$1/(x^2+1)$',step=2,ystep=.5).f(lambda x:1/(x*x+1),B,-4,4,lw=3).pt(0,1,'maximum',c=R,dx=10,dy=8).txt(2.1,-.27,'never reaches 0',c=D,fs=12.5)
fig(3,'domain','Without end points an extremum may be missing.',[a,b,c],w=11,h=3.4,cols=3)

def pl(title,f,m,c=R): return P((-.2,4.4),(-.2,4.4),title,xt=[(.5,'$a$'),(3.7,'$b$')],yt=[]).f(f,B,.5,3.7,lw=3,n=901).pt(.5,f(.5),None,c=D).pt(3.7,f(3.7),None,c=D).pt(m,f(m),None,c=c,ms=9)
fig(0,'places','The highest point (red): an end, a rounded hilltop or a sharp tip.',[pl('left end',lambda x:3.7-1.1*(x-.5)+.13*(x-.5)**2,.5),pl('right end',lambda x:.6+.3*(x-.5)**2,3.7),pl('hilltop',lambda x:3.6-.95*(x-2)**2,2),pl('sharp tip',lambda x:3.7-1.35*abs(x-2.2),2.2)],w=12.4,h=3.1,cols=4)
import numpy as np
c2=lambda x:float(np.cbrt(x*x))
k=P((-2,9.6),(-.6,4.8),None,step=2,ystep=1).f(c2,B,-1,8,lw=3,n=1801).pt(-1,1,'(−1, 1)',c=D,dx=-4,dy=12,ha='center').pt(8,4,'(8, 4)',c=R,dx=0,dy=12,ha='center').pt(0,0,None,c=G).txt(1.5,.42,"minimum, $f'$ undefined",c=G,fs=14,ha='left')
fig(0,'tip','$f(x)=\\sqrt[3]{x^2}$ on $[-1,8]$. The lowest point is the sharp tip.',[k],w=6.8,h=3.6)
def fe(title,f,lo,hi,y,n): return P((-3.2,3.2),y,title+':\n'+n[0],xt=[],yt=[]).f(f,B,lo,hi,lw=3,n=500)
fig(0,'farends','Only the far ends decide whether an absolute extremum can exist.',[fe('both up',lambda x:.35*x**4-1.2*x*x+1,-2.28,2.28,(-2,5),('lowest value exists',-1.45,G)),fe('both down',lambda x:-.35*x**4+1.2*x*x-1,-2.28,2.28,(-5,2),('highest value exists',1.5,R)),fe('one down, one up',lambda x:.5*x**3-1.5*x,-2.5,2.5,(-4.6,4.6),('neither',-3.6,D)),fe('toward a number',lambda x:3/(x*x+1),-3.1,3.1,(-1.4,4),('0 is never reached',-.65,D))],w=12.4,h=3.1,cols=4)
