v=lambda t:t*t-4*t+3
a=P((-.2,4.6),(-1.5,3.6),xt=[1,3,4],ystep=1,xl='t',yl='v').area(v,0,1,B,.28).area(v,1,3,R,.25).area(v,3,4,B,.28).f(v,B,0,4.1,lw=3)
a.txt(.33,.62,'$+\\frac{4}{3}$',c=B,fs=17).txt(2,-.45,'$-\\frac{4}{3}$',c=R,fs=17).txt(3.72,.62,'$+\\frac{4}{3}$',c=B,fs=17).pt(1,0,None,c=K).pt(3,0,None,c=K)
b=P((1.4,3.9),(-.6,3.6),axes=False).arr((1.5,0),(3.85,0),K,1.4)
for q,t in((2,'2'),(2+4/3,'$\\frac{10}{3}$')): b.seg((q,-.08),(q,.08),K,1.6).txt(q,-.38,t,fs=15)
for y,x0,x1,c,t in((2.7,2,2+4/3,B,'0 to 1'),(1.8,2+4/3,2,R,'1 to 3'),(.9,2,2+4/3,B,'3 to 4')): b.arr((x0,y),(x1,y),c,3).txt((x0+x1)/2,y+.3,'$t$ from '+t,c=c,fs=13)
fig(1,'one','Displacement $\\frac{4}{3}-\\frac{4}{3}+\\frac{4}{3}=\\frac{4}{3}$, distance $\\frac{4}{3}+\\frac{4}{3}+\\frac{4}{3}=4$.',[a,b],w=10,h=3.7)
v=lambda t:t*t-4*t+3
p=P((-.1,4.5),(-4.6,4.6),step=1,ystep=2,xl='t',yl='v,\\ a').f(v,B,0,4.1,lw=3).f(lambda t:2*t-4,R,0,4.15,lw=3)
for i,(t,c) in enumerate((('slower',O),('faster',G),('slower',O),('faster',G))): p.op(lambda ax,i=i,c=c:ax.axvspan(i,i+1,color=c,alpha=.1,lw=0)).txt(i+.5,-4.15,t,c=c,fs=14)
p.txt(.32,2.95,'$v$',c=B,fs=18).txt(.3,-2.65,'$a$',c=R,fs=18)
fig(5,'speed','Both on the same side of the axis: faster. On different sides: slower.',[p],w=6.8,h=4)
V_=lambda t:6-2*t
a=P((-.2,7),(-7,7.6),title='velocity: 9 − 9 = 0',step=1,ystep=2,xl='t',yl='v').area(V_,0,3,B,.28).area(V_,3,6,R,.25).f(V_,B,0,6.3,lw=3).txt(.95,1.6,'$+9$',c=B,fs=17).txt(5.05,-1.6,'$-9$',c=R,fs=17)
b=P((-.2,7),(-7,7.6),title='speed: 9 + 9 = 18',step=1,ystep=2,xl='t',yl='|v|').area(lambda t:abs(V_(t)),0,3,B,.28).area(lambda t:abs(V_(t)),3,6,R,.25).f(lambda t:abs(V_(t)),B,0,6.3,lw=3).f(V_,D,3,6.3,lw=1.6,ls='--').txt(.95,1.6,'$+9$',c=B,fs=17).txt(5.05,1.6,'$+9$',c=R,fs=17)
fig(2,'fold','The absolute value folds the lower part up.',[a,b],w=9.4,h=3.9)
p_=P((-.3,7),(-.6,10.5),step=1,ystep=2,xl='t',yl='s').f(lambda t:6*t-t*t,B,0,6,lw=3.2).dash((3,0),(3,9)).pt(3,9,'turns: 9',c=R,dx=9,dy=5).dash((0,5),(5,5),O).pt(1,5,None,c=O).pt(5,5,None,c=O).txt(3,5.45,'position 5, twice',c=O,fs=14,bg=True).pt(0,0,None,c=B).pt(6,0,None,c=B)
fig(4,'place','$s(t)=6t-t^2$. At the top the particle turns.',[p_],w=6.4,h=3.9)
st=[(0,4,200,G),(4,6,0,D),(6,11,-240,R),(11,13,150,G)]
a=P((-.3,14.6),(-300,260),title='velocity',step=2,ystep=100,xl='t',yl='v')
for x0,x1,v0,c in st:
    if v0: a.rect(x0,min(0,v0),x1-x0,abs(v0),fc='#dfeedd' if v0>0 else '#f6dcd8',ec=c).txt((x0+x1)/2,v0/2,'%+d'%(v0*(x1-x0)),c=c,fs=14)
    else: a.seg((x0,0),(x1,0),K,4)
b=P((-.3,14.6),(-90,1380),title='position',step=2,ystep=200,xl='t',yl='s'); q=[(0,400),(4,1200),(6,1200),(11,0),(13,300)]
for u,v in zip(q,q[1:]): b.seg(u,v,B,3.2)
for u in q: b.pt(*u,None,c=B)
fig(6,'trip','The areas on the left are the climbs and falls on the right.',[a,b],w=10.4,h=3.8)
_v=lambda t:(t-2)*(t-4)
q1=P((0,5.6),(-2,9),'velocity',xl='t',yl='v',step=1,ystep=2).area(_v,0,2,G,.3).area(_v,2,4,R,.3).area(_v,4,5,G,.3).f(_v,B,0,5.3,2.6).txt(1.05,1.0,'$+\\frac{20}{3}$',c=G,fs=17,bg=False).txt(3,-1.55,'$-\\frac{4}{3}$',c=R,fs=16).txt(5.15,1.0,'$+\\frac{4}{3}$',c=G,fs=16)
_s=lambda t:t**3/3.-3*t*t+8*t+3
q2=P((0,5.6),(0,12),'position',xl='t',yl='s',step=1,ystep=3).f(_s,B,0,5.2,2.6).pt(0,3,None,B).pt(2,_s(2),'turn',R,0,12,'center').pt(4,_s(4),'turn',R,0,-14,'center')
fig(3,'turns','Two zeros of the velocity, two turns of the position.',[q1,q2],w=8.2,h=3.4)
