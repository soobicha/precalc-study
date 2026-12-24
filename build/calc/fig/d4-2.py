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
fig(2,'speed','Both on the same side of the axis: faster. On different sides: slower.',[p],w=6.8,h=4)
