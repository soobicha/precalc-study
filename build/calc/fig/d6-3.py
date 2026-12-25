def bars(p,f,N,c):
    for n in range(1,N+1): p.rect(n-.4,0,.8,f(n),c,K,.9)
    return p
a=bars(P((0,13),(0,1.1),title='$a_n\\to0.4$: diverges for certain',xl='n',yl='a',step=4,ystep=.5),lambda n:(2*n+1)/(5*n),12,'#fbe3cd').dash((0,.4),(13,.4),R,2).txt(12.6,.47,'0.4',c=R,fs=14)
b=bars(P((0,13),(0,1.1),title='$a_n\\to0$: the test says nothing',xl='n',yl='a',step=4,ystep=.5),lambda n:1/n,12,'#cfe2f5')
fig(1,'bars','Only the left picture proves something.',[a,b],w=10.6,h=3.8)
p=P((0,10),(0,4.4),axes=False).rect(3.4,3.2,3.2,1,'#eef3f8',B,2).txt(5,3.7,'$\\lim\\,a_n$ ?',fs=18).rect(.4,.5,3.6,1.1,'#fbe9e7',R,2).txt(2.2,1.05,'diverges',c=R,fs=17).rect(6,.5,3.6,1.1,'#fdf3e7',O,2).txt(7.8,1.05,'inconclusive',c=O,fs=17).arr((4.2,3.2),(2.4,1.65),K,2).arr((5.8,3.2),(7.6,1.65),K,2).txt(1.75,2.65,'not 0, or none',fs=14).txt(7.35,2.65,'0',fs=15).txt(7.8,.18,'try another test',c=D,fs=13)
fig(2,'flow','There is no exit “converges”.',[p],w=7.6,h=3.6)
p=P((0,62),(0,5.2),yl='S',xl='n',step=20,ystep=1); s=u=0
for n in range(1,61):
    s+=1/n; u+=1/n**2; p.pt(n,s,None,O,ms=4.5).pt(n,u,None,B,ms=4.5)
p.txt(40,3.72,'$\\sum\\frac{1}{n}$',c=O,fs=19).txt(40,2.25,'$\\sum\\frac{1}{n^2}$',c=B,fs=19)
fig(3,'pair','Terms go to 0 in both. Only the blue one has a sum.',[p],w=7.4,h=3.8)
import math as _m
q=P((0,17),(-3.4,8.4),xl='n',step=5,yt=[(-2,'0.01'),(0,'1'),(2,'100'),(4,'10 000'),(6,'10$^6$')])
for n in range(1,16):
    v=_m.lgamma(2*n+1)/_m.log(10)-n*_m.log10(25)
    if v<8: q.pt(n,v,None,B,ms=7)
q.dash((0,0),(17,0),D,1)
fig(4,'facs','$\\frac{(2n)!}{25^n}$: small at first, then without limit.',[q],w=6.8,h=3.6)
p=[]
for t,f,yr,c in (('to 0.6: diverges',lambda n:.6+.5/n,(0,1.2),R),('grows: diverges',lambda n:.08*n*n,(0,9),R),('jumps: diverges',lambda n:(-1)**n,(-1.3,1.3),R),('to 0: inconclusive',lambda n:1/n,(0,1.2),O)):
    u=P((0,11),yr,title=t,xl='n',xt=[],yt=[])
    for n in range(1,11): u.pt(n,f(n),None,c,ms=6)
    p.append(u)
fig(5,'sorts','Three ways to fail, and one that proves nothing.',p,w=13,h=3,cols=4)
