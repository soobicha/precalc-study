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
fig(2,'dome','The same round base. The half circles build half of a ball.',Q,w=9.4,h=3.9)
