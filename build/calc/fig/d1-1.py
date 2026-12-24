r=lambda t:15*t if t<2 else 30 if t<6 else 10*(9-t)
fig(1,'clinic','Cut at the corners. The three areas add up to 195 doses.',[P((0,10),(0,36),xl='t',yl='doses per hour',step=1,ystep=10).area(r,0,2,B).area(r,2,6,G).area(r,6,9,O).f(r,K,0,9,lw=2.6).dash((2,0),(2,30)).dash((6,0),(6,30)).txt(1.35,7,'30',c=B,fs=17).txt(4,14,'120',c=G,fs=17).txt(6.95,8,'45',c=O,fs=17)],w=7.4,h=3.8)
h_=lambda t:.02+.003*t
fig(2,'hazard','The area under the hazard goes into the survival curve: $S(t)=e^{-H(t)}$.',[P((0,11),(0,.065),'hazard $h(t)$',xl='t',yl='h',step=2,ystep=.01).area(h_,0,10,R).f(h_,R,0,10,lw=2.6).txt(5.2,.016,'area 0.35',c=R,fs=15),P((0,11),(0,1.1),'share without the disease',xl='t',yl='S',step=2,ystep=.25).f(lambda t:exp(-.02*t-.0015*t*t),B,0,10,lw=2.6).pt(10,exp(-.35),'0.70',B,-4,14,ha='right')],w=9.6,h=3.5)
w_=lambda t:4 if t<3 else 4-2*(t-3) if t<7 else -4
fig(3,'ward','Above the axis the ward grows, below it shrinks.',[P((0,11),(-5.4,5.4),xl='t',yl='patients per day',step=1,ystep=2).area(w_,0,5,G).area(w_,5,10,R).f(w_,K,0,10,lw=2.6).txt(2,1.9,'$+16$',c=G,fs=19).txt(8,-2.2,'$-16$',c=R,fs=19)],w=7.4,h=3.8)
