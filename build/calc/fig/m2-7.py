from numpy import *
sf=lambda t,s:(t*t-s,t+s,s*s*t)
def surf(ti=None,ar=True,w0=.35,w1=1.5):
    s=S3((-1.5,2.2),(.6,3.3),(0,3.4),ti,view=(-62,24),scale=(1.1,1,.85)).psurf(sf,(w0,w1),(w0,w1),c='#9cc3e6',n=26,al=.8,mesh=2).cur(lambda t:sf(t,1),w0,w1,R,3.2,lift=.1).cur(lambda t:sf(1,t),w0,w1,G,3.2,lift=.1)
    if ar: s.arr3((0,2,1),(1.2,2.6,1.6),R,3.6,t='$\\partial\\vec v/\\partial t$',lift=9,dx=12,dy=-8).arr3((0,2,1),(-.6,2.6,2.2),G,3.6,t='$\\partial\\vec v/\\partial s$',lift=9,dx=-6,dy=12)
    return s.pt(0,2,1,None,lift=10)
fig(0,'patch','Two tangent arrows at the point (0, 2, 1), shortened to 60 percent.',[surf()],w=7,h=5.4)
fl=P((-.1,2.1),(-.1,2.1),'the flat sheet',eq=True,xt=[1],yt=[1],xl='t',yl='s')
for k in linspace(.35,1.5,9): fl.seg((k,.35),(k,1.5),'#9cc3e6',1.1).seg((.35,k),(1.5,k),'#9cc3e6',1.1)
fl.seg((.35,1),(1.5,1),R,3.2).seg((1,.35),(1,1.5),G,3.2).pt(1,1,None).txt(1.74,1,'$s=1$',c=R,fs=15).txt(1,1.7,'$t=1$',c=G,fs=15)
fig(0,'sheet','Straight grid lines on the sheet become curves on the surface.',[fl,surf('in space',False)],w=10.4,h=4.8,wr=[1,1.35])
a=1.0; r0=1.5; u0=-.9
pi_=S3((-2.6,2.6),(-2.6,2.6),(0,3.2),'pipe',box=False,view=(-60,20),scale=(1,1,.9)).psurf(lambda u,h:(2*cos(u),2*sin(u),h),(0,2*pi),(0,3),c='#9cc3e6',n=26,al=.55,mesh=3).arr3((2*cos(u0),2*sin(u0),1.4),(2*cos(u0)-1.6*sin(u0),2*sin(u0)+1.6*cos(u0),1.4),R,3.4,lift=9).arr3((2*cos(u0),2*sin(u0),1.4),(2*cos(u0),2*sin(u0),2.7),G,3.4,lift=9).pt(2*cos(u0),2*sin(u0),1.4,None,lift=10)
co_=S3((-2.6,2.6),(-2.6,2.6),(0,3.2),'cone',box=False,view=(-60,20),scale=(1,1,.9)).psurf(lambda u,r:(r*cos(u),r*sin(u),r),(0,2*pi),(.02,2.6),c='#9cc3e6',n=26,al=.55,mesh=3).arr3((r0*cos(u0),r0*sin(u0),r0),(r0*cos(u0)-r0*sin(u0),r0*sin(u0)+r0*cos(u0),r0),R,3.4,lift=9).arr3((r0*cos(u0),r0*sin(u0),r0),(r0*cos(u0)+cos(u0),r0*sin(u0)+sin(u0),r0+1),G,3.4,lift=9).pt(r0*cos(u0),r0*sin(u0),r0,None,lift=10)
gf=lambda x,y:2.4-.35*x*x-.2*y*y
gr_=S3((-2.4,2.4),(-2.4,2.4),(0,3.2),'graph',box=False,view=(-60,20),scale=(1,1,.9)).surf(gf,c='#9cc3e6',n=26,al=.6,mesh=2).arr3((1,-1,gf(1,-1)),(2.3,-1,gf(1,-1)-.7*1.3),R,3.4,lift=9).arr3((1,-1,gf(1,-1)),(1,.3,gf(1,-1)+.4*1.3),G,3.4,lift=9).pt(1,-1,gf(1,-1),None,lift=10)
fig(0,'known','Red: the first arrow. Green: the second arrow.',[pi_,co_,gr_],w=11.4,h=4.2)
gl=S3((-1,1),(-1,1),(-1,1),None,box=False,view=(-58,22),scale=(1,1,1)).psurf(lambda a,b:(cos(b)*cos(a),cos(b)*sin(a),sin(b)),(0,2*pi),(-pi/2,pi/2),c='#9cc3e6',n=36,al=.45,mesh=2)
for lat,l,c in((0,1,R),(45,.7071,O),(66,.4067,G)):
    b=lat*pi/180; a=-1.35; q=(cos(b)*cos(a),cos(b)*sin(a),sin(b)); gl.cur(lambda t,b=b:(cos(b)*cos(t),cos(b)*sin(t),sin(b)),-2.4,.75,c,2,lift=.05).arr3(q,(q[0]-.75*cos(b)*sin(a),q[1]+.75*cos(b)*cos(a),q[2]),c,4,lift=9).pt(*q,None,c=c,lift=10)
fig(0,'globe','The arrow to the east is longest at the equator. Toward the pole it gets shorter and shorter.',[gl],w=5.4,h=4.8)
G_=[('$x+y$',lambda x,y:x+y,(-4,4)),('$4-x^2-y^2$',lambda x,y:4-x*x-y*y,(-4,4)),('$x^2-y^2$',lambda x,y:x*x-y*y,(-4,4)),('$\\cos x$',lambda x,y:cos(2.4*x),(-3,3)),('$\\cos x+\\cos y$',lambda x,y:cos(2.4*x)+cos(2.4*y),(-3.5,3.5)),('$|x-y|$',lambda x,y:abs(x-y),(0,4.5))]
fig(0,'gallery','Six formulas and their surfaces.',[S3((-2,2),(-2,2),z,t,ticks=False,view=(-60,26)).surf(f,n=32) for t,f,z in G_],cols=3,w=12,h=7,hs=.12,ws=.05)
F=lambda x,y:(x*x/2,3-x*y)
a=P((0,6),(0,3),'in the field',eq=True,step=1,ystep=1).arr((2,1),(4,2),B,3).arr((2.5,1),(5.625,1.5),O,3).pt(2,1,'(2, 1)',c=B,dx=-6,dy=-14).pt(2.5,1,'(2.5, 1)',c=O,dx=22,dy=-14)
b=P((-.3,3.9),(-.3,1.9),'moved to one start',eq=True,step=1,ystep=1).arr((0,0),(2,1),B,3).arr((0,0),(3.125,.5),O,3).arr((2,1),(3.125,.5),R,3.4).txt(1.7,1.22,'$(2,\\,1)$',c=B,fs=15).txt(3.3,.25,'$(3.125,\\,0.5)$',c=O,fs=14).txt(2.95,1.02,'change',c=R,fs=15)
fig(0,'change','A step of 0.5 to the right changes the arrow by (1.125, −0.5).',[a,b],w=11,h=3.4)
def row(ps,ti,part,xl,yl,k):
    p=P(xl,yl,ti,eq=True,step=1,ystep=1)
    for (x,y) in ps:
        u,v=F(x,y); p.arr((x,y),(x+k*u,y+k*v),B,2.8)
        if part==0: p.seg((x,y),(x+k*u,y),R,5).txt(x+.05,y-.24,'$P=%.4g$'%u,c=R,fs=14,ha='left')
        else: p.seg((x,y),(x,y+k*v),G,5).txt(x-.13,y+k*v/2,'$Q=%.4g$'%v,c=G,fs=14,ha='right')
        p.pt(x,y,None)
    return p
fig(0,'four','Left: walking to the right, $P$ grows from 0.5 to 4.5. Right: walking up, $Q$ falls from 3 to $-1$.',[row([(1,1),(2,1),(3,1)],'walk to the right: look at $P$',0,(0,5.4),(-.5,2.6),.42),row([(2,0),(2,1),(2,2)],'walk up: look at $Q$',1,(0,3.6),(-.5,2.6),.27)],w=11,h=4.6,wr=[5.4,3.6])
FF=[('$(x,\\,y)$',lambda x,y:(x,y)),('$(-y,\\,x)$',lambda x,y:(-y,x)),('$(y,\\,0)$',lambda x,y:(y,0*x)),('$(x,\\,-y)$',lambda x,y:(x,-y))]
fig(0,'fields','Four simple fields. Each has its own pattern of signs.',[vfield(P((-2.3,2.3),(-2.3,2.3),t,eq=True,xt=[],yt=[]),f,n=7,c=B) for t,f in FF],cols=4,w=12,h=3.6,ws=.12)
