from numpy import *
from matplotlib.colors import LinearSegmentedColormap as LC
F=lambda x,y:(x-y*y/4,y+x*x/2); a,b=1,2; u,v=F(a,b); I2=lambda x,y:(x,y)
d=.02
fig(0,'zoom','The image of a very small square is nearly a square again, turned and larger.',[
 gmap(P((-1.0,3.0),(-.8,3.3),'the plane',eq=True,axes=False),I2,(-1,2.5),(-1,3),n=14,c='#9aa4ad',c2='#9aa4ad',cell=(a,b,.25)).pt(a,b,'$(1,\\,2)$',c=R,dx=-46,dy=-12),
 gmap(P((-2.9,2.75),(-.8,6.3),'after the function',eq=True,axes=False),F,(-.5,2.5),(-.5,3),n=14,c=B,c2=G,cell=(a,b,.25)).pt(u,v,None,c=R).txt(u+.1,v-.62,'$(0,\\;2.5)$',c=R,fs=14,bg=True),
 gmap(P((u-2.6*d,u+2.6*d),(v-2.1*d,v+3*d),'strong zoom',eq=True,axes=False),F,(a-4*d,a+4*d),(b-4*d,b+4*d),n=8,c=B,c2=G,cell=(a,b,d),lw=2).pt(u,v,None,c=R)],w=12.6,h=4.7,ws=.06)
M=lambda x,y:(2*x-y,x+y); L_=lambda t:P((-2.7,5.3),(-.9,5.6),t,eq=True,step=1,ystep=1)
fig(0,'matrix','The two arrows tell where everything goes. Area 1 becomes area 3.',[
 gmap(L_('before'),I2,(-3,6),(-2,7),n=9,c='#b9c1c9',c2='#b9c1c9').poly([(0,0),(1,0),(1,1),(0,1)]).arr((0,0),(1,0),R,3).arr((0,0),(0,1),G,3).pt(3,2,'$(3,\\,2)$',c=O,dx=9,dy=6,ms=8),
 gmap(L_('after'),M,(-5,7),(-6,8),n=14,c='#b9c1c9',c2='#b9c1c9').poly([(0,0),(2,1),(1,2),(-1,1)]).arr((0,0),(2,1),R,3).arr((0,0),(-1,1),G,3).txt(2.55,.72,'$(2,\\,1)$',c=R,fs=14,bg=True).txt(-1.55,1.35,'$(-1,\\,1)$',c=G,fs=14,bg=True).pt(4,5,'$(4,\\,5)$',c=O,dx=9,dy=-3,ms=8)],w=11,h=4.7,ws=.1)
s=.4; k_=[(a+t*s,b) for t in linspace(0,1,30)]+[(a+s,b+t*s) for t in linspace(0,1,30)]+[(a+s-t*s,b+s) for t in linspace(0,1,30)]+[(a,b+s-t*s) for t in linspace(0,1,30)]
l=gmap(P((.45,1.75),(1.62,2.72),'inputs: at $(1,\\,2)$',eq=True,axes=False),I2,(.2,2.2),(1.2,3.2),n=5,c='#c4ccd4',c2='#c4ccd4').poly(k_).arr((a,b),(a+s,b),R,3.4).arr((a,b),(a,b+s),G,3.4).pt(a,b,None).txt(1.22,1.9,'step to the right',c=R,fs=14,bg=True).txt(.76,2.22,'step up',c=G,fs=14,bg=True)
r=gmap(P((-.75,.75),(2.28,3.5),'outputs: at $(0,\\;2.5)$',eq=True,axes=False),F,(.2,2.2),(1.2,3.2),n=5,c='#c4ccd4',c2='#c4ccd4').poly([F(*q) for q in k_]).arr((0,2.5),(s,2.5+s),R,3.4).arr((0,2.5),(-s,2.5+s),G,3.4).pt(0,2.5,None).txt(.5,2.68,'$(1,\\,1)\\cdot$ step',c=R,fs=14,bg=True).txt(-.5,2.62,'$(-1,\\,1)\\cdot$ step',c=G,fs=14,bg=True)
fig(0,'step','The small cell becomes a slightly bent, turned cell. The arrows are the two columns times the step.',[l,r],w=11,h=4.7,ws=.06)
q=P((-.95,.95),(1.75,3.4),None,eq=True,axes=False); J=lambda x,y:(x-1-(y-2),2.5+(x-1)+(y-2))
q=gmap(q,F,(0,2),(1,3),n=10,c=B,c2=B); q=gmap(q,J,(0,2),(1,3),n=10,c='#f0a860',c2='#f0a860')
q.arr((0,2.5),(.3,2.4),R,3).pt(0,2.5,None,ms=8).pt(.29,2.405,None,c=B,ms=7).txt(.0,2.66,'$(0,\\;2.5)$',fs=14,bg=True).txt(.47,2.33,'$(0.3,\\;2.4)$',c=R,fs=14,bg=True)
fig(0,'predict','Blue: the bent grid. Orange: the grid of the matrix. Red: the step.',[q],w=6.8,h=5.8)
p=P((0,10),(0,6),None,axes=False)
for i in range(3):
    for j in range(2):
        on=(i,j)==(1,0); p.rect(3+j*3,3.4-i*1.6,2.9,1.5,fc='#fdf0e2' if on else '#eef3f8',ec=O if on else 'white',lw=2).txt(4.45+j*3,4.15-i*1.6,'$\\partial f_%d/\\partial %s$'%(i+1,'xy'[j]),c=O if on else K,fs=17)
    p.txt(2.1,4.15-i*1.6,'$f_%d$'%(i+1),fs=18)
p.txt(4.45,5.4,'$x$',fs=18).txt(7.45,5.4,'$y$',fs=18)
fig(0,'shape','Row: which output? Column: which letter?',[p],w=6.6,h=4.2)
FF=[(.3,.15),(.3,.85),(.75,.85),(.75,.7),(.46,.7),(.46,.56),(.68,.56),(.68,.42),(.46,.42),(.46,.15)]
def Q_(t,M_,x0=-.25):
    m=array(M_,float).T; T=lambda w:tuple(m@array(w,float)); q=P((x0,x0+2.25),(-.2,1.6),t,eq=True,axes=False).poly([(0,0),(1,0),(1,1),(0,1)],fc='#eeeeee',ec='#aaaaaa')
    q.poly([(0,0),T((1,0)),T((1,1)),T((0,1))],fc=B,ec=B,al=.3)
    if abs(linalg.det(m))>.01: q.poly([T(w) for w in FF],fc=B,ec=B,al=.9)
    return q.arr((0,0),T((1,0)),R,2.6).arr((0,0),T((0,1)),G,2.6)
fig(0,'sizes','Gray: the unit square. Blue: its image with the letter F. Red and green: the two columns.',[Q_('det = 2',((1.5,.1),(.27,1.3513))),Q_('det = 1',((1,0),(.8,1))),Q_('det = 0.5',((.8,.1),(.4,.675))),Q_('det = 0',((1.2,.6),(.7,.35))),Q_('det = $-1$',((-.9,.2),(.1,1.0889)),-1.05)],cols=5,w=14,h=3.6,ws=.03)
g=P((-3,3),(-3,3),None,eq=True,step=1,ystep=1); X_,Y_=meshgrid(linspace(-3,3,300),linspace(-3,3,300)); Z_=1+X_*Y_/2
W_=where(Z_>1,minimum((Z_-1)/2.2,1)*.5+.5,where(Z_>0,.32+.18*Z_,.12)); cm=LC.from_list('j',[(0,'#5d86b8'),(.12,'#5d86b8'),(.3,'#5d86b8'),(.32,'#b7d3ec'),(.5,'#ffffff'),(1,'#f0a55c')])
g.op(lambda ax:ax.imshow(W_,extent=(-3,3,-3,3),origin='lower',cmap=cm,vmin=0,vmax=1,aspect='equal',zorder=.3))
g.f(lambda x:-2/x,K,-3,-.667,2,ls='--').f(lambda x:-2/x,K,.667,3,2,ls='--')
for x_,y_,t_,dx,dy in((0,0,'1',9,8),(1,2,'2',9,6),(1,-1,'½',9,6),(-2,1,'0',11,-14),(-2,2,'$-1$',9,4)): g.pt(x_,y_,t_,c=R,dx=dx,dy=dy,fs=17)
fig(0,'map','Orange: larger. Light blue: smaller. Dark blue: flipped. Dashed: 0.',[g],w=6.6,h=6)
cs=[(.4,D),(1.5,O),(2.7,R)]; l=P((0,3.4),(0,1.7),'inputs: $r$ and $\\theta$',step=1,ystep=.5,xl='r',yl='\\theta',eq=True)
r=P((0,3.4),(0,3.4),'outputs: $x$ and $y$',step=1,ystep=1,eq=True)
for R_ in arange(.5,3.6,.5): r.par(lambda t,R_=R_:R_*cos(t),lambda t,R_=R_:R_*sin(t),0,pi/2,'#d4dae1',1)
for r0,c in cs:
    w,t0,t1=.3,.6,.9; l.rect(r0,t0,w,t1-t0,c,c,1.4,.6); e=[(q*cos(t),q*sin(t)) for q,t in [(r0,t) for t in linspace(t0,t1,20)]+[(r0+w,t) for t in linspace(t1,t0,20)]]; r.poly(e,fc=c,ec=c,al=.65)
for t in(.6,.9): r.seg((0,0),(3.35*cos(t),3.35*sin(t)),'#aab3bd',1.1,'--')
fig(0,'polar','Three equal cells on the left. On the right they grow with the distance $r$.',[l,r],w=10.6,h=4.6,ws=.16)
z=P((0,20),(0,6.4),None,axes=False)
for i,(n,c) in enumerate((('input',D),('layer 1',B),('layer 2',B),('loss',R))):
    x_=.3+i*5.2; z.rect(x_,4,3.4,1.5,'#eef3f8' if c!=R else '#fbe9e7',c,2).txt(x_+1.7,4.75,n,c=c if c!=D else K,fs=16)
    if i<3: z.arr((x_+3.5,4.75),(x_+5.1,4.75),K,2.4)
for i,(x_,wd,ht,t) in enumerate(((13.6,3.4,.75,'$J_3$: one row'),(8.3,2.6,2.2,'$J_2$'),(3.3,2.6,2.2,'$J_1$'))):
    z.rect(x_,1.5-ht/2,wd,ht,'#fdf0e2' if i==0 else '#eaf4ea',O if i==0 else G,2).txt(x_+wd/2,1.5,t,c=O if i==0 else G,fs=15)
z.arr((13.4,1.5),(11.1,1.5),O,3).arr((8.1,1.5),(6.1,1.5),O,3).txt(12.25,2.1,'times',c=O,fs=13).txt(7.1,2.1,'times',c=O,fs=13)
fig(0,'chain','Forward from left to right. The Jacobians are multiplied from right to left, one row at a time.',[z],w=10.6,h=3.5)
