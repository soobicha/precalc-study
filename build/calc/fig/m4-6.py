from numpy import *
from c3d import heat
p=P((-.3,3.5),(-.3,2.4),None,eq=True,step=1)
for i in range(12):
    for j in range(8): x,y=i/4+.125,j/4+.125; p.rect(i/4,j/4,.25,.25,tuple(heat((x*x+y)/10.5)*.55+.45),'white',.8)
p.rect(1.75,1,.25,.25,R,K,1.8).txt(1.2,1.62,'density $\\cdot$ $dA$',fs=14).arr((1.5,1.5),(1.83,1.18),K,1.6)
fig(1,'plate','Orange: heavy, blue: light. Add up all small masses.',[p],w=6.6,h=4.5)
A=lambda t,r:(r*cos(t),r*sin(t)); q=P((-.4,4),(-.3,3.4),None,eq=True,axes=False)
for r in(1,1.7,2.4,3.1,3.8): q.par(lambda t,r=r:r*cos(t),lambda t,r=r:r*sin(t),0,1.35,'#b9c3cc',1.4)
for t in arange(0,1.4,.27): q.seg((0,0),A(t,3.9),'#b9c3cc',1.4)
def C(a,b,t,u,c): T=linspace(t,u,20); q.poly([A(z,a) for z in T]+[A(z,b) for z in T[::-1]],fc=c,ec=K,lw=1.6)
C(1,1.7,.54,.81,'#9cc3e6'); C(3.1,3.8,.54,.81,'#f0b070'); a,b=A(.44,3.45); q.txt(a+.05,b-.02,'$dr$',fs=17); a,b=A(.7,4.12); q.txt(a+.1,b,'$r\\,d\\theta$',fs=17)
fig(2,'piece','Same $dr$, same $d\\theta$, but further out more area.',[q],w=6,h=4.8)
R_=lambda t:cos(2*t); z=P((-1.25,1.35),(-1.2,1.2),None,eq=True,step=1).par(lambda t:R_(t)*cos(t),lambda t:R_(t)*sin(t),0,2*pi,B,2.8); T=linspace(-pi/4,pi/4,80); z.poly([(R_(t)*cos(t),R_(t)*sin(t)) for t in T],fc='#cfe2f3',ec=None); t=.32; z.arr((0,0),(R_(t)*cos(t),R_(t)*sin(t)),O,3).txt(1.02,.42,'$r=\\cos 2\\theta$',c=B,fs=16)
fig(3,'flower','$r$ runs from the center to the edge.',[z],w=5.4,h=4.9)
