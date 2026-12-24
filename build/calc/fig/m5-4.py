from numpy import *
X=lambda t:1.9*cos(t)+.2*cos(2*t); Y=lambda t:1.35*sin(t); p=P((-2.6,4),(-1.8,2.6),None,eq=True,axes=False).poly([(X(t),Y(t)) for t in linspace(0,2*pi,90)],fc='#eef4fa',ec=K,lw=3)
t=.62; a=array((X(t),Y(t))); d=array((-1.9*sin(t)-.4*sin(2*t),1.35*cos(t))); d=d/linalg.norm(d)*1.35; n=array((d[1],-d[0]))
p.arr(tuple(a),tuple(a+d),B,3.6).arr(tuple(a),tuple(a+n),R,3.6).pt(*a,None,ms=7).poly([tuple(a+.16*d/1.35*1.2),tuple(a+.16*(d+n)/1.35*1.2),tuple(a+.16*n/1.35*1.2)],fc=None,ec=D,lw=1.4,closed=False) if 0 else p.arr(tuple(a),tuple(a+d),B,3.6).arr(tuple(a),tuple(a+n),R,3.6).pt(*a,None,ms=7)
b=a+d; c=a+n; p.txt(b[0]+.35,b[1]+.28,'$(dx,\\,dy)$',c=B,fs=17).txt(c[0]+.6,c[1]+.2,'$(dy,\\,-dx)$',c=R,fs=17).txt(-.4,0,'inside',fs=15,c='#6b7680').txt(2.9,-.7,'outside',fs=15,c='#6b7680')
fig(1,'normal','Blue: the step. Red: turned to the right, outward.',[p],w=6.6,h=4.6)
