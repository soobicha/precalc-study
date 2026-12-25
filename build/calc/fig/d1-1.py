g_=lambda x:3+sin(x)*1.1+.35*x
fig(2,'strips','More strips, smaller corners, a better guess.',[P((0,6),(0,6.4),'4 strips',nox=True,noy=True).bars(g_,1,5,4,'right',O).f(g_,B,.5,5.5,lw=2.8).txt(1,-.35,'$a$',fs=15).txt(5,-.35,'$b$',fs=15),P((0,6),(0,6.4),'16 strips',nox=True,noy=True).bars(g_,1,5,16,'right',O).f(g_,B,.5,5.5,lw=2.8).txt(1,-.35,'$a$',fs=15).txt(5,-.35,'$b$',fs=15)],w=9.6,h=3.5)
v_=lambda t:7*sin(.32*t)+4
fig(3,'unit','Height times width is an amount, for a constant rate and for a thin strip of a changing one.',[P((0,7),(0,15),'constant: 60 liters',xl='t',yl='L per min',step=1,ystep=4).area(lambda t:12,0,5,B).f(lambda t:12,B,0,5,lw=2.8).txt(2.5,6,'$5\\cdot12=60$',c=B,fs=16),P((0,7),(0,15),'changing: one thin strip',xl='t',yl='L per min',nox=True,noy=True).area(v_,0,6,B,al=.12).f(v_,B,0,6,lw=2.8).rect(3,0,.45,v_(3.2),fc='#f8d9b8',ec=O).txt(3.22,-.9,'$\\Delta t$',c=O,fs=14).arr((4.2,0),(4.2,v_(4.2)),O,1.6,both=True).txt(4.75,5,'$r(t)$',c=O,fs=15)],w=9.6,h=3.6)
z_=lambda t:8-.05*t if t<40 else 6-.6*(t-40)
fig(4,'trap','The first piece is a trapezoid: $240+40=280$, or average height 7 times 40.',[P((0,56),(0,9.8),xl='minutes',yl='gallons per minute',step=10,ystep=2).area(lambda t:6,0,40,B).area(lambda t:z_(t),0,40,O,g=lambda t:6,al=.35).area(z_,40,50,G).f(z_,K,0,50,lw=2.6).dash((40,0),(40,6)).dash((0,7),(40,7),R).txt(20,3,'240',c=B,fs=17).txt(9,6.6,'40',c=O,fs=14,bg=True).txt(43.3,1.7,'30',c=G,fs=15).txt(31,7.6,'average 7',c=R,fs=13)],w=7.6,h=3.8)
q=P((-.3,5.6),(-1.6,2.1),axes=False).arr((0,0),(5.5,0),K,1.6).txt(5.5,-.8,'$t$ (hours)',ha='right',fs=13)
for i in range(6): q.seg((i,-.09),(i,.09),K,1.6).txt(i,-.34,str(i),fs=14)
for i,t in enumerate(['1st','2nd','3rd','4th','5th']): q.txt(i+.5,.22,t+' hour',fs=11.5,c=D)
q.arr((1,.75),(2,.75),R,2.6).txt(2.15,.75,'$\\int_1^2$: only the second hour',c=R,ha='left',fs=14).arr((0,1.45),(2,1.45),B,2.6).txt(2.15,1.45,'$\\int_0^2$: the first two hours',c=B,ha='left',fs=14)
fig(5,'words','The two limits say which time is meant.',[q],w=7.4,h=2.6)
r=lambda t:15*t if t<2 else 30 if t<6 else 10*(9-t)
fig(1,'clinic','Cut at the corners. The three areas add up to 195 doses.',[P((0,10),(0,36),xl='t',yl='doses per hour',step=1,ystep=10).area(r,0,2,B).area(r,2,6,G).area(r,6,9,O).f(r,K,0,9,lw=2.6).dash((2,0),(2,30)).dash((6,0),(6,30)).txt(1.35,7,'30',c=B,fs=17).txt(4,14,'120',c=G,fs=17).txt(6.95,8,'45',c=O,fs=17)],w=7.4,h=3.8)
h_=lambda t:.02+.003*t
fig(7,'hazard','The area under the hazard goes into the survival curve: $S(t)=e^{-H(t)}$.',[P((0,11),(0,.065),'hazard $h(t)$',xl='t',yl='h',step=2,ystep=.01).area(h_,0,10,R).f(h_,R,0,10,lw=2.6).txt(5.2,.016,'area 0.35',c=R,fs=15),P((0,11),(0,1.1),'share without the disease',xl='t',yl='S',step=2,ystep=.25).f(lambda t:exp(-.02*t-.0015*t*t),B,0,10,lw=2.6).pt(10,exp(-.35),'0.70',B,-4,14,ha='right')],w=9.6,h=3.5)
w_=lambda t:4 if t<3 else 4-2*(t-3) if t<7 else -4
fig(6,'ward','Above the axis the ward grows, below it shrinks.',[P((0,11),(-5.4,5.4),xl='t',yl='patients per day',step=1,ystep=2).area(w_,0,5,G).area(w_,5,10,R).f(w_,K,0,10,lw=2.6).txt(2,1.9,'$+16$',c=G,fs=19).txt(8,-2.2,'$-16$',c=R,fs=19)],w=7.4,h=3.8)
