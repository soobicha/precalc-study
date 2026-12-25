c=lambda x:-sqrt(max(0,4-(x-2)**2))
fig(1,'geo','Half circle and triangle: $-2\\pi+6$.',[P((0,8.8),(-2.6,3.7),step=1,ystep=1,eq=True).area(c,0,4,R).poly([(4,0),(6,3),(8,0)],'#cfe2f5',None).f(c,K,0,4,lw=3,n=2000).seg((4,0),(6,3),K,3).seg((6,3),(8,0),K,3).txt(2,-1.1,'$-2\\pi$',c=R,fs=18).txt(6,1.1,'6',c=B,fs=18)],w=7,h=4.6)
def s(x):
    return 3.9*sin(pi*x/2) if x<2 else -3.2*sin(pi*(x-2)/4) if x<6 else 2.1*sin(pi*(x-6)/3)
fig(3,'three','Three regions with their areas.',[P((0,9.8),(-3.9,4.6),step=1,yt=[]).area(s,0,2,B).area(s,2,6,R).area(s,6,9,B).f(s,K,0,9,lw=3).txt(1,1.6,'5',c=B,fs=19).txt(4,-1.5,'8',c=R,fs=19).txt(7.5,.9,'4',c=B,fs=19)],w=7,h=3.6)
o=lambda x:.35*x**3-1.2*x; e=lambda x:3-.45*x*x
o=lambda x:.18*x**3
fig(6,'sym','Odd: the halves cancel. Even: twice one half.',[P((-2.8,2.9),(-3.2,3.4),'odd: 0',xt=[(-2,'$-a$'),(2,'$a$')],yt=[]).area(lambda x:1.6*sin(1.2*x),-2,0,R).area(lambda x:1.6*sin(1.2*x),0,2,B).f(lambda x:1.6*sin(1.2*x),K,-2.5,2.5,lw=3).txt(-1.2,-.7,'$-$',c=R,fs=22).txt(1.2,.7,'+',c=B,fs=22),P((-2.8,2.9),(-.6,3.6),'even: twice the right half',xt=[(-2,'$-a$'),(2,'$a$')],yt=[]).area(e,-2,0,G).area(e,0,2,B).f(e,K,-2.5,2.5,lw=3).txt(-.9,1.1,'+',c=G,fs=22).txt(.9,1.1,'+',c=B,fs=22)],w=9,h=3.5)
fig(2,'robot','To the right: $+10$. To the left: $-15$.',[P((0,7.2),(-3.8,3.2),'robot A',step=1,ystep=1,xl='t',yl='v').area(lambda x:2,1,6,B).f(lambda x:2,B,0,6.6,lw=3).txt(3.5,1,'$+10$',c=B,fs=18),P((0,7.2),(-3.8,3.2),'robot B',step=1,ystep=1,xl='t',yl='v').area(lambda x:-3,1,6,R).f(lambda x:-3,R,0,6.6,lw=3).txt(3.5,-1.5,'$-15$',c=R,fs=18)],w=9.2,h=3.4)
q1=lambda x:.9+.35*np.sin(1.3*x); q2=lambda x:.45+.15*x
fig(5,'stack','Left: heights doubled, area doubled. Right: the strip on top has the area of $g$.',[P((0,4.6),(0,3.2),'$f$ and $2f$',step=1,ystep=1).area(q1,.5,4,B).f(q1,B,0,4.4,lw=2.8).f(lambda x:2*q1(x),O,0,4.4,lw=2.8).arr((1.2,q1(1.2)),(1.2,2*q1(1.2)),O).txt(1.55,1.75,r'$\cdot2$',c=O,fs=15).txt(4.2,.35,'$f$',c=B,fs=16).txt(3.0,1.65,'$2f$',c=O,fs=16),P((0,4.6),(0,3.2),'$f$ and $f+g$',step=1,ystep=1).area(q1,.5,4,B).area(lambda x:q1(x)+q2(x),.5,4,G,g=q1).f(q1,B,0,4.4,lw=2.8).f(lambda x:q1(x)+q2(x),G,0,4.4,lw=2.8).txt(2.2,.45,'area of $f$',c=B,fs=14).txt(2.9,1.17,'area of $g$',c=G,fs=14)],w=9.4,h=3.4)
ch=lambda x:-1.5*(x+3) if x<-1 else -np.sqrt(max(0,9-(x+1)**2)) if x<2 else np.sqrt(max(0,9-(x-5)**2)) if x<5 else 3
fig(7,'chal','The two quarter circles cancel. The triangle and the first square of the level part cancel.',[P((-3.4,7.8),(-3.6,3.8),step=1,ystep=1,xl='t',eq=True).area(ch,-3,2,R).area(ch,2,7,B).f(ch,K,-3,7,lw=3).txt(-1.55,-1.0,'$-3$',c=R,fs=15).txt(.95,-1.3,r'$-\frac{9\pi}{4}$',c=R,fs=17).txt(4,1.2,r'$+\frac{9\pi}{4}$',c=B,fs=17).txt(5.5,1.5,'$+3$',c=B,fs=15).dash((6,0),(6,3),O)],w=8,h=5)
p=P((-.6,10.6),(-1.7,1.9),axes=False).seg((0,0),(10,0),K,2.4)
for x in (0,4,7,10): p.seg((x,-.2),(x,.2),K,2.2).txt(x,-.55,str(x),fs=16,bg=False)
p.arr((.1,.75),(3.9,.75),G,2,both=True).arr((4.1,.75),(6.9,.75),R,2,both=True).arr((7.1,.75),(9.9,.75),G,2,both=True).arr((.1,-1.0),(9.9,-1.0),B,2,both=True)
p.txt(2,1.2,'9',c=G,fs=18,bg=False).txt(5.5,1.2,'7',c=R,fs=18,bg=False).txt(8.5,1.2,'$-2$',c=G,fs=18,bg=False).txt(5,-1.42,'14',c=B,fs=18,bg=False)
fig(4,'pieces','Known: green and blue. Then red must be $14-9-(-2)=7$.',[p],w=7,h=2.7)
