Q=[]
for sh,h,t in(('sq',lambda x:0,'squares'),('rect',lambda x:1,'height 1'),('rect',lambda x:x/2,'height $\\frac{x}{2}$')):
    q=P3((-.2,5.3),(-1,2.3),t).ax3(4.6,2.2,None).base(sqrt,lambda x:x/2,0,4).cur(lambda x:(x,sqrt(x),0),0,4.3,G,2).cur(lambda x:(x,x/2,0),0,4.4,O,2)
    for i in range(1,8): x=i*.5; q.slx(x,x/2,sqrt(x),sh,h(x),d=.07)
    Q.append(q)
fig(1,'three','The same base, volumes 0.53, 1.33 and 1.07.',Q,w=11.5,h=5.6,cols=2)
p=P((0,2.7),(0,4.7),step=1,ystep=1).area(lambda x:2*x,0,2,G,.18,g=lambda x:x*x).f(lambda x:2*x,O,0,2.3,lw=2.8).f(lambda x:x*x,B,0,2.15,lw=2.8).rect(1,1.93,2**.5-1,.14,'#cfe2f5',R,2).txt(1.55,1.62,'$s=\\sqrt{y}-\\frac{y}{2}$',c=R,fs=16,ha='left').txt(.95,3.15,'$x=\\frac{y}{2}$',c=O,fs=17).txt(2.12,3.6,'$x=\\sqrt{y}$',c=B,fs=16,ha='left')
fig(2,'cuty','Perpendicular to the $y$-axis: the strip lies down, its length is right minus left.',[p],w=5.8,h=4.3)
