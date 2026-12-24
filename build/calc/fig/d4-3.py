a=P((-.3,11.5),(-1,23),title='the two rates',step=2,ystep=5,xl='t',yl='r').area(lambda t:10,0,5,G,.18,g=lambda t:2*t).area(lambda t:2*t,5,10.6,R,.16,g=lambda t:10).f(lambda t:10,G,0,11,lw=2.8).f(lambda t:2*t,R,0,11,lw=2.8).pt(5,10,None,c=K).txt(1.7,6.8,'gain',c=G,fs=14).txt(9.2,13.3,'loss',c=R,fs=14).txt(10.2,8.4,'in: 10',c=G,fs=14).txt(8.2,19.5,'out: $2t$',c=R,fs=14)
A=lambda t:30+10*t-t*t
b=P((-.3,13.6),(-3,64),title='the amount',step=2,ystep=10,xl='t',yl='A').f(A,B,0,12.4,lw=3).dash((5,0),(5,55)).pt(5,55,'largest: 55',c=R,dx=0,dy=13,ha='center').pt(0,30,None,c=B).pt(12.416,0,'empty',c=B,dx=-2,dy=16,ha='left')
fig(1,'inout','The amount grows as long as more flows in than out. Where the rates are equal, it is largest.',[a,b],w=10.4,h=3.9)
r=lambda t:12+4*t
Q=[P((0,9.6),(0,52),title=t,xt=[3,5,8],yt=[24,32,44],xl='t',yl='r').f(r,B,0,9.2,lw=2.8) for t in('$r(5)=32$ cases per day','$\\int_3^8 r\\,dt=170$ cases',"$\\int_3^8 r'\\,dt=20$ cases per day")]
Q[0].seg((5,0),(5,32),R,3.4).pt(5,32,None,c=R).dash((0,32),(5,32)); Q[1].area(r,3,8,B,.3).txt(5.6,14,'170',c=B,fs=19); Q[2].dash((0,24),(8,24)).dash((0,44),(8,44)).arr((8,24),(8,44),O,2.6).txt(8.25,33,'20',c=O,ha='left',fs=18)
fig(2,'words','A height, an area, a difference of heights.',Q,w=12.4,h=3.6)
