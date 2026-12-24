from numpy import *
F=lambda x,y:(x**3,0*x); p=P((-.35,2.35),(-1.25,1.25),None,eq=True,step=1)
for x in arange(-.2,2.2,.2):
    for y in arange(-1.1,1.15,.2):
        if abs(x)>.35: p.arr((x,y),(x+minimum(x**3*.055,.45) if x>0 else x+x**3*.055,y),'#b9c3cc',1.3,ms=8)
for r,c in((1,B),(.5,G),(.2,R)): p.ell(1,0,r,r,ec=c,lw=3)
p.pt(1,0,None,ms=6).txt(1.78,.98,'3.75',c=B,fs=15).txt(1.44,.52,'3.19',c=G,fs=15).txt(1.3,-.2,'3.03',c=R,fs=15)
fig(1,'shrink','Flux per area for three circles. In the limit: 3.',[p],w=6.2,h=5.2)
q=P((-2.6,2.9),(-2,2),None,eq=True,axes=False).rect(-1.1,-.8,2.2,1.6,'#cfe2f3',B,2.4).arr((.75,0),(2.15,0),R,3.4).arr((-1.75,0),(-.65,0),R,3.4).arr((0,.5),(0,1.6),G,3.4).arr((0,-1.35),(0,-.45),G,3.4).txt(2.45,.3,'$P$',c=R,fs=19).txt(-1.95,.3,'$P$',c=R,fs=19).txt(.3,1.55,'$Q$',c=G,fs=19).txt(.3,-1.45,'$Q$',c=G,fs=19).txt(-.8,-1.08,'$\\Delta x$',fs=16).txt(1.45,-.55,'$\\Delta y$',fs=16)
fig(2,'square','Right minus left, top minus bottom.',[q],w=5.8,h=4.4)
