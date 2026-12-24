from numpy import *
def desc(g,x,a,n):
    o=[x]
    for _ in range(n): d=g(*o[-1]); o.append((o[-1][0]-a*d[0],o[-1][1]-a*d[1]))
    return o
def pth(p,q,c=R,ms=5):
    for i,j in zip(q[:-1],q[1:]): p.seg(i,j,c,2.4)
    for i in q[:-1]: p.pt(*i,None,c=c,ms=ms)
    return p.pt(*q[0],None,c=K,ms=8).pt(*q[-1],None,c=O,ms=8)
f=lambda x,y:.5*x*x+1.2*y*y+.5*x*y; g=lambda x,y:(x+.5*y,2.4*y+.5*x)
fig(1,'path','Start black, end orange. The steps get shorter by themselves.',[pth(cmap(P((-3.4,3),(-2.4,2.4),None,eq=True,xt=[],yt=[]),f,[.1,.5,1.2,2.2,3.5,5,7],lab=False),desc(g,(-3,2.1),.18,16))],w=7,h=5)
def Q_(t,A,B_,C): return S3((-1.3,1.3),(-1.3,1.3),(-3.4,7),t,ticks=False,box=False,view=(-60,28)).surf(lambda x,y:A*x*x+2*B_*x*y+C*y*y,n=30,al=.88)
fig(2,'forms','$AC-B^2$ positive, negative, zero.',[Q_('$x^2+xy+y^2$',1,.5,1),Q_('$x^2+4xy+y^2$',1,2,1),Q_('$x^2+2xy+y^2$',1,1,1)],w=12,h=4,ws=.02)
A=lambda t,x=(-2,2),y=(-1.6,1.6):P(x,y,t,eq=True,axes=False)
h=lambda x,y:x**4-2*x*x+y*y; dh=lambda x,y:(4*x**3-4*x,2*y)
a=cmap(A('two valleys'),h,[-.9,-.6,-.3,0,.4,1,2,4],lab=False); pth(a,desc(dh,(.25,1.4),.06,25)); pth(a,desc(dh,(-.25,1.4),.06,25),c=B)
b=pth(cmap(A('a narrow valley',(-3.2,1.2),(-1.76,1.76)),lambda x,y:.5*x*x+6*y*y,[.05,.4,1.2,2.6,4.6,7.5],lab=False),desc(lambda x,y:(x,12*y),(-3,.9),.155,22))
c=pth(cmap(A('near a saddle'),lambda x,y:x*x-y*y,[-2,-1.2,-.6,-.2,0,.2,.6,1.2,2],lab=False),desc(lambda x,y:(2*x,-2*y),(1.7,.03),.1,21))
fig(3,'trouble','Two starts, two ends. A zigzag. Short steps near the saddle.',[a,b,c],w=13,h=4)
