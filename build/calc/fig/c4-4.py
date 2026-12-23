from math import *
import matplotlib.patches as mp
p=P((-3.3,9.4),(-3.3,3.3),axes=False,eq=True)
for r,f in((3,'#cfe0f3'),(2,'#e3edf8'),(1,'#f3f8fd')): p.op(lambda ax,r=r,f=f:ax.add_patch(mp.Circle((0,0),r,fc=f,ec=B,lw=2)))
p.arr((0,0),(3*cos(.5),3*sin(.5)),R,2,t='$r$',dy=8)
for y,t,c in((2.1,'radius 0 to 1: area $+\\pi$',K),(0,'radius 1 to 2: area $+3\\pi$',K),(-2.1,'radius 2 to 3: area $+5\\pi$',K)): p.txt(3.9,y,t,ha='left',fs=15)
fig(1,'idea','The radius grows by 1 each time, but every ring is larger than the one before.',[p],w=7,h=3.8)
q=P((-.6,13),(-.9,6.2),axes=False)
q.rect(0,0,8,4,'#e3edf8',B).rect(8,0,1.6,4,'#fdf0de',O).rect(0,4,8,1.1,'#e4f2e4',G).txt(4,2,'$A=lw$',c=B,fs=19).txt(4,-.5,'$l$',fs=17).txt(-.35,2,'$w$',fs=17).txt(9.9,2,'strip on the side:\n$\\frac{dl}{dt}\\cdot w$',c=O,ha='left',fs=15).txt(9.9,4.7,'strip on the top:\n$l\\cdot\\frac{dw}{dt}$',c=G,ha='left',fs=15).rect(8,4,1.6,1.1,'white',D)
fig(2,'product','The product rule as a picture. The small corner disappears when the time step goes to 0.',[q],w=8,h=3.9)
r=P((-2.2,9),(-1.7,6.6),axes=False,eq=True)
r.rect(-.7,-1.5,1.4,8,'#ededed','#ededed').rect(-2,-.7,10.8,1.4,'#ededed','#ededed').seg((0,0),(6.4,0),B,2.6).seg((0,0),(0,4.8),G,2.6).seg((6.4,0),(0,4.8),R,2.6).rect(0,0,.45,.45,'none' if False else 'white',K).rect(5.9,-.35,1.1,.7,B,B).rect(-.35,4.4,.7,1.1,G,G).txt(3.2,-.42,'$x$',c=B,fs=18).txt(-.42,2.3,'$y$',c=G,fs=18).txt(3.7,2.9,'$d$',c=R,fs=19).arr((5.6,-1.15),(4.2,-1.15),B,2).arr((-1.2,4.6),(-1.2,3.3),G,2).txt(5.2,4.9,'$x^2+y^2=d^2$',fs=18)
fig(3,'cars','Seen from above: the roads give the right angle, so Pythagoras is the equation.',[r],w=6.6,h=4.3)
