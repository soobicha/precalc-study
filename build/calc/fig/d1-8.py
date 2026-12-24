c=lambda x:-sqrt(max(0,4-(x-2)**2))
fig(1,'geo','Half circle and triangle: $-2\\pi+6$.',[P((0,8.8),(-2.6,3.7),step=1,ystep=1,eq=True).area(c,0,4,R).poly([(4,0),(6,3),(8,0)],'#cfe2f5',None).f(c,K,0,4,lw=3,n=2000).seg((4,0),(6,3),K,3).seg((6,3),(8,0),K,3).txt(2,-1.1,'$-2\\pi$',c=R,fs=18).txt(6,1.1,'6',c=B,fs=18)],w=7,h=4.6)
def s(x):
    return 3.9*sin(pi*x/2) if x<2 else -3.2*sin(pi*(x-2)/4) if x<6 else 2.1*sin(pi*(x-6)/3)
fig(2,'three','Three regions with their areas.',[P((0,9.8),(-3.9,4.6),step=1,yt=[]).area(s,0,2,B).area(s,2,6,R).area(s,6,9,B).f(s,K,0,9,lw=3).txt(1,1.6,'5',c=B,fs=19).txt(4,-1.5,'8',c=R,fs=19).txt(7.5,.9,'4',c=B,fs=19)],w=7,h=3.6)
o=lambda x:.35*x**3-1.2*x; e=lambda x:3-.45*x*x
o=lambda x:.18*x**3
fig(3,'sym','Odd: the halves cancel. Even: twice one half.',[P((-2.8,2.9),(-3.2,3.4),'odd: 0',xt=[(-2,'$-a$'),(2,'$a$')],yt=[]).area(lambda x:1.6*sin(1.2*x),-2,0,R).area(lambda x:1.6*sin(1.2*x),0,2,B).f(lambda x:1.6*sin(1.2*x),K,-2.5,2.5,lw=3).txt(-1.2,-.7,'$-$',c=R,fs=22).txt(1.2,.7,'+',c=B,fs=22),P((-2.8,2.9),(-.6,3.6),'even: twice the right half',xt=[(-2,'$-a$'),(2,'$a$')],yt=[]).area(e,-2,0,G).area(e,0,2,B).f(e,K,-2.5,2.5,lw=3).txt(-.9,1.1,'+',c=G,fs=22).txt(.9,1.1,'+',c=B,fs=22)],w=9,h=3.5)
