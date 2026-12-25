f=lambda x:sqrt(x)+1
q=P((0,3.6),(-.55,3.3),xt=[],ystep=1).bars(f,1,3,4,'right',G).f(f,B,.4,3.4,lw=2.8,lab=('$y=\\sqrt{x}+1$',.45,2.5))
for i in range(4): q.arr((1+.5*i,-.16),(1.5+.5*i,-.16),O,1.8,ms=10).pt(1.5+.5*i,f(1.5+.5*i),None,R,ms=6)
for i in range(5): q.txt(1+.5*i,-.4,num(1+.5*i),fs=12)
fig(1,'walk','Start at 1, take steps of 0.5, read the height at the end of each step.',[q],w=7.2,h=3.9)
g=lambda x:.5*x*x+.3
def s(t,x): return P((.85,1.68),(0,1.75),t,xt=[1,1.25,1.5],ystep=.5).rect(1,0,.5,g(x),'#fbe3cd',O).f(g,B,.9,1.62,lw=2.8).pt(x,g(x),None,R)
fig(3,'three','The first strip: left end, middle, right end.',[s('left: $x=1$',1),s('middle: $x=1.25$',1.25),s('right: $x=1.5$',1.5)],w=10.5,h=3.1)
k=lambda x:x*x-4
fig(6,'below','Heights below the axis are negative.',[P((0,3.5),(-4.6,5.8),step=.5,ystep=2).bars(k,0,3,6,'right',O).f(k,B,0,3.1,lw=2.8,lab=('$y=x^2-4$',1.62,4.4))],w=7,h=3.9)
g_=lambda x:2.6+1.1*sin(.75*x)+.12*x
q=P((0,9.4),(-.9,5),nox=True,noy=True).bars(g_,1,8,7,'left','#777777',al=.1).bars(g_,3,4,1,'left',O,al=.4).f(g_,B,.6,8.6,lw=2.8)
for i,t_ in enumerate(['$x_0$','$x_1$','$x_{i-1}$','$x_i$',None,None,None,'$x_n$']):
    if t_: q.txt(i+1,-.33,t_,fs=15,c=O if i in(2,3) else K)
q.txt(1,-.75,'$=a$',fs=14).txt(8,-.75,'$=b$',fs=14).txt(3.5,1.4,'strip\n$i$',c=O,fs=14).txt(6,-.33,'$\\dots$',fs=15).arr((5,.6),(6,.6),R,1.6,both=True,t='$\\Delta x$',dy=11)
fig(2,'names','Strip number $i$ goes from $x_{i-1}$ to $x_i$.',[q],w=7.4,h=3.9)
m_=lambda x:1+x*x/5
fig(4,'midex','Heights at the middles 1, 3 and 5. The rule for them is $2i-1$.',[P((0,6.9),(0,9),step=1,ystep=2).bars(m_,0,6,3,'mid',V).f(m_,B,0,6.4,lw=2.8).pt(1,1.2,'$f(1)$',R,0,13,ha='center').pt(3,2.8,'$f(3)$',R,-4,13,ha='right').pt(5,6,'$f(5)$',R,-6,13,ha='right')],w=6.6,h=3.9)
p=P((0,3.5),(0,10),step=1,ystep=3)
for i in range(4):
    a,b=1+.5*i,1.5+.5*i
    p.poly([(a,0),(a,a*a),(b,b*b),(b,0)],'#cfe3f8',B)
p.f(lambda x:x*x,K,.6,3.12,2.4)
for i in range(5): p.pt(1+.5*i,(1+.5*i)**2,['1','2.25','4','6.25','9'][i],R,-26 if i else -14,6)
fig(5,'traps','Four trapezoids: 8.75. The curve: 8.667.',[p],w=5.6,h=4.3)
