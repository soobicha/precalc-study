import numpy as np
p=P((-.2,14.6),(-1.5,3.1),axes=False,eq=True); s=2.3
S=[([(0,0),(s,0),(s,s),(0,s)],'$1$'),([(0,0),(s,0),(0,s)],'$\\frac{1}{2}$'),([(0,0),(s,0),(s/2,s*3**.5/2)],'$\\frac{\\sqrt{3}}{4}$'),([(s/2-s/2*np.cos(t),s/2*np.sin(t)) for t in np.linspace(0,np.pi,60)],'$\\frac{\\pi}{8}$'),([(0,0),(s,0),(s/2,s/2)],'$\\frac{1}{4}$')]
for i,(q,t) in enumerate(S): x=i*3; p.poly([(a+x,b) for a,b in q],'#cfe2f5',B,2).seg((x,0),(x+s,0),R,4).txt(x+s/2,-.35,'$s$',c=R,fs=16).txt(x+s/2,-1.1,t+' $s^2$',fs=20)
p.txt(3+.1,2.72,'leg on the base',fs=12.5,ha='left').txt(12+s/2,1.65,'hypotenuse\non the base',fs=12.5)
fig(1,'factors','The base $s$ is the same each time. In decimals: 1, 0.5, 0.433, 0.393, 0.25.',[p],w=11,h=3.2)
r=lambda x:np.sqrt(max(0,4-x*x)); Q=[]
for sh,t in(('semi','half circles: 16.8'),('eq','equilateral triangles: 18.5')):
    q=P3((-3.6,3.6),(-2,3.6),t).base(r,lambda x:-r(x),-2,2)
    for i in range(-9,10): x=i*.2; q.slx(x,-r(x),r(x),sh,d=.12)
    Q.append(q)
fig(4,'dome','The same round base. The half circles build half of a ball.',Q,w=9.4,h=3.9)
q=P3((-.4,3.4),(-1.6,3.4),'').base(lambda x:4-2*x,lambda x:0,0,2)
for i in range(0,10): q.slx(i*.2,0,4-.4*i,'semi',d=.1)
fig(2,'semi','The strip $4-2x$ is the diameter of the half circle.',[q],w=6.2,h=4)
p=P((-.6,6.6),(-1,3.9),title='hypotenuse on the base',axes=False,eq=True).poly([(0,0),(6,0),(3,3)],'#cfe2f5',B,2.4).dash((3,0),(3,3)).seg((0,0),(6,0),R,4).txt(3,-.55,'$s$',c=R,fs=18).txt(1.1,1.85,'$a$',c=B,fs=18).txt(4.9,1.85,'$a$',c=B,fs=18).txt(3.15,1.1,'$\\frac{s}{2}$',fs=17,ha='left').txt(.95,.3,'45°',fs=13).txt(5.05,.3,'45°',fs=13)
ff=lambda x:4*x-x*x
q=P3((-.4,5.4),(-1.5,3.2),'half of a rugby ball').base(ff,lambda x:x,0,3)
for i in range(1,15): q.slx(i*.2,i*.2,ff(i*.2),'hyp',d=.1)
fig(3,'hyp','Height $\\frac{s}{2}$, area $\\frac12\\cdot s\\cdot\\frac{s}{2}=\\frac14s^2$.',[p,q],w=10,h=3.8)
import numpy as np
a=P((-7,7),(-.8,10.6),title='parabola, cut along $y$',step=3,ystep=3).area(lambda x:9+0*x,-6,6,B,.18,g=lambda x:x*x/4).f(lambda x:x*x/4,B,-6.3,6.3).seg((-6.6,9),(6.6,9),O,2.4).seg((-4,4),(4,4),R,4.5)
t=np.linspace(0,2*np.pi,200)
b=P((-6,6),(-6,6),title='circle, cut along $x$',step=2,ystep=2).poly([(5*np.cos(u),5*np.sin(u)) for u in t],'#dbe8f6',B,2.4).seg((2,-21**.5),(2,21**.5),R,4.5)
c=P((-6,6),(-4,4),title='ellipse, cut along $y$',step=2,ystep=1).poly([(5*np.cos(u),3*np.sin(u)) for u in t],'#dbe8f6',B,2.4).seg((-5/3*8**.5,1),(5/3*8**.5,1),R,4.5)
d=P((-.6,7),(-.6,3.9),title='triangle, cut along $x$',step=1,ystep=1).poly([(0,0),(6,0),(0,3)],'#dbe8f6',B,2.4).seg((2,0),(2,2),R,4.5)
fig(5,'bases','The red strip is $s$. It always runs from edge to edge.',[a,b,c,d],w=10,h=7.4,cols=2)
a=P((-.3,3.4),(-.4,1.5),title='lying strips, $s=e^y$',step=1,ystep=1).op(lambda ax:ax.fill_betweenx(np.linspace(0,1,80),0,np.exp(np.linspace(0,1,80)),color=B,alpha=.18,lw=0)).f(lambda x:np.log(x),B,.8,3.2,lw=3).seg((0,1),(3.2,1),D,1.8)
for v in(.1,.3,.5,.7,.9): a.seg((0,v),(np.exp(v),v),R,3)
b=P3((-.4,3.7),(-.8,3.4),'one leg on the base')
for i in range(9,-1,-1): b.sly(i*.1+.05,0,np.exp(i*.1+.05),'leg',d=.06)
fig(6,'ridge','The strips get longer toward the top of the page, so the triangles grow.',[a,b],w=10,h=3.7)
