from numpy import *
from matplotlib.colors import LinearSegmentedColormap as LC
def H_(t,f,z,zz):
    s=S3((-1.5,1.5),(-1.5,1.5),z,t,ticks=False,box=False,view=(-58,28)).surf(f,n=30,al=.75); s.cur(lambda a:(.75*cos(a),.75*sin(a),f(.75*cos(a),.75*sin(a))),0,2*pi,O,3.4,lift=9).pt(0,0,f(0,0),None,c=R,lift=10); return s
fig(0,'hills','Positive, negative, zero. The orange ring shows the neighbors.',[H_('$\\Delta f>0$',lambda x,y:x*x+y*y,(0,4.5),0),H_('$\\Delta f<0$',lambda x,y:-x*x-y*y,(-4.5,0),0),H_('$\\Delta f=0$',lambda x,y:x*x-y*y,(-2.3,2.3),0)],w=12,h=4,ws=.02)
g=lambda x:x**3-6*x; q=P((-3,3.1),(-9,11.5),None,xt=[-2,-1,0,1,2,3],yt=[-5,5,10]).f(g,B,-2.85,3.02,3)
for x,c in((-1,O),(2,O)):
    h=.62; a,b=(x-h,g(x-h)),(x+h,g(x+h)); q.seg(a,b,c,2,'--').pt(*a,None,c=c,ms=7).pt(*b,None,c=c,ms=7).pt(x,g(x),None,c=R,ms=8).pt(x,(a[1]+b[1])/2,None,c=c,ms=8)
q.txt(-1.55,8.1,'middle of the neighbors: lower',c=K,fs=13.5,bg=True).txt(1.72,-7.6,'middle of the neighbors: higher',c=K,fs=13.5,bg=True)
fig(0,'two','Red: the point. Orange: its two neighbors and the middle between them.',[q],w=7.6,h=5)
f=lambda x,y:1.6*exp(-((x+1.5)**2+y*y))-1.6*exp(-((x-1.5)**2+y*y)); g=lambda x,y:(-2*(x+1.5)*1.6*exp(-((x+1.5)**2+y*y))+2*(x-1.5)*1.6*exp(-((x-1.5)**2+y*y)),-2*y*f(x,y))
A=lambda t:P((-3.2,3.2),(-2.1,2.1),t,eq=True,axes=False)
fig(0,'field','Hill on the left, valley on the right.',[cmap(A('contour lines'),f,[-1.4,-1,-.6,-.25,-.05,.05,.25,.6,1,1.4],lab=False).txt(-1.5,0,'hill',fs=14).txt(1.5,0,'valley',fs=14),vfield(A('gradient'),g,n=13,c=B).pt(-1.5,0,None,c=R).pt(1.5,0,None,c=R)],w=10,h=3.8)
cm=LC.from_list('d',['#7fb0dc','#ffffff','#f3b57a']); w=P((-1.75,1.75),(-1.75,1.75),None,eq=True,xt=[(-pi/6,'$-\\frac{\\pi}{6}$'),(pi/6,'$\\frac{\\pi}{6}$')],yt=[(pi/2,'$\\frac{\\pi}{2}$'),(-pi/2,'$-\\frac{\\pi}{2}$')]); X_,Y_=meshgrid(linspace(-1.75,1.75,240),linspace(-1.75,1.75,240))
w.op(lambda ax:ax.imshow(sin(3*X_)*cos(2*Y_),extent=(-1.75,1.75,-1.75,1.75),origin='lower',cmap=cm,vmin=-1.15,vmax=1.15,aspect='equal',zorder=.3))
for i in(-1,0,1):
    for j in(-1,0,1):
        x,y=pi/6+i*pi/3*1.0,j*pi/2
        for X in(x,):
            if abs(X)<1.7: v=round(float(sin(3*X)*cos(2*y))); w.txt(X+(.0),y+(.2 if j==0 else -.24*j),('−13' if v>0 else '+13'),c=('#9a4d05' if v>0 else '#1f5fa8'),fs=15,bg=True).pt(X,y,None,c=(O if v>0 else B),ms=7)
fig(0,'waves','Orange: high, blue: low. The numbers show the Laplacian.',[w],w=6.4,h=6)
fig(0,'harmonic','Curving up in one direction, down in the other.',[S3((-2,2),(-2,2),(-4,4),'$x^2-y^2$',ticks=False,view=(-58,28)).surf(lambda x,y:x*x-y*y,n=34),S3((0,3),(-pi,2*pi),(-1.1,1.1),'$e^{-x}\\,\\cos y$',ticks=False,view=(-28,30)).surf(lambda x,y:exp(-x)*cos(y),n=44)],w=10,h=4.6)
def cr(t,c0,N,av,c):
    p=P((-1.75,1.75),(-2.1,1.75),t,axes=False,eq=True)
    for (x,y),v in zip(((1.1,0),(-1.1,0),(0,1.1),(0,-1.1)),N): p.seg((0,0),(x,y),L,1.6).ell(x,y,.36,.36,fc='#e6eef7',ec=B,lw=1.6).txt(x,y,str(v),fs=17)
    return p.ell(0,0,.38,.38,fc='#fbe3c8',ec=O,lw=2).txt(0,0,str(c0),fs=18).txt(0,-1.95,'average '+av,c=c,fs=15)
fig(0,'cross','The center is orange, its four neighbors are blue.',[cr('$x^2-y^2$',3,(8,0,0,4),'3: equal',K),cr('$x^2+y^2$',5,(10,2,8,4),'6: higher',G),cr('$10-x^2-y^2$',5,(0,8,2,6),'4: lower',R)],w=11,h=4.2)
s=P((-.9,3.9),(-.75,3.75),None,axes=False,eq=True).rect(0,0,3,3,'#f6f8fa','#c5ced8',1.5,1)
for x,y,t,c in((1,1,'37.5','#f6c79a'),(1,2,'37.5','#f6c79a'),(2,1,'12.5','#dfe9f3'),(2,2,'12.5','#dfe9f3')):
    for a,b in((-1,0),(1,0),(0,-1),(0,1)): e=.65 if 0<x+a<3 and 0<y+b<3 else 1; s.seg((x+.35*a,y+.35*b),(x+e*a,y+e*b),'#9aa7b3',1.8)
for x,y,t,c in((1,1,'37.5','#f6c79a'),(1,2,'37.5','#f6c79a'),(2,1,'12.5','#dfe9f3'),(2,2,'12.5','#dfe9f3')): s.ell(x,y,.34,.34,fc=c,ec=K,lw=1.6).txt(x,y,t,fs=15)
s.seg((0,0),(0,3),R,6).seg((0,0),(3,0),B,5).seg((3,0),(3,3),B,5).seg((0,3),(3,3),B,5).txt(-.48,1.5,'100',c=R,fs=19).txt(3.4,1.5,'0',c=B,fs=19).txt(1.5,3.4,'0',c=B,fs=19).txt(1.5,-.42,'0',c=B,fs=19)
fig(0,'plate','Each inner point is the average of its four neighbors.',[s],w=5.6,h=5)
def gr_(m,t):
    p=P((0,3),(-.5,3.1),t,axes=False,eq=True)
    for i in range(3):
        for j in range(3):
            v=5 if (i,j)!=(1,1) else m; on=(i==1)or(j==1); p.rect(i,j,1,1,fc=O if (i,j)==(1,1) and m>5 else ('#eaf1f8' if on else '#f5f5f5'),ec='white',lw=2).txt(i+.5,j+.5,str(v),c=K if on else '#a5adb5',fs=18)
    return p.txt(1.5,-.3,'$20-4\\cdot%d=%d$'%(m,20-4*m),fs=17)
fig(0,'pixels','Sum of the four neighbors minus 4 times the center.',[gr_(5,None),gr_(9,None)],w=7,h=3.8)
