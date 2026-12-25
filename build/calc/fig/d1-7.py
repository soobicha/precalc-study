f=lambda t:.5*(t-1)*(t-4); g=lambda x:x**3/6-1.25*x*x+2*x
a=P((0,6.6),(-1.8,5.4),'$f$',step=1,ystep=2).area(f,0,1,B).area(f,1,4,R).area(f,4,6,B).f(f,B,0,6,lw=3).txt(5.7,.7,'+',c=B,fs=20).txt(3.45,-.3,'$-$',c=R,fs=20).pt(2.5,f(2.5),None,c=V,ms=8).pt(1,0,None,c=O,ms=8).pt(4,0,None,c=O,ms=8)
b=P((0,6.6),(-2,3.6),'$g$',step=1,ystep=1).f(g,G,0,6,lw=3).pt(1,g(1),'maximum',c=O,dx=9,dy=11,ha='left').pt(4,g(4),'minimum',c=O,dx=9,dy=-13,ha='left').pt(2.5,g(2.5),'inflection point',c=V,dx=10,dy=24,ha='left').pt(6,3,'3',c=G,dx=8,dy=0)
for q in(a,b):
    lo,hi=(-1.7,5) if q is a else (-1.9,3.3)
    for x_,c_ in((1,O),(2.5,V),(4,O)): q.dash((x_,lo),(x_,hi),c_)
fig(1,'pair','Zeros of $f$ are high and low points of $g$. The low point of $f$ is an inflection point of $g$.',[a,b],cols=1,w=7,h=6.6)
f2=lambda t:4-t; g2=lambda x:4*x-x*x/2
fig(3,'reason','$f$ is positive until 4 and falls all the time.',[P((0,6.7),(-2.6,4.8),'$f(t)=4-t$',step=1,ystep=2,xl='t').area(f2,0,4,B).area(f2,4,6,R).f(f2,B,0,6,lw=3),P((0,6.7),(0,9.6),'$g(x)$',step=1,ystep=2).f(g2,G,0,6,lw=3).pt(4,8,'8',c=O,dx=0,dy=9,ha='center')],w=9,h=3.4)
fig(7,'cand','Add from the left: 0, 0.92, $-1.33$, 3.',[P((0,6.6),(-1.8,5.4),step=1,ystep=1).area(f,0,1,B).area(f,1,4,R).area(f,4,6,B).f(f,B,0,6,lw=3).txt(.42,2.4,'$+0.92$',c=B,fs=15,ha='left').arr((.75,2.1),(.35,.55),B,1.5).txt(2.5,-1.5,'$-2.25$',c=R,fs=15).txt(4.35,2.6,'$+4.33$',c=B,fs=15).arr((4.6,2.3),(5.35,1),B,1.5)],w=7,h=3.8)
def arc(fn,t1,t2,c): return P((-1.3,1.3),(-1.4,1.9),axes=False).f(fn,c,-1,1,lw=4).txt(0,1.62,t1,fs=13.5).txt(0,-1.15,t2,fs=13,c=D)
fig(2,'four','The four shapes of $g$, and what $f$ does.',[arc(lambda x:(x+1)**2/2-1+.3,'$g$ rises, bends upward','$f$ positive and rising',B),arc(lambda x:(x-1)**2/2-.7,'$g$ falls, bends upward','$f$ negative and rising',R),arc(lambda x:1.1-(x-1)**2/2,'$g$ rises, bends downward','$f$ positive and falling',B),arc(lambda x:1.1-(x+1)**2/2,'$g$ falls, bends downward','$f$ negative and falling',R)],w=12.5,h=2.6)
b1=lambda x:.35*(x-3)**2+.5; b2=lambda x:.35*(x-3)**3/3+.5*x+.35*9
fig(4,'bend','$f$ bends upward everywhere. $g$ does not.',[P((0,6.6),(0,4.6),'$f$: a bowl',step=1,ystep=1,xl='t').f(b1,B,0,6.2,lw=2.8).pt(3,.5,'lowest at 3',R,0,-12,ha='center') ,P((0,6.6),(0,10),'$g$: bend changes at 3',step=1,ystep=2).f(b2,G,0,3,lw=3).f(b2,O,3,6.2,lw=3).pt(3,b2(3),None,R).txt(1.2,5.4,'bends\ndownward',c=G,fs=12.5).txt(4.2,7.6,'bends\nupward',c=O,fs=12.5)],w=9.4,h=3.5)
c1=lambda x:.4*(x-3)**2; C1=lambda x:.4*((x-3)**3+27)/3; c2=lambda x:.8*(x-3); C2=lambda x:.4*(x-3)**2-3.6
fig(5,'touch','Touching the axis: no extremum. Crossing it: an extremum.',[P((0,6.6),(-3.2,8),'$f$ only touches the axis',step=1,ystep=2).f(c1,B,0,6.1,lw=2.6).f(C1,G,0,6.1,lw=2.6).pt(3,0,None,R).txt(.75,3.7,'$f$',c=B,fs=16).txt(5.5,6.6,'$g$',c=G,fs=16),P((0,6.6),(-4.4,4),'$f$ crosses the axis',step=1,ystep=2).f(c2,B,0,6.1,lw=2.6).f(C2,G,0,6.1,lw=2.6).pt(3,0,None,R).pt(3,-3.6,'minimum',R,8,-6).txt(5.4,2.7,'$f$',c=B,fs=16).txt(5.7,-1.7,'$g$',c=G,fs=16)],w=9.4,h=3.8)
z_=lambda x:5 if x<4 else 5-5*(x-4)/3 if x<7 else 0 if x<12 else -1.5*(x-12)
fig(6,'flat','From 7 to 12 nothing is added and nothing is taken away.',[P((0,14.6),(-3.4,6),step=2,ystep=2,xl='t').area(z_,0,7,B).f(z_,K,0,14,lw=2.8).txt(2.8,2.5,'27.5',c=B,fs=17).txt(9.5,.7,'$f=0$: $g$ is constant',c=G,fs=13)],w=7.4,h=3.6)
_x=np.array([0,2,4,6]); _y=np.array([-2,2,2,-2]); _F=lambda v: np.interp(v,_x,_y)
_G=lambda v: np.where(v<=2,v*v-2*v,np.where(v<=4,2*(v-2),4+2*(v-4)-(v-4)**2))
q=P((0,6.4),(-2.6,2.9),title='$f$',step=1,ystep=1).area(_F,1,5,G).area(_F,0,1,R).area(_F,5,6,R).f(_F,B,0,6,2.8)
r=P((0,6.4),(-1.6,5.7),title='$g(x)=\\int_0^x f(t)\\,dt$',step=1,ystep=1).f(_G,O,0,6,2.8).pt(1,-1,None,K).pt(5,5,None,K).seg((4.3,5),(5.7,5),K,1.6).seg((.5,-1),(1.5,-1),K,1.6)
fig(9,'draw','Zeros of $f$ are the turning points of $g$. A level piece of $f$ is a straight piece of $g$.',[q,r],w=9.6,h=3.6)
_f=lambda t:(t-1)*(t-4)
_g=lambda x:x**3/3-2.5*x*x+4*x
q1=P((0,6.6),(-3.2,10.8),'f: the height',xl='t',step=1,ystep=3).area(_f,0,1,G,.3).area(_f,1,4,R,.3).area(_f,4,6,G,.3).f(_f,B,0,6.05,2.6).pt(2.5,-2.25,None,O).txt(5.55,1.6,'8.67',c=G,fs=14,bg=False).txt(4.3,-1.9,'$-4.5$',c=R,fs=14,bg=False).txt(1.05,1.7,'1.83',c=G,fs=14,bg=False)
q2=P((0,6.6),(-3.5,7),'g: the total',step=1,ystep=2).f(_g,G,0,6,2.8).pt(1,_g(1),'max',R,-4,9).pt(2.5,_g(2.5),'inflection',O,-62,-14).pt(4,_g(4),'min',R,-8,-18).pt(6,6,'6',K,-14,2)
fig(8,'report','Zeros of $f$ on the left are tops and bottoms of $g$ on the right.',[q1,q2],w=8.2,h=3.8)
