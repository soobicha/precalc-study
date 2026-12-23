from math import *
m=lambda x,y:x+2*y
R5=[-2,-1.5,-1,-.5,0,.5,1,1.5,2]
a=P((-2.6,2.6),(-2.6,2.6),'one point',step=1,ystep=1,eq=True).seg((.82,.46),(1.18,1.54),O,5).pt(1,1,None,c=R,ms=9).txt(.55,-1.4,'$x+2y$\n$=1+2\\cdot1=3$',c=O,fs=15,ha='left')
b=P((-2.6,2.6),(-2.6,2.6),'many points',step=1,ystep=1,eq=True).field(m,R5,R5,c=B,lw=2)
fig(1,'idea',r'The rule $\frac{dy}{dx}=x+2y$ at one point and at many.',[a,b],w=8.4,h=4.2)
q=P((0,16),(-1.1,1.6),axes=False,eq=True)
for i,(s,l,c) in enumerate([(0,'0',K),(.5,r'$\frac{1}{2}$',G),(1,'1',G),(3,'3',G),(-.5,r'$-\frac{1}{2}$',R),(-1,'−1',R),(-3,'−3',R),(None,'no slope',O)]):
    x=1+2*i; t=pi/2 if s is None else atan(s); q.seg((x-.72*cos(t),.55-.72*sin(t)),(x+.72*cos(t),.55+.72*sin(t)),c,4).pt(x,.55,None,c=K,ms=6).txt(x,-.72,l,c=c,fs=15)
fig(2,'slopes','The number tells you how steep the short line is.',[q],w=8.6,h=2.1)
p=P((-1.8,1.8),(-1.7,1.7),None,step=1,ystep=1)
for x in(-1,0,1):
    for y in(-1,0,1):
        s=m(x,y); t=atan(s*1.02); c=G if s>0 else(R if s<0 else K); p.seg((x-.24*cos(t),y-.24*sin(t)),(x+.24*cos(t),y+.24*sin(t)),c,4).txt(x+.33,y+(.2 if s<=0 else -.2),str(s).replace('-','−'),c=c,fs=16,bg='white')
fig(3,'nine',r'$\frac{dy}{dx}=x+2y$ at nine points. Green rises, red falls.',[p],w=5.8,h=4.6)
r=[-2,-1.5,-1,-.5,0,.5,1,1.5,2]; ry=[-1,-.5,0,.5,1,1.5,2,2.5,3]
fig(4,'sign','Only $x$: columns. Only $y$: rows. Both: neither.',[P((-2.5,2.5),(-2.5,2.5),r'$\frac{dy}{dx}=\frac{x}{2}$',step=1,ystep=1,eq=True).band(1.26,1.74,'#fbe3cd').field(lambda x,y:x/2,r,r,c=B,lw=1.9),P((-2.5,2.5),(-1.5,3.5),r'$\frac{dy}{dx}=2-y$',step=1,ystep=1,eq=True).hband(.26,.74,'#fbe3cd').field(lambda x,y:2-y,r,ry,c=B,lw=1.9),P((-2.5,2.5),(-2.5,2.5),r'$\frac{dy}{dx}=x+2y$',step=1,ystep=1,eq=True).op(lambda ax:ax.plot([-2.4,2.4],[1.2,-1.2],color='#fbe3cd',lw=11,zorder=0)).field(m,r,r,c=B,lw=1.9)],w=10.8,h=4,cols=3)
S=[-2,-1.5,-1,-.5,0,.5,1,1.5,2]
def quad(fn,t):
    g=P((-2.4,2.4),(-2.4,2.4),t,step=1,ystep=1,eq=True)
    def go(ax,fn=fn):
        for x in S:
            for y in S:
                try: s=fn(x,y)
                except ZeroDivisionError:
                    if x==0: continue
                    s=None
                th=pi/2 if s is None else atan(s); c=O if s is None else(K if s==0 else(G if s>0 else R)); ax.plot([x-.19*cos(th),x+.19*cos(th)],[y-.19*sin(th),y+.19*sin(th)],color=c,lw=2.1,solid_capstyle='round',zorder=3)
    return g.op(go)
fig(5,'quad','Green rises, red falls, black is horizontal, orange is vertical.',[quad(lambda x,y:x*y,'$x\\cdot y$'),quad(lambda x,y:-x*y,'$-x\\cdot y$'),quad(lambda x,y:x/y,r'$\frac{x}{y}$'),quad(lambda x,y:-x/y,r'$-\frac{x}{y}$')],w=7.4,h=7.6,cols=2,hs=.3)
fig(6,'puzzle','Which equation belongs to this field?',[P((-2.5,2.5),(-1.5,4.5),None,step=1,ystep=1,eq=True).field(lambda x,y:2-y,r,[-1,-.5,0,.5,1,1.5,2,2.5,3,3.5,4],c=B,lw=2)],w=5,h=5)
