from math import *
r=sqrt; l=lambda x:6-x
a=P((0,6.9),(0,3.6),'upright: two integrals',step=1,ystep=1).area(r,0,4,G).area(l,4,6,O).f(r,G,0,6.4,lw=3).f(l,B,2.5,6,lw=3).dash((4,0),(4,2),K).pt(4,2,None)
for x in(1,2,3): a.rect(x-.09,0,.18,r(x),'#fff',G,1.8)
for x in(4.6,5.3): a.rect(x-.09,0,.18,l(x),'#fff',O,1.8)
b=P((0,6.9),(0,3.6),'lying: one integral',step=1,ystep=1).area(r,0,4,B).area(l,4,6,B).f(r,G,0,6.4,lw=3).f(l,B,2.5,6,lw=3).pt(4,2,None)
for y in(.35,.8,1.25,1.7): b.rect(y*y,y-.07,6-y-y*y,.14,'#fff',V,1.8)
fig(1,'idea','Left: the top changes at 4. Right: from the root to the line at every height.',[a,b],w=9,h=3)
b=P((-.7,6.9),(0,2.9),None,step=1,ystep=1).area(r,0,4,B).area(l,4,6,B).f(r,G,0,6.4,lw=3).f(l,B,3.4,6,lw=3).rect(1,.92,4,.16,'#fbe3cd',O,2.4).arr((.9,2.25),(1.0,1.14),G,2.2).txt(.95,2.5,r'left: $y^2$',c=G,fs=15).arr((5.75,1.75),(5.05,1.12),B,2.2).txt(5.95,2.0,r'right: $6-y$',c=B,fs=15).txt(3,.55,r'thickness $dy$, height $y$',c=O,fs=15)
fig(2,'map','Length: right minus left, $(6-y)-y^2$.',[b],w=6.8,h=3.3)
X=lambda y:6*y-y*y
pts=[(0,1)]+[(X(1+3*i/40),1+3*i/40) for i in range(41)]+[(0,4)]
p=P((0,10.4),(0,6.6),None,step=2,ystep=1).poly(pts,'#cfe2f5',None,0,al=.8).par(X,lambda y:y,0,6,B,lw=3.2).dash((0,1),(5,1),K).dash((0,4),(8,4),K).rect(0,2.4,X(2.5),.2,'#fbe3cd',O,2.2).txt(8.3,5.2,r'$x=6y-y^2$',c=B,fs=16).txt(3.6,3.2,'24',c=B,fs=20)
fig(3,'yaxis','From the y-axis to the curve, at every height from 1 to 4.',[p],w=6.6,h=3.9)
L_=lambda y:y*y-3; R_=lambda y:2*y
pts=[(L_(-1+4*i/40),-1+4*i/40) for i in range(41)]+[(6,3)]
p=P((-4,7.4),(-2.3,3.8),None,step=2,ystep=1).poly(pts,'#cfe2f5',None,0,al=.8).par(L_,lambda y:y,-2,3.25,G,lw=3.2).par(R_,lambda y:y,-1.7,3.5,B,lw=3).pt(-2,-1,None).pt(6,3,None).rect(-2,.92,4,.16,'#fbe3cd',O,2.4).txt(-2.6,2.35,r'$x=y^2-3$',c=G,fs=15).txt(4.6,1.4,r'$x=2y$',c=B,fs=15)
fig(4,'two','The line is on the right. Area $\\frac{32}{3}$.',[p],w=6.6,h=3.9)
fig(0,'logarea','The rectangle has the area $e$. The left part is $e-1$, so 1 is left for the area under the curve.',[P((0,3.4),(-.25,1.5),None,step=1,ystep=1,xt=[(1,'1'),(E_:=2.71828,'e')]).poly([(0,0)]+[(exp(i/40),i/40) for i in range(41)]+[(0,1)],'#dcefdc',None,0).area(log,1,E_,B).f(log,B,.8,3.2,lw=3.2).seg((0,1),(E_,1),K,2).seg((E_,0),(E_,1),K,2).txt(.75,.5,r'$e-1$',c=G,fs=19).txt(2.2,.35,'1',c=B,fs=20).txt(3.05,1.3,r'$\ln x$',c=B,fs=16)],w=6.6,h=3.3)
_r1=lambda y:5-y-2*y*y; _l1=lambda y:y*y+2*y-1
_o=[(_l1(-2+3*i/40),-2+3*i/40) for i in range(41)]+[(_r1(1-3*i/40),1-3*i/40) for i in range(41)]
fig(0,'para','Right minus left at the height 0: $5-(-1)=6$.',[P((-3.4,7),(-2.9,2.2),None,step=1,ystep=1).poly(_o,'#cfe2f5',None,0,al=.8).par(_r1,lambda y:y,-2.35,1.6,B,lw=3).par(_l1,lambda y:y,-2.75,1.7,G,lw=3).pt(-1,-2,None).pt(2,1,None).rect(-1,-.08,6,.16,'#fbe3cd',O,2.4).txt(4.6,-1.7,r'$x=5-y-2y^2$',c=B,fs=15).txt(2.9,-2.6,r'$x=y^2+2y-1$',c=G,fs=15).txt(-2.0,-2.6,'$(-1,-2)$',fs=13).txt(1.35,1.35,'$(2,1)$',fs=13)],w=6.8,h=4)
_s=[(0,2,1),(2,4,.75),(4,5,.5),(5,9,.25)]
_u=P((0,10),(0,1.2),'upright pieces',step=1,yt=[(.25,'0.25'),(.5,'0.5'),(.75,'0.75'),(1,'1')],xl='years',yl='share alive')
_v=P((0,10),(0,1.2),'one bar for each patient',step=1,yt=[(.25,'0.25'),(.5,'0.5'),(.75,'0.75'),(1,'1')],xl='years',yl='share alive')
for (_a,_b,_h),_c,_w in zip(_s,('#cfe2f5','#dcefdc','#fbe3cd','#e6d8f0'),('2','1.5','0.5','1')): _u.rect(_a,0,_b-_a,_h,_c,K,1.8).txt((_a+_b)/2,_h/2,_w,fs=14,bg='none')
for _i,(_n,_c) in enumerate(((9,'#e6d8f0'),(5,'#fbe3cd'),(4,'#dcefdc'),(2,'#cfe2f5'))): _v.rect(0,_i*.25,_n,.25,_c,K,1.8).txt(_n/2,_i*.25+.125,str(_n)+' years',fs=13,bg='none')
fig(0,'stairs','Both ways the area is 5: the mean survival time.',[_u,_v],w=9.4,h=3.5)
_q=lambda y:6/(y*y+2)
fig(0,'frac','Between the heights −2 and 2 the hump is to the right of the line.',[P((0,3.9),(-3.4,3.5),None,step=1,ystep=1).poly([(_q(-2+4*i/60),-2+4*i/60) for i in range(61)],'#cfe2f5',None,0,al=.8).par(_q,lambda y:y,-3.2,3.2,B,lw=3).seg((1,-3.2),(1,3.2),G,3).pt(1,-2,None).pt(1,2,None).rect(1,-.09,2,.18,'#fbe3cd',O,2.2).txt(2.75,1.5,r'$x=\frac{6}{y^2+2}$',c=B,fs=17).txt(1.4,2.9,'$x=1$',c=G,fs=15)],w=5.6,h=4)
