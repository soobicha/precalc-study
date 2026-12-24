f=lambda x:sqrt(x)+1
q=P((0,3.6),(-.55,3.3),xt=[],ystep=1).bars(f,1,3,4,'right',G).f(f,B,.4,3.4,lw=2.8,lab=('$y=\\sqrt{x}+1$',.45,2.5))
for i in range(4): q.arr((1+.5*i,-.16),(1.5+.5*i,-.16),O,1.8,ms=10).pt(1.5+.5*i,f(1.5+.5*i),None,R,ms=6)
for i in range(5): q.txt(1+.5*i,-.4,num(1+.5*i),fs=12)
fig(1,'walk','Start at 1, take steps of 0.5, read the height at the end of each step.',[q],w=7.2,h=3.9)
g=lambda x:.5*x*x+.3
def s(t,x): return P((.85,1.68),(0,1.75),t,xt=[1,1.25,1.5],ystep=.5).rect(1,0,.5,g(x),'#fbe3cd',O).f(g,B,.9,1.62,lw=2.8).pt(x,g(x),None,R)
fig(2,'three','The first strip: left end, middle, right end.',[s('left: $x=1$',1),s('middle: $x=1.25$',1.25),s('right: $x=1.5$',1.5)],w=10.5,h=3.1)
k=lambda x:x*x-4
fig(3,'below','Heights below the axis are negative.',[P((0,3.5),(-4.6,5.8),step=.5,ystep=2).bars(k,0,3,6,'right',O).f(k,B,0,3.1,lw=2.8,lab=('$y=x^2-4$',1.62,4.4))],w=7,h=3.9)
