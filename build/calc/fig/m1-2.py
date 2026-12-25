from numpy import *
def two(t,b,lab,c):
    b=array(b); return P((-3.4,3.6),(-.8,3.4),t,eq=True,axes=False).arr((0,0),(3,0),B,2.8,t='$\\vec b$',at=1,dx=10,dy=2).arr((0,0),tuple(b),R,2.8,t='$\\vec a$',at=1,dx=0,dy=12).txt(.4,-.45,lab,c=c,fs=15)
a=P((-.5,5),(-.6,3.2),'vector',step=1,ystep=1,grid=True,eq=True).seg((0,0),(4,0),D,1.6,'--').seg((4,0),(4,2),D,1.6,'--').arr((0,0),(4,2),R,2.8,t='(4, 2)',at=1,dx=-4,dy=13)
b=P((-.5,5),(-.6,3.2),'dot product',eq=True,axes=False).arr((0,0),(4,0),B,2.8).arr((0,0),(2.6,2.4),R,2.8).ell(0,0,1.1,1.1,ec=G,a=0,b=42.7,lw=2.2).txt(1.5,.55,'$\\theta$',c=G,fs=16)
c=S3((-1,2),(-1,2),(-.5,2),'cross product',box=False,scale=(1,1,.85)).face3([(0,0,0),(1.8,0,0),(2.3,1.6,0),(.5,1.6,0)],'#cfe2f5',B,1,.8).arr3((0,0,0),(1.8,0,0),R).arr3((0,0,0),(.5,1.6,0),B).arr3((0,0,0),(0,0,1.8),G,3)
d=gmap(P((-3.2,3.2),(-2.3,2.3),'matrix',eq=True,axes=False),lambda x,y:(x*1.1-.5*y,.35*x+y),(-2,2),(-2,2),4,B).arr((0,0),(1.1,.35),R,3).arr((0,0),(-.5,1),G,3)
fig(0,'tools','The four tools of this lesson.',[a,b,c,d],w=13,h=3.2,cols=4,ws=.12)
fig(0,'where','Left: 4 to the right and 2 up. Right: the same vector twice. It may start anywhere.',[
 P((-3.6,5),(-.7,3.8),'the arrow (4, 2)',step=1,ystep=1,grid=True,eq=True).seg((0,0),(4,0),O,4.5).seg((4,0),(4,2),O,4.5).arr((0,0),(4,2),R,3).txt(2.7,.42,'4 right',c=O,fs=13,bg=True).txt(4.55,1,'2 up',c=O,fs=13,bg=True).txt(-.42,.32,'tail',fs=12.5,bg=True).txt(4.1,2.38,'tip',fs=12.5,bg=True),
 P((-3.6,5),(-.7,3.8),'twice the same vector',step=1,ystep=1,grid=True,eq=True).arr((0,0),(4,2),R,3).arr((-3,1),(1,3),R,3).pt(-3,1,'(−3, 1)',c=K,dx=2,dy=-13,ms=5).pt(1,3,'(1, 3)',c=K,dx=8,dy=8,ms=5)],w=11,h=3.4,ws=.12)
fig(0,'addscale','Adding, stretching and turning around.',[
 P((-1.6,3.8),(-.6,3.6),'add: tail on tip',step=1,ystep=1,grid=True,eq=True).arr((0,0),(3,1),R,2.8,t='(3, 1)',at=.6,dx=8,dy=-13).arr((3,1),(2,3),B,2.8,t='(−1, 2)',at=.5,dx=27,dy=3).arr((0,0),(2,3),G,3,t='(2, 3)',at=.6,dx=-22,dy=6),
 P((-.6,3.8),(-.6,2.9),'times 2',step=1,ystep=1,grid=True,eq=True).arr((0,0),(3,2),B,2.6,t='(3, 2)',at=1,dx=-4,dy=13).arr((0,0),(1.5,1),R,4.4,t='(1.5, 1)',at=1,dx=-22,dy=14),
 P((-3.6,3.6),(-2.7,2.7),'times −1',step=1,ystep=1,grid=True,eq=True).arr((0,0),(3,2),R,2.8,t='(3, 2)',at=1,dx=-10,dy=12).arr((0,0),(-3,-2),B,2.8,t='(−3, −2)',at=1,dx=16,dy=-12)],w=12.6,h=3.6,ws=.14)
fig(0,'dot','The sign of the dot product tells how well two directions agree.',[two('positive',(2.2,2),'$\\vec a\\cdot\\vec b>0$',G),two('zero',(0,2.8),'$\\vec a\\cdot\\vec b=0$',K),two('negative',(-2,2),'$\\vec a\\cdot\\vec b<0$',O)],w=12,h=2.9,ws=.08)
fig(0,'shadow','The shadow of $\\vec a=(3,4)$ on the horizontal direction has length 3.',[P((-.6,5),(-.7,4.8),None,step=1,grid=True,eq=True).seg((0,0),(3,0),G,6).arr((0,0),(3,4),R,2.8).arr((0,0),(1,0),B,2.8).dash((3,4),(3,0)).txt(1.15,2.35,'$\\vec a$',c=R,fs=18).txt(.6,-.36,'$\\hat u$',c=B,fs=16,bg=True).txt(2.4,.35,'shadow',c=G,fs=14)],w=5.6,h=4.6)
fig(0,'why','The third side is $\\vec b-\\vec a$: end minus start.',[P((-.6,3.2),(-.6,3.6),None,step=1,ystep=1,grid=True,eq=True).poly([(0,0),(2,1),(1,3)],fc='#eef4fa',ec=None).arr((0,0),(2,1),R,3).arr((0,0),(1,3),B,3).arr((2,1),(1,3),G,3).txt(1.25,.36,'$\\vec a$',c=R,fs=18).txt(.27,1.75,'$\\vec b$',c=B,fs=18).txt(2.02,2.2,'$\\vec b-\\vec a$',c=G,fs=17).ell(0,0,.62,.62,ec=O,a=26.6,b=71.6,lw=2.2).txt(.62,.68,'$\\theta$',c=O,fs=16)],w=5.4,h=4.9)
A=array((1.8,.1,.1)); Bb=array((.5,1.7,.3)); C=cross(A,Bb)*.62; q=lambda *v:tuple(sum(v,axis=0))
fig(0,'cross','$\\vec a\\times\\vec b$ stands perpendicular on both arrows.',[S3((-.6,2.4),(-.4,2.2),(-.2,2.3),None,box=False,view=(-62,20)).face3([(0,0,0),tuple(A),q(A,Bb),tuple(Bb)],'#cfe2f5',B,1.2,.8).arr3((0,0,0),tuple(A),R,2.8,t='$\\vec a$').arr3((0,0,0),tuple(Bb),B,2.8,t='$\\vec b$').arr3((0,0,0),tuple(C),G,3,t='$\\vec a\\times\\vec b$').t3(1.25,1.0,.1,'area',c=B,fs=15,dx=8,dy=2,bg=False).t3(1.25,1.0,-.35,'The area is the length of the green arrow.',fs=12.5,dx=-10,dy=-22,bg=False)],w=6.4,h=4.4)
def mat(p,x,y,rows,cw=.95,rh=.95,mark=(),fs=19,colr=None):  # a matrix in brackets, centre (x,y); mark: cells (i,j,colour) with a tinted box
    n,m=len(rows),len(rows[0]); w,h=m*cw,n*rh; x0,y1=x-w/2,y+h/2
    for i,j,co in mark: p.rect(x0+j*cw+.05,y1-(i+1)*rh+.06,cw-.1,rh-.12,fc=co,ec=None,al=.22)
    for sx,dx in((x0-.08,.18),(x0+w+.08,-.18)): p.seg((sx,y1),(sx,y1-h),K,1.8).seg((sx,y1),(sx+dx,y1),K,1.8).seg((sx,y1-h),(sx+dx,y1-h),K,1.8)
    for i,r in enumerate(rows):
        for j,v in enumerate(r): p.txt(x0+(j+.5)*cw,y1-(i+.5)*rh,str(v).replace('-','−'),fs=fs,c=(colr or {}).get((i,j),K))
    return p
p=P((0,11.4),(-.9,3),None,axes=False)
mat(p,1.6,1.5,[(2,1),(-1,3)],mark=[(0,0,R),(0,1,R)]); mat(p,4.4,1.5,[(4,0),(5,-2)],mark=[(0,0,B),(1,0,B)]); p.txt(6.15,1.5,'=',fs=22); mat(p,8.6,1.5,[(13,-2),(11,-6)],cw=1.25,mark=[(0,0,G)])
p.txt(1.6,2.75,'row 1',c=R,fs=15).txt(3.95,2.75,'column 1',c=B,fs=15).txt(8,2.75,'row 1, column 1',c=G,fs=15).txt(5.7,-.4,'$2\\cdot4+1\\cdot5=13$',c=G,fs=18)
fig(0,'product','Row dot column gives one entry.',[p],w=9.4,h=3.2)
def g(t,m,lim=(-4,4,-3.4,3.4),n=(-2,2),st=4):
    f=lambda x,y:(m[0]*x+m[1]*y,m[2]*x+m[3]*y); p=gmap(P(lim[:2],lim[2:],t,eq=True,xt=[],yt=[]),f,n,n,st,'#7ea6cf',cell=(0,0,1)); return p.arr((0,0),f(1,0),R,2.8).arr((0,0),f(0,1),G,2.8)
fig(0,'moves','Three movements. Red shows where (1, 0) lands, green where (0, 1) lands. Orange was the unit square.',[g('stretch',(2,0,0,.5)),g('quarter turn',(0,-1,1,0)),g('shear',(1,1,0,1))],w=12,h=3.6,ws=.1)
fig(0,'two','First $B$, then $A$. Follow the red and the green arrow.',[g('start',(1,0,0,1),(-3.2,3.2,-3.2,3.2),(-1,1),2),g('after $B$, the stretch',(2,0,0,1),(-3.2,3.2,-3.2,3.2),(-1,1),2),g('then $A$, the quarter turn',(0,-1,2,0),(-3.2,3.2,-3.2,3.2),(-1,1),2)],w=11.6,h=3.9,ws=.1)
fig(0,'det','The orange piece was the unit square. The determinant is its new area, with a sign.',[g('det = 3',(2,-1,1,1)),g('det = 0',(1,2,.5,1)),g('det = −1',(0,1,1,0))],w=12,h=3.6,ws=.1)
gy='#e4e4e4'; bl='#d6e6f5'
fig(0,'adbc','The box minus the corner pieces leaves the parallelogram.',[P((-.5,6),(-.5,4.7),None,step=1,ystep=1,grid=False,eq=True).rect(0,0,5,4,fc='none',ec=K,lw=1.6).poly([(0,0),(4,0),(4,1)],fc=gy,ec=D,lw=1).poly([(1,3),(1,4),(5,4)],fc=gy,ec=D,lw=1).rect(4,0,1,1,fc='#fbe3cd',ec=D,lw=1).rect(0,3,1,1,fc='#fbe3cd',ec=D,lw=1).poly([(0,0),(0,3),(1,3)],fc=bl,ec=D,lw=1).poly([(4,1),(5,1),(5,4)],fc=bl,ec=D,lw=1).poly([(0,0),(4,1),(5,4),(1,3)],fc='#dff0e0',ec=G,lw=1.8).arr((0,0),(4,1),R,3).arr((0,0),(1,3),B,3).txt(2.5,2,'11',c=G,fs=22).txt(2.9,.3,'2',fs=14).txt(2.1,3.72,'2',fs=14).txt(4.5,.5,'1',fs=14).txt(.5,3.5,'1',fs=14).txt(.3,2.1,'1.5',fs=12.5).txt(4.7,1.9,'1.5',fs=12.5).txt(3.35,1.28,'(4, 1)',c=R,fs=13.5).txt(1.62,2.72,'(1, 3)',c=B,fs=13.5)],w=6.6,h=5)
M=[(2,1,3),(0,4,1),(1,2,1)]
def anc(j,s):
    p=P((-.3,3.9),(-.9,3.5),None,axes=False); rest=[(i,k) for i in(1,2) for k in range(3) if k!=j]
    col={(i,k):('#bdbdbd' if (i,k) not in rest and (i,k)!=(0,j) else K) for i in range(3) for k in range(3)}; col[(0,j)]=R
    mat(p,1.8,1.7,M,cw=1.05,rh=1.0,mark=[(0,j,R)]+[(i,k,B) for i,k in rest],colr=col,fs=20); return p.txt(1.8,-.4,s,fs=17)
fig(0,'anchor','One number of the top row at a time. What is not covered (blue) is the small matrix that belongs to it.',[anc(0,'$+\\,2\\cdot(4-2)=4$'),anc(1,'$-\\,1\\cdot(0-1)=1$'),anc(2,'$+\\,3\\cdot(0-4)=-12$')],w=11.4,h=3.5,ws=.05)
