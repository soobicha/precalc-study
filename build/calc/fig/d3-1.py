p=P((0,12),(0,5),axes=False)
W=[(1.55,'The temperature $T$\nfalls at a rate','$\\dfrac{dT}{dt}$',B),(4.35,'(is)','$=$',K),(6.7,'(falls) proportional to','$-\\,k\\;\\cdot$',O),(10,'the difference\nbetween $T$ and 20','$(T-20)$',G)]
for x,a,b,c in W: p.txt(x,4.15,a,c=c,fs=14.5).arr((x,3.35),(x,1.85),c,1.8).txt(x,1.05,b,c=c,fs=25)
fig(1,'map','A sentence, piece by piece. The minus belongs to “falls”.',[p],w=8.6,h=3.3)
t=P((0,10),(0,8),axes=False).poly([(2,1.2),(2,5.2),(7,5.2),(7,1.2)],'#cfe2f5',None).seg((2,1.2),(2,6.3),K,2.6).seg((2,1.2),(7,1.2),K,2.6).seg((7,1.2),(7,6.3),K,2.6).txt(4.5,3.2,'100 liters\n$S$ grams of salt',fs=14).arr((.4,7.2),(3,5.5),G,2.6).txt(3.3,7.1,'in: $5\\cdot20=100$ g/min',c=G,ha='left',fs=13.5).arr((7,1.9),(9.6,1.9),R,2.6).txt(8.4,2.75,'out:',c=R).txt(8.4,1.05,'$5\\cdot\\frac{S}{100}$',c=R,fs=16)
q=P((0,3300),(0,175),xt=[1000,2000,3000],yt=[50,100,150],xl='S',yl='g/min').f(lambda s:100,G,0,3200,lw=2.8).f(lambda s:.05*s,R,0,3250,lw=2.8).pt(2000,100,'equilibrium',c=K,dx=-4,dy=16,ha='right').txt(450,111,'in',c=G,fs=14).txt(2950,132,'out',c=R,fs=14,ha='left')
fig(2,'tank','Left: what flows in and out. Right: at $S=2000$ grams both rates are equal. Then nothing changes.',[t,q],w=10.4,h=3.9)
