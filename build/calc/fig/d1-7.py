f=lambda t:.5*(t-1)*(t-4); g=lambda x:x**3/6-1.25*x*x+2*x
a=P((0,6.6),(-1.8,5.4),'$f$',step=1,ystep=2).area(f,0,1,B).area(f,1,4,R).area(f,4,6,B).f(f,B,0,6,lw=3).txt(5.7,.7,'+',c=B,fs=20).txt(3.45,-.3,'$-$',c=R,fs=20).pt(2.5,f(2.5),None,c=V,ms=8).pt(1,0,None,c=O,ms=8).pt(4,0,None,c=O,ms=8)
b=P((0,6.6),(-2,3.6),'$g$',step=1,ystep=1).f(g,G,0,6,lw=3).pt(1,g(1),'maximum',c=O,dx=9,dy=11,ha='left').pt(4,g(4),'minimum',c=O,dx=9,dy=-13,ha='left').pt(2.5,g(2.5),'inflection point',c=V,dx=10,dy=24,ha='left').pt(6,3,'3',c=G,dx=8,dy=0)
for q in(a,b):
    lo,hi=(-1.7,5) if q is a else (-1.9,3.3)
    for x_,c_ in((1,O),(2.5,V),(4,O)): q.dash((x_,lo),(x_,hi),c_)
fig(1,'pair','Zeros of $f$ are high and low points of $g$. The low point of $f$ is an inflection point of $g$.',[a,b],cols=1,w=7,h=6.6)
f2=lambda t:4-t; g2=lambda x:4*x-x*x/2
fig(2,'reason','$f$ is positive until 4 and falls all the time.',[P((0,6.7),(-2.6,4.8),'$f(t)=4-t$',step=1,ystep=2,xl='t').area(f2,0,4,B).area(f2,4,6,R).f(f2,B,0,6,lw=3),P((0,6.7),(0,9.6),'$g(x)$',step=1,ystep=2).f(g2,G,0,6,lw=3).pt(4,8,'8',c=O,dx=0,dy=9,ha='center')],w=9,h=3.4)
fig(3,'cand','Add from the left: 0, 0.92, $-1.33$, 3.',[P((0,6.6),(-1.8,5.4),step=1,ystep=1).area(f,0,1,B).area(f,1,4,R).area(f,4,6,B).f(f,B,0,6,lw=3).txt(.42,2.4,'$+0.92$',c=B,fs=15,ha='left').arr((.75,2.1),(.35,.55),B,1.5).txt(2.5,-1.5,'$-2.25$',c=R,fs=15).txt(4.35,2.6,'$+4.33$',c=B,fs=15).arr((4.6,2.3),(5.35,1),B,1.5)],w=7,h=3.8)
