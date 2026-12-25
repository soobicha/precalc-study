a=P((-.3,11.5),(-1,23),title='the two rates',step=2,ystep=5,xl='t',yl='r').area(lambda t:10,0,5,G,.18,g=lambda t:2*t).area(lambda t:2*t,5,10.6,R,.16,g=lambda t:10).f(lambda t:10,G,0,11,lw=2.8).f(lambda t:2*t,R,0,11,lw=2.8).pt(5,10,None,c=K).txt(1.7,6.8,'gain',c=G,fs=14).txt(9.2,13.3,'loss',c=R,fs=14).txt(10.2,8.4,'in: 10',c=G,fs=14).txt(8.2,19.5,'out: $2t$',c=R,fs=14)
A=lambda t:30+10*t-t*t
b=P((-.3,13.6),(-3,64),title='the amount',step=2,ystep=10,xl='t',yl='A').f(A,B,0,12.4,lw=3).dash((5,0),(5,55)).pt(5,55,'largest: 55',c=R,dx=0,dy=13,ha='center').pt(0,30,None,c=B).pt(12.416,0,'empty',c=B,dx=-2,dy=16,ha='left')
fig(1,'inout','The amount grows as long as more flows in than out. Where the rates are equal, it is largest.',[a,b],w=10.4,h=3.9)
r=lambda t:12+4*t
Q=[P((0,9.6),(0,52),title=t,xt=[3,5,8],yt=[24,32,44],xl='t',yl='r').f(r,B,0,9.2,lw=2.8) for t in('$r(5)=32$ cases per day','$\\int_3^8 r\\,dt=170$ cases',"$\\int_3^8 r'\\,dt=20$ cases per day")]
Q[0].seg((5,0),(5,32),R,3.4).pt(5,32,None,c=R).dash((0,32),(5,32)); Q[1].area(r,3,8,B,.3).txt(5.6,14,'170',c=B,fs=19); Q[2].dash((0,24),(8,24)).dash((0,44),(8,44)).arr((8,24),(8,44),O,2.6).txt(8.25,33,'20',c=O,ha='left',fs=18)
fig(3,'words','A height, an area, a difference of heights.',Q,w=12.4,h=3.6)
a=P((0,5.8),(0,7.6),title='constant',step=1,ystep=2,xl='t',yl='r').rect(0,0,4,5,fc='#cfe2f5',ec=B,lw=2).txt(2,2.5,'20',c=B,fs=20)
b=P((0,5.8),(0,7.6),title='two steps',step=1,ystep=2,xl='t',yl='r').rect(0,0,3,2,fc='#cfe6cf',ec=G,lw=2).rect(3,0,2,6,fc='#cfe2f5',ec=B,lw=2).txt(1.5,1,'6',c=G,fs=20).txt(4,3,'12',c=B,fs=20)
rr=lambda t:1.5+.22*t*t
c=P((0,5.8),(0,7.6),title='changing all the time',step=1,ystep=2,xl='t',yl='r').bars(rr,0,5,14,'mid',O).f(rr,B,0,5,lw=3)
fig(2,'pump','The area under the rate is the amount, for every kind of rate.',[a,b,c],w=11,h=3.4)
l=P((0,14.4),(0,4.6),axes=False)
for i,(t1,t2,k) in enumerate((('amount','liters',B),('rate','liters per minute',G),('change of the rate','L per min per min',O))): l.rect(.2+4.9*i,1.3,3.9,2,fc='#f4f6fa',ec=k,lw=2.2).txt(2.15+4.9*i,2.65,t1,c=k,fs=16).txt(2.15+4.9*i,1.8,t2,fs=13)
for i in(0,1): l.arr((4.15+4.9*i,2.75),(5.05+4.9*i,2.75),K,2).arr((5.05+4.9*i,1.8),(4.15+4.9*i,1.8),R,2)
l.txt(4.6,3.95,'derivative',fs=14).txt(9.5,3.95,'derivative',fs=14).txt(4.6,.7,'integral',c=R,fs=14).txt(9.5,.7,'integral',c=R,fs=14)
fig(4,'ladder','To the right the derivative, to the left the integral.',[l],w=8.6,h=2.9)
N_=lambda t:40+6*t-.375*t*t
w=P((-.3,13),(30,69),step=2,yt=[(40,'40'),(50,'50'),(60,'60')],xl='t',yl='patients').area(N_,8-3.266,8+3.266,R,.2,g=lambda t:60+0*t).seg((0,60),(12.4,60),O,2.2).f(N_,B,0,12,lw=3.2).pt(8,64,'peak 64',c=R,dx=0,dy=12,ha='center').pt(0,40,None,c=B).pt(12,58,'58',c=B,dx=8,dy=-4).txt(.3,61.3,'60 beds',c=O,ha='left',fs=14)
fig(6,'ward','Fullest at $t=8$, where arrivals and discharges are equally fast.',[w],w=7,h=3.8)
p=P((-.4,6.6),(-1.1,1.5),axes=False).seg((0,0),(6.3,0),K,2.2).rect(0,-.12,1,.24,'#bfe6cf',G,1.4).rect(5,-.12,1,.24,'#fbe3c4',O,1.4)
for i in range(7): p.seg((i,-.14),(i,.14),K,1.8).txt(i,-.45,str(i),fs=15,bg=False)
p.txt(.5,.55,'first year',c=G,fs=15,bg=False).txt(5.5,.55,'sixth year',c=O,fs=15,bg=False).txt(3,1.2,'$t=0$ is the start, $t=6$ is after six years',c=D,fs=14,bg=False).txt(3,-.9,'$\\int_0^1$ and $\\int_5^6$',c=D,fs=16,bg=False)
fig(5,'years','The sixth year ends at 6 and begins at 5.',[p],w=7.2,h=2.5)
