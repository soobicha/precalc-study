from math import *
Z=lambda x:0
p=P3((-.4,6.4),(-1.1,3.3)).ax3(5,1.3,None).base(sqrt,Z,0,4)
p.cur(lambda x:(x,sqrt(x),0),0,4.3,G,2.6)
for i in range(1,9): x=i*.5; p.slx(x,0,sqrt(x),d=.16)
p.t3(4.75,2.55,.0,r'$y=\sqrt{x}$',c=G,fs=16)
fig(1,'idea','Each slice is a square. Its lower side lies in the base.',[p],w=7,h=4.6)
a=P((0,4.9),(0,3.0),'base, from above',step=1,ystep=1).area(sqrt,0,4,G).f(sqrt,G,0,4.4,lw=3).rect(2.42,0,.16,sqrt(2.5),'#cfe2f5',B,2.2).txt(2.95,.7,'$s$',c=B,fs=20).txt(1.2,1.75,r'$y=\sqrt{x}$',c=G,fs=16)
s=1.7
b=P((-.6,3),(-.75,2.6),'one slice, from the front',axes=False,eq=True).rect(.3,0,s,s,'#cfe2f5',B,2.6).txt(.3+s/2,s/2,'area $s^2$',c=B,fs=18).txt(.3+s/2,-.3,r'$s=\sqrt{x}$',c=B,fs=18).txt(2.3,s/2,'$s$',c=B,fs=20)
fig(2,'views','The strip in the base is the lower side of the square.',[a,b],w=8.6,h=3.4)
f=lambda x:4*x-x*x; g=lambda x:x
Q=[]
for sh,h,t in(('sq',lambda x:0,'squares'),('rect',lambda x:2,'height 2'),('rect',lambda x:x,'height $x$')):
    q=P3((-.2,5.1),(-.85,3.8),t).ax3(4,3.6,None).base(f,g,0,3).cur(lambda x:(x,f(x),0),0,3,G,2).cur(lambda x:(x,x,0),0,3,O,2)
    for i in range(1,12): x=i*.25; q.slx(x,g(x),f(x),sh,h(x),d=.12)
    Q.append(q)
fig(3,'three','The same base, volumes 8.1, 9 and 6.75.',Q,w=10.5,h=3.6)
r=lambda y:sqrt(max(0,4-y))
a=P((0,2.7),(0,4.8),'base, from above',step=1,ystep=1).area(lambda x:4-x*x,0,2,G).f(lambda x:4-x*x,G,0,2.1,lw=3).rect(0,1.42,r(1.5),.16,'#cfe2f5',B,2.2).txt(.85,1.95,r'$s=\sqrt{4-y}$',c=B,fs=16).txt(1.75,3.0,r'$y=4-x^2$',c=G,fs=15)
b=P3((-.4,4.0),(-.7,3.2),'the solid').ax3(2.7,5,None).face([(r(y),y,0) for y in [4*i/60 for i in range(61)]]+[(0,0,0)],'#dfe5ea',None)
for i in range(15,-1,-1): y=.12+i*.25; b.sly(y,0,r(y),d=.12)
b.cur(lambda y:(r(y),y,0),0,4,G,2.2)
fig(4,'cuty','Cuts across the y-axis: the strip lies, the thickness is $dy$.',[a,b],w=8.6,h=4.2)
_z=lambda x:0
_p=P3((-.6,9.8),(-1.6,7.6)).ax3(7.4,2.6,None).base(lambda x:x,_z,0,6)
for _i in range(1,13): _p.slx(_i*.5-.1,0,_i*.5-.1,d=.3)
_p.t3(6.9,.2,2.6,'side 6',c=B,fs=15,ha='left').t3(0,-.6,-.25,'tip',fs=15)
fig(0,'pyramid','The side of the slice at the place $x$ is $x$. Volume 72.',[_p],w=6.6,h=4.6)
_f=lambda x:3*(1-(x/4)**2); _g=lambda x:3*(1-x/4)**2
fig(0,'letters','For $dx$ the bounds are 0 and $q$. The letter $p$ is a height.',[P((0,5),(0,3.9),None,step=9,ystep=9,xt=[(4,'q')],yt=[(3,'p')]).area(_f,0,4,B,g=_g).rect(1.72,_g(1.8),.16,_f(1.8)-_g(1.8),'#fbe3cd',O,2.2).f(_f,B,0,4,lw=3).f(_g,G,0,4,lw=3).pt(0,3,None).pt(4,0,None).txt(3.1,2.0,'$f$',c=B,fs=18).txt(1.25,.75,'$g$',c=G,fs=18)],w=5.8,h=3.7)
_a=P3((-3.1,4.6),(-.6,7.2),'across the x-axis').ax3(2.7,4.9,None,x0=-2.6).base(lambda x:4,lambda x:x*x,-2,2)
for _i in range(16): _x=-1.875+_i*.25; _a.slx(_x,_x*_x,4,d=.13)
_b=P3((-3.1,5.4),(-.6,7.2),'across the y-axis').ax3(2.7,4.9,None,x0=-2.6).base(lambda x:4,lambda x:x*x,-2,2)
for _i in range(15,-1,-1): _y=.125+_i*.25; _b.sly(_y,-_y**.5,_y**.5,d=.13)
fig(0,'both','The same base, two solids: volume 34.1 and volume 32.',[_a,_b],w=9.4,h=4.6)
