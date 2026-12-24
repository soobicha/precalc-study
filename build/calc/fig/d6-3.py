def bars(p,f,N,c):
    for n in range(1,N+1): p.rect(n-.4,0,.8,f(n),c,K,.9)
    return p
a=bars(P((0,13),(0,1.1),title='$a_n\\to0.4$: diverges for certain',xl='n',yl='a',step=4,ystep=.5),lambda n:(2*n+1)/(5*n),12,'#fbe3cd').dash((0,.4),(13,.4),R,2).txt(12.6,.47,'0.4',c=R,fs=14)
b=bars(P((0,13),(0,1.1),title='$a_n\\to0$: the test says nothing',xl='n',yl='a',step=4,ystep=.5),lambda n:1/n,12,'#cfe2f5')
fig(1,'bars','Only the left picture proves something.',[a,b],w=10.6,h=3.8)
p=P((0,10),(0,4.4),axes=False).rect(3.4,3.2,3.2,1,'#eef3f8',B,2).txt(5,3.7,'$\\lim\\,a_n$ ?',fs=18).rect(.4,.5,3.6,1.1,'#fbe9e7',R,2).txt(2.2,1.05,'diverges',c=R,fs=17).rect(6,.5,3.6,1.1,'#fdf3e7',O,2).txt(7.8,1.05,'inconclusive',c=O,fs=17).arr((4.2,3.2),(2.4,1.65),K,2).arr((5.8,3.2),(7.6,1.65),K,2).txt(1.75,2.65,'not 0, or none',fs=14).txt(7.35,2.65,'0',fs=15).txt(7.8,.18,'try another test',c=D,fs=13)
fig(2,'flow','There is no exit “converges”.',[p],w=7.6,h=3.6)
