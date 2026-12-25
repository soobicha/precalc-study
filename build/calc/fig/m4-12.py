from numpy import *
ro=lambda t,s:(t+s,t-s,t*s); KK=(-1,-.5,0,.5,1); VW=(146,34); M=dict(box=False,view=VW,scale=(1,1,.8))
def roof(ti=None,al=.8,lines=True,**k):
    s=S3((-2.1,2.1),(-2.1,2.1),(-1.1,1.25),ti,**{**M,**k}).psurf(ro,(-1,1),(-1,1),c='#e9d9bd',n=20,al=al,mesh=0)
    s.face3([(2,0,-1),(0,2,-1),(-2,0,-1),(0,-2,-1)],fc='#e3e8ec',ec='#a9b4bd',lw=1.2,al=1,lift=-9)
    for x in(-2,2): s.seg3((x,0,-1),(x,0,1),D,1.8,'--',lift=.01)
    s.x=(-1.4,1.4); s.y=(-1.35,1.25)
    if lines:
        for a in KK: s.cur(lambda t:ro(t,a),-1,1,B,3 if abs(a)==1 else 2,lift=.12).cur(lambda w:ro(a,w),-1,1,R,3 if abs(a)==1 else 2,lift=.12)
    return s
def sheet(ti,**k):
    p=P((-1.35,1.5),(-1.35,1.5),ti,eq=True,xt=[],yt=[],xl='t',yl='s')
    for a in KK: p.seg((-1,a),(1,a),B,2.4 if abs(a)==1 else 1.8).seg((a,-1),(a,1),R,2.4 if abs(a)==1 else 1.8)
    return p
p=sheet('the sheet $T$'); s=roof('the roof'); s.pt(2,0,1,'$(2,0,1)$',dx=4,dy=13,fs=13).pt(-2,0,1,'$(-2,0,1)$',dx=4,dy=13,fs=13).pt(0,2,-1,'$(0,2,-1)$',dx=-8,dy=-13,fs=13).pt(0,-2,-1,None,lift=-.5)
fig(0,'roof','A curved roof made of straight beams.',[p,s],w=10.4,h=4.5)
p=sheet('the ant on the sheet'); p.arr((.5,.5),(1.12,.5),B,4.4).arr((.5,.5),(.5,1.12),R,4.4).pt(.5,.5,None,ms=9).txt(.16,.28,'$(\\frac{1}{2},\\,\\frac{1}{2})$',fs=17,bg=True)
s=roof('its picture on the roof',al=.7); q=array(ro(.5,.5)); a=q+array((1,1,.5))*.8; b=q+array((1,-1,.5))*.8
s.arr3(tuple(q),tuple(a),B,4.6,lift=6).arr3(tuple(q),tuple(b),R,4.6,lift=6).pt(*q,None,ms=9,lift=8).t3(a[0]+.14,a[1]+.2,a[2]-.02,'$\\vec v_t$',c=B,fs=19).t3(b[0]+.02,b[1]-.3,b[2]+.2,'$\\vec v_s$',c=R,fs=19)
fig(0,'speed','The two arrows run along the beams. Each one is a velocity.',[p,s],w=10.4,h=4.5)
def pc(h,ti):
    s=S3((0,2),(-1,1),(0,1),ti,box=False,view=(-14,20),scale=(1.3,1.3,.65),pad=.1); s.x=(-1.5,1.5); s.y=(-1.1,.95); g=lambda t,w:(t+w,t-w,h*t*w)
    s.face3([(0,0,0),(1,1,0),(2,0,0),(1,-1,0)],fc='#f3c48f',ec=O,lw=2.2,al=.75).psurf(g,(0,1),(0,1),c='#7fb0dd',n=12,al=.6,mesh=3,lift=.6).pt(2,0,0,None,c=O,ms=6,lift=6).pt(2,0,h,None,c=B,ms=6,lift=6)
    return s.arr3((0,0,0),(1,1,0),B,3.4,lift=5).arr3((0,0,0),(1,-1,0),R,3.4,lift=5).pt(0,0,0,None,lift=6)
fig(0,'piece','Blue: the real piece. Orange: the parallelogram. The smaller the field, the closer they are.',[pc(1,'field 1 wide'),pc(.5,'field 0.5 wide'),pc(.1,'field 0.1 wide')],w=11.4,h=3.5)
CL={0:'#cfe1f2',1:'#f6d9a8',2:'#e79a4d'}; NM={0:'2.06',1:'2.29',2:'2.50'}; md=(-.75,-.25,.25,.75)
p=P((-1.35,1.5),(-1.35,1.5),'factor in the middle of each field',eq=True,xt=[],yt=[],xl='t',yl='s'); s=roof('the same 16 pieces',al=.01,lines=False)
for i in md:
    for j in md:
        k=int(abs(i)>.5)+int(abs(j)>.5); p.rect(i-.25,j-.25,.5,.5,CL[k],K,1.2).txt(i,j-.06,NM[k],fs=15)
        s.psurf(ro,(i-.25,i+.25),(j-.25,j+.25),c=CL[k],n=5,al=1,mesh=0)
for a in KK: s.cur(lambda t:ro(t,a),-1,1,K,1.5,lift=.12).cur(lambda w:ro(a,w),-1,1,K,1.5,lift=.12)
fig(0,'fields','16 fields: the sum of all factors, times $\\frac{1}{4}$, is 9.14.',[p,s],w=10.4,h=4.5)
bg=lambda t,s:((5+2*cos(s))*cos(t),(5+2*cos(s))*sin(t),2*sin(s))
s=S3((-7.2,7.2),(-7.2,7.2),(-2.2,2.4),None,box=False,view=(-40,46),scale=(1,1,.32)).psurf(bg,(0,2*pi),(0,2*pi),c='#dfe8ef',n=(64,20),al=1,mesh=0)
T_=linspace(0,2*pi,17); vis=lambda t,w:True
for t0 in T_[:-1]: s.cur(lambda w:bg(t0,w),-.75,pi+.55,'#7d93a6',1.3,lift=.06)
for w0 in arange(-pi/4,pi+.3,pi/4): s.cur(lambda t:bg(t,w0),0,2*pi,'#7d93a6',1.3,lift=.06)
e=pi/8; t0,w0=T_[13]-0*e,pi/4
F_=lambda a,b,c,d:[bg(t,c) for t in linspace(a,b,9)]+[bg(b,w) for w in linspace(c,d,7)]+[bg(t,d) for t in linspace(b,a,9)]+[bg(a,w) for w in linspace(d,c,7)]
s.face3(F_(t0,t0+e,w0,w0+pi/4),fc=O,ec=K,lw=1.8,lift=2); q=array(bg(t0,w0)); u_=array(bg(t0+.001,w0))-q; v_=array(bg(t0,w0+.001))-q; u_=u_/linalg.norm(u_)*2.7; v_=v_/linalg.norm(v_)*2.3
s.arr3(tuple(q),tuple(q+u_),B,4.4,lift=8).arr3(tuple(q),tuple(q+v_),R,4.4,lift=8).t3(*(q+u_*1.2+array((0,0,-.4))),'$\\vec v_t$',c=B,fs=18).t3(*(q+v_*1.24),'$\\vec v_s$',c=R,fs=18)
s.face3(F_(T_[7],T_[7]+e,3*pi/4,pi),fc='#7fb77e',ec=K,lw=1.6,lift=2)
fig(0,'rect','Both arrows form a right angle. Pieces at the outer rim are larger than pieces at the hole.',[s],w=7.4,h=5)
s=S3((-21,21),(-21,21),(0,25),None,box=False,view=(-40,13),scale=(1,1,.62)); LP=lambda t,w:((20-10*w)*cos(t),(20-10*w)*sin(t),24*w)
s.psurf(LP,(0,2*pi),(0,1),c='#f3d9a4',n=(48,10),al=.8,mesh=0)
for w,c,l in((0,K,2.6),(.5,B,3.4),(1,K,2.6)): s.cur(lambda t:LP(t,w),0,2*pi,c,l,lift=.4)
az=radians(-40); d=(cos(az),sin(az)); 
for w,c,n in((0,D,20),(.5,B,15),(1,D,10)): s.seg3((0,0,24*w),(n*d[0],n*d[1],24*w),c,2.4,lift=6).pt(0,0,24*w,None,ms=4.5,lift=7).t3(n*d[0]*.5,n*d[1]*.5,24*w+2.3,str(n),c=c if c==B else K,fs=16)
k=radians(50); k2=(cos(k),sin(k)); s.seg3((20*k2[0],20*k2[1],0),(10*k2[0],10*k2[1],24),R,3.8,lift=6).t3(17.6*k2[0]+2.2*k2[0],17.6*k2[1]+2.2*k2[1],14,'26',c=R,fs=18)
fig(0,'lamp','Middle circle times side line: $2\\pi\\cdot15\\cdot26$.',[s],w=6.6,h=4.8)
from matplotlib import colormaps as CM_
s=S3((-1.1,1.1),(-1.1,1.1),(-1.1,1.1),'$f=27-40z^2$',box=False,view=(-40,14),scale=(1,1,1)); U=lambda t,w:(cos(t)*sin(w),sin(t)*sin(w),cos(w)); m=24
for i in range(m):
    a,b=pi*i/m,pi*(i+1)/m; c=CM_['RdYlBu_r']((27-40*cos((a+b)/2)**2+18)/50); s.psurf(U,(0,2*pi),(a,b),c='#%02x%02x%02x'%tuple(int(255*q) for q in c[:3]),n=(44,2),al=1,mesh=0)
for w in radians(array((30,60,90,120,150))): s.cur(lambda t:U(t,w),0,2*pi,'#555555',1,lift=.03)
p=P((-98,98),(-19,33),'temperature at each latitude',xt=[-90,-60,-30,0,30,60,90],yt=[-10,0,10,20,30],xl='\\,',yl='\\,').f(lambda b:27-40*sin(radians(b))**2,O,-90,90,3.6).seg((-90,41/3),(90,41/3),G,3).seg((-90,7),(90,7),R,2.4,'--').txt(98,16.2,'fair average 13.7',c=G,fs=13.5,ha='right').txt(98,9.3,'table: 7',c=R,fs=13.5,ha='right')
fig(0,'earth','The table counts the short cold rings too much.',[s,p],w=10.6,h=4.3,wr=[1,1.35])
def ball(ti):
    return S3((-1.1,1.1),(-1.1,1.1),(-1.1,1.1),ti,box=False,view=(-40,20),scale=(1,1,1)).psurf(U,(0,2*pi),(0,pi),c='#dfe8ef',n=(44,24),al=.8,mesh=0).seg3((0,0,1),(0,0,1.32),D,1.6,lift=5).seg3((0,0,-1.32),(0,0,-1),D,1.6,lift=-9)
a=ball('$s$ frozen, $t$ runs'); b=ball('$t$ frozen, $s$ runs')
for w in radians(array((25,50,75,105,130,155))): a.cur(lambda t:U(t,w),0,2*pi,B,2,lift=.03)
a.cur(lambda t:U(t,radians(75)),0,2*pi,B,5,lift=.05)
for t in arange(0,2*pi,pi/6): b.cur(lambda w:U(t,w),0,pi,R,2,lift=.03)
b.cur(lambda w:U(-pi/3,w),0,pi,R,5,lift=.05).pt(0,0,1,None,lift=6)
fig(0,'freeze','Level circles, and half circles from pole to pole.',[a,b],w=9.6,h=4.5)
p=P((-4.1,4.6),(-3.5,3.9),None,eq=True,xt=[],yt=[]).par(lambda t:3*cos(t),lambda t:3*sin(t),0,2*pi,D,2.6).seg((-1,2),(3,0),B,3.4).seg((-1,2),(-3,0),O,3.4).pt(-1,2,'$Q$',dx=-4,dy=9,ms=9).pt(3,0,None,ms=9).pt(-3,0,None,ms=9).txt(3.18,-.55,'$(3,0,0)$',fs=14,ha='left').txt(-3.18,-.55,'$(-3,0,0)$',fs=14,ha='right').txt(1.35,1.3,'20',c=B,fs=16,bg=True).txt(-1.45,.55,'8',c='#a85708',fs=16,bg=True).txt(.2,-1.6,'average $\\frac{20+8}{2}=14$',fs=16,bg=True); p.x=(-5.2,5.4)
fig(0,'pairs','Squared distances 20 and 8. The average is always $R^2+d^2=9+5$.',[p],w=6.8,h=5)
def Z(m,t):
    s=S3((0,1.6),(0,1.6),(0,2.3),t,box=False,view=(-62,20),scale=(.8,.8,1)); z=lambda x:.35+m*(x-.3)
    s.face3([(0,0,0),(1.6,0,0),(1.6,1.6,0),(0,1.6,0)],fc='#f3f5f6',ec='#b9c3cc',lw=1); Q=[(.3,.3),(1.3,.3),(1.3,1.3),(.3,1.3)]
    s.face3([(x,y,0) for x,y in Q],fc='#c3ccd3',ec=D,lw=1.4,lift=.5).face3([(x,y,z(x)) for x,y in Q],fc=O,ec='#a85708',lw=1.8,al=.85,lift=4)
    for x,y in Q: s.seg3((x,y,0),(x,y,z(x)),D,1.1,'--',lift=2)
    return s
fig(1,'shadow','The same shadow. The area is the shadow divided by $\\cos\\alpha$.',[Z(0,'0°: area 1'),Z(tan(pi/6),'30°: area 1.15'),Z(tan(pi/3),'60°: area 2')],w=11,h=4.3)
