n=P((0,16),(0,7.4),axes=False).txt(7,3.6,'$\\sum_{n=1}^{4}\\,(3n+1)$',fs=42).txt(1.8,6.3,'stop here\n(included)',c=R,fs=14).arr((3.2,6.1),(4.2,5.75),R,1.8).txt(1.8,1.1,'the counter $n$\nstarts at 1',c=B,fs=14).arr((3.4,1.2),(3.9,1.35),B,1.8).txt(13.6,6.4,'the formula,\nonce for each $n$',c=G,fs=14).arr((12.6,5.6),(10.6,4.7),G,1.8).txt(13.2,1.0,'$4+7+10+13$',fs=17).arr((9.5,2.4),(11.2,1.4),K,1.8)
fig(1,'idea','Three pieces of information: where to start, where to stop, what to add.',[n],w=8,h=3.4)
c=P((-.6,4.4),(-1.2,2.6),axes=False)
for i in range(4):
    c.rect(i-.12,0,.24,1.5,'#cfe2f5',B).txt(i,1.85,str(i+3),fs=18,c=B)
    if i<3: c.seg((i+.12,1.1),(i+.88,1.1),D,2).seg((i+.12,.5),(i+.88,.5),D,2).txt(i+.5,-.4,'gap '+str(i+1),c=O,fs=13)
fig(2,'count','From 3 to 6: three gaps, but four posts. Number of terms: $6-3+1$.',[c],w=6.2,h=2.7)
t=P((0,13),(0,6),axes=False)
for i,v in enumerate((5,9,13,17,21)):
    x=3.2+i*1.9; t.rect(x-.65,2.3,1.3,1.3,'#f3f3f3',K,1.6).txt(x,2.95,str(v),fs=18).txt(x,4.4,'$n=%d$'%(i+1),c=B,fs=14.5).txt(x,1.5,'$n=%d$'%i,c=G,fs=14.5)
t.txt(1.1,4.4,'$4n+1$',c=B,fs=17).txt(1.1,1.5,'$5+4n$',c=G,fs=17).txt(7,5.5,'$\\sum_{n=1}^{5}(4n+1)$',c=B,fs=17).txt(7,.4,'$\\sum_{n=0}^{4}(5+4n)$',c=G,fs=17)
fig(3,'two','One sum, two correct ways to write it.',[t],w=8,h=3.6)
q=P((0,14),(0,5),axes=False).txt(1.9,2.6,'$\\frac{a}{n^2+1}$',fs=30)
for i,(x,d) in enumerate(((6,'2'),(9,'5'),(12,'10'))): q.txt(x,3.3,'$n=%d$'%(i+1),c=R,fs=15).txt(x,1.7,'$\\frac{a}{%s}$'%d,fs=30)
q.txt(7.5,1.7,'$+$',fs=20).txt(10.5,1.7,'$+$',fs=20).arr((3.6,2.5),(5.1,2.5),K,2).txt(9,4.5,'$n$ is replaced, $a$ stays',c=R,fs=14)
fig(4,'param','Only the counter turns into numbers.',[q],w=7.6,h=2.7)
s=P((-.6,8.6),(-.7,7.9),axes=False,eq=True)
for c0 in range(6):
    for r0 in range(7):
        low=r0<=c0; s.rect(c0,r0,1,1,'#cfe2f5' if low else '#fbe3cd',B if low else O,1.6)
s.txt(3,-.45,'width $n=6$',fs=15).txt(7.5,3.5,'height\n$n+1=7$',fs=15).txt(4.5,1.5,'$1+2+\\dots+6$',c=B,fs=15,bg=True).txt(1.5,5.5,'the same again',c=O,fs=14,bg=True)
fig(0,'stairs','Two staircases make a rectangle with $6\\cdot7=42$ squares. One has 21.',[s],w=5.2,h=4.6)
fr=lambda x:x*x/2+1
r=P((0,4.9),(0,10.2),None,step=1,ystep=2).bars(fr,0,4,4,'right').f(fr,B,0,4.1,lw=3)
for i in range(1,5): r.txt(i-.5,.55,'$i=%d$'%i,c=R,fs=14).pt(i,fr(i),'$f(%d)$'%i,c=R,dx=-7,dy=6,ha='right')
fig(0,'riem','The counter $i$ numbers the rectangles. Area number $i$ is $f(i)\\cdot1$.',[r],w=6.2,h=3.8)
t=P((0,12),(0,4.6),axes=False)
for i,v in enumerate((2,7,4,11)):
    x=2.6+i*2; t.rect(x-.8,1,1.6,1.3,'#e7ddf3' if i==2 else '#f3f3f3',O if i==2 else K,2).txt(x,1.65,str(v),fs=19).txt(x,2.85,'$i=%d$'%(i+1),c=B,fs=15)
t.txt(6.6,4.1,'$x_3=4$: the value at address 3',c=O,fs=15).arr((6.6,3.75),(6.6,3.2),O,1.8).txt(.9,1.65,'values',fs=14).txt(.9,2.85,'address',c=B,fs=14)
fig(0,'table','A list. The counter says where to look, not what is there.',[t],w=7,h=2.6)
