from numpy import *
from matplotlib.patches import FancyBboxPatch
def cr(s,k,dx=0,dy=0,ky=None):
    a,b=s.x; m=(a+b)/2+dx; s.x=(m-(b-a)/2*k,m+(b-a)/2*k); a,b=s.y; m=(a+b)/2+dy; s.y=(m-(b-a)/2*(ky or k),m+(b-a)/2*(ky or k)); return s
def bx(p,x,y,w,h,t,fc,ec,fs=17,c=K,lw=2):
    p.op(lambda ax:ax.add_patch(FancyBboxPatch((x-w/2,y-h/2),w,h,boxstyle='round,pad=0,rounding_size=.14',fc=fc,ec=ec,lw=lw,zorder=3))); return p.txt(x,y,t,c=c,fs=fs)
f2=lambda x,y:2.3-.3*x*x-.25*y*y+.15*x; f1=lambda x,y:.55+.18*x*x+.12*y*y; T=linspace(0,2*pi,61); s=S3((-1.7,1.7),(-1.7,1.7),(-.2,3.1),None,box=False,view=(-45,18),scale=(1,1,1))
s.psurf(lambda r,t:(r*cos(t),r*sin(t),f1(r*cos(t),r*sin(t))),(0,1),(0,2*pi),c='#a9cfae',n=(10,48),al=.95,lift=-.4).psurf(lambda r,t:(r*cos(t),r*sin(t),f2(r*cos(t),r*sin(t))),(0,1),(0,2*pi),c='#f0c088',n=(10,48),al=.95,lift=.2)
for u,v in zip(T[:-1],T[1:]): s.face3([(cos(u),sin(u),f1(cos(u),sin(u))),(cos(v),sin(v),f1(cos(v),sin(v))),(cos(v),sin(v),f2(cos(v),sin(v))),(cos(u),sin(u),f2(cos(u),sin(u)))],fc='#9cc3e6',ec='#9cc3e6',al=.6)
s.arr3((0,0,2.3),(0,0,3.05),R,4.2,lift=9,ms=22).arr3((.2,-.2,.4),(.2,-.2,-.3),R,4.2,lift=9,ms=22); t=.2; s.arr3((cos(t),sin(t),1.3),(1.65*cos(t),1.65*sin(t),1.3),R,4.2,lift=9,ms=22).t3(-.6,-.35,2.3,'$S_2$',fs=22,bg=False).t3(.3,-1.05,1.35,'$S_3$',fs=22,bg=False).t3(-.45,-1.2,.12,'$S_1$',fs=22,bg=False)
fig(1,'sides','Lid $S_2$, bottom $S_1$, side $S_3$, each with its outward normal.',[cr(s,.86)],w=5.8,h=4.9)

p=P((0,12),(0,8.6),None,axes=False)
for i,(a,b,c,d) in enumerate(((r'$\iint_S P\;\hat{\imath}\cdot\hat n\,dS$',r'$\iiint_V \partial P/\partial x\;dV$','#efefef',D),(r'$\iint_S Q\;\hat{\jmath}\cdot\hat n\,dS$',r'$\iiint_V \partial Q/\partial y\;dV$','#efefef',D),(r'$\iint_S R\;\hat k\cdot\hat n\,dS$',r'$\iiint_V \partial R/\partial z\;dV$','#fbe6d0',O))):
    y=6.7-2.55*i; bx(p,2.9,y,5,1.6,a,c,d,19); bx(p,9.1,y,5,1.6,b,c,d,19); p.txt(6,y,'$=$',fs=26)
    if i<2: p.txt(2.9,y-1.27,'$+$',fs=22).txt(9.1,y-1.27,'$+$',fs=22)
p.txt(2.9,8.05,'out through the skin',fs=17).txt(9.1,8.05,'inside the body',fs=17)
fig(2,'pairs','Three pairs. The videos prove the orange one.',[p],w=8,h=5.7)

# the wedge
def wedge(s,al=.8,ec=K):
    F=(((0,0,0),(0,3,0),(0,3,4),(0,0,4)),((0,0,0),(2,0,2),(0,0,4)),((0,3,0),(2,3,2),(0,3,4)),((0,0,4),(2,0,2),(2,3,2),(0,3,4)),((0,0,0),(2,0,2),(2,3,2),(0,3,0)))
    for q,c in zip(F,('#e4e4e4','#cfe2f3','#cfe2f3','#f0c088','#a9cfae')): s.face3(q,fc=c,ec=ec,lw=1.8,al=al,lift=.05)
    return s
s=wedge(S3((0,2.6),(0,3.5),(0,4.6),None,box='axes',view=(-60,16),scale=(.8,1.05,1.3),step=(1,1,1)))
s.t3(1.05,1.6,3.55,'$z=4-x$',fs=18,bg=False).t3(1.05,1.75,1.0,'$z=x$',c='#1c5a20',fs=18,bg=False).t3(2.0,3.42,2.02,'$x=2$',fs=16,bg=False)
fig(3,'wedge','The wedge. Orange: lid. Green: bottom. Blue: a part of the side.',[cr(s,.96)],w=6.2,h=5)

# rain
p=P((-.4,10.4),(-.3,7.2),None,axes=False,eq=True)
p.poly([(2.6,0),(7.4,0),(7.4,2.9),(2.6,2.9)],fc='#f3ead9',ec=K,lw=2.4).poly([(2.0,2.7),(5,5.2),(8.0,2.7)],fc='#e0a07a',ec=K,lw=2.4).seg((0,0),(10,0),K,2.4)
p.poly([(7.25,1.0),(7.55,1.0),(7.55,2.2),(7.25,2.2)],fc='white',ec='white',lw=1).seg((7.4,1.0),(8.2,.8),K,2.4).seg((7.4,2.2),(8.2,2.0),K,2.4).seg((8.2,.8),(8.2,2.0),K,2.4)
for x in arange(.3,10,.62):
    y=2.7+(5.2-2.7)*(1-abs(x-5)/3) if 2<=x<=8 else 0
    p.arr((x,7.0),(x,y+.06),B,1.7,ms=13)
p.arr((3.5,3.95),(2.72,4.89),R,3.6,ms=20).arr((2.6,1.5),(1.45,1.5),R,3.6,ms=20).txt(1.15,1.95,r'$\hat n$',c=R,fs=19,bg=True).txt(2.35,5.25,r'$\hat n$',c=R,fs=19,bg=True).txt(5,1.45,'no rain inside',fs=16)
fig(4,'rain','The wall has a level normal. The rain passes it.',[p],w=6.8,h=4.9)

# one stick and its ends
p=P((-.45,2.9),(-.4,4.6),'one stick in the wedge',xt=[(.5,'0.5'),(2,'2')],yt=[(2,'2'),(4,'4')],xl='x',yl='z').poly([(0,0),(2,2),(0,4)],fc='#f0f4f8',ec=K,lw=2).seg((0,4),(2,2),O,3.4).seg((0,0),(2,2),G,3.4).seg((.5,.5),(.5,3.5),R,5).pt(.5,3.5,None,c=R,ms=10).pt(.5,.5,None,c=R,ms=10).txt(.66,3.78,'3.5',c=R,fs=17,ha='left').txt(.72,.36,'0.5',c=R,fs=17,ha='left')
q=P((-.35,4.4),(-1.2,14.2),'$R=z^2$ along the stick',xt=[(.5,'0.5'),(3.5,'3.5')],yt=[(5,'5'),(10,'10')],xl='z',yl='R').f(lambda z:z*z,D,0,3.7,2).f(lambda z:z*z,R,.5,3.5,4.4).pt(3.5,12.25,None,c=R,ms=10).pt(.5,.25,None,c=R,ms=10).dash((.5,.25),(3.5,.25)).arr((3.5,.4),(3.5,11.9),B,3.2,both=True).txt(3.36,6,'12',c=B,fs=21,ha='right').txt(2.35,12.4,'12.25',c=R,fs=17).txt(1.62,1.05,'0.25',c=R,fs=17)
fig(5,'ends','Top minus bottom: $12.25-0.25=12$.',[p,q],w=9.4,h=4.3)

# three directions
W=[]
for k,t in enumerate(('along $z$: 48','along $x$: 18','along $y$: 8')):
    s=S3((-1.0,2.6),(-.4,4.2),(-1.0,4.4),t,box=False,view=(-52,20),scale=(.8,1.05,1.2)); wedge(s,.34,'#555555')
    if k==0:
        s.face3([(0,0,-1),(2,0,-1),(2,3,-1),(0,3,-1)],fc=R,ec=R,al=.35,lift=-9)
        for x in(.3,.9,1.5):
            for y in(.4,1.1,1.8,2.5): s.seg3((x,y,x),(x,y,4-x),R,3.4,lift=6)
    if k==1:
        s.face3([(-1,0,0),(-1,3,0),(-1,3,4),(-1,0,4)],fc=B,ec=B,al=.35,lift=-9)
        for z in(.6,1.4,2.2,3.0,3.6):
            for y in(.4,1.1,1.8,2.5): s.seg3((0,y,z),(z if z<2 else 4-z,y,z),B,3.4,lift=6)
    if k==2:
        s.face3([(0,4.2,0),(2,4.2,2),(0,4.2,4)],fc=G,ec=G,al=.35,lift=-9)
        for x,z in((.25,.8),(.25,1.6),(.25,2.4),(.25,3.2),(.85,1.3),(.85,2.0),(.85,2.7),(1.45,1.8),(1.45,2.3)): s.seg3((x,0,z),(x,3,z),G,3.4,lift=6)
    W.append(cr(s,.86))
fig(6,'three','Sticks in three directions, each with the shadow of the wedge.',W,w=10.5,h=4.2)

# signs at four ends
p=P((-2.6,3.6),(-3.1,3.1),None,axes=False,eq=True).poly([(-2,2),(2,2),(0,0)],fc='#f4c89c',ec=O,lw=2.4,al=.75).poly([(-2,-2),(2,-2),(0,0)],fc='#f4c89c',ec=O,lw=2.4,al=.75).seg((1,-2.9),(1,2.9),D,1.8).seg((1,1),(1,2),K,6).seg((1,-2),(1,-1),K,6)
for z,d,t,v in((2,1,'$+$','2'),(1,-1,'$-$','1'),(-1,1,'$+$','$-1$'),(-2,-1,'$-$','$-2$')): p.arr((1,z),(1,z+.62*d),R,4.4,ms=22).txt(2.75,z,t+'$R($'+v+'$)$',c=R,fs=20,ha='center').pt(1,z,None,c=K,ms=8)
p.txt(1.62,.02,'air',fs=16)
fig(7,'signs','Four ends, four outward normals, four signs.',[p],w=5.6,h=5.2)

# the course
p=P((-.2,14.3),(0,8.6),None,axes=False)
for i,(a,b,c,e) in enumerate((('1','functions','#eef4fa',B),('2','derivatives','#dce9f6',B),('3','optimization','#d5ead5',G),('4','integrals','#fbe6d0',O),('5','theorems','#f9dcd8',R))):
    x=2.1+2.45*i; y=1.05+1.6*i; bx(p,x+.1,y,4.3,1.35,f'{a}  {b}',c,e,18)
fig(8,'course','The path of Calculus 3.',[p],w=7.4,h=4.6)
