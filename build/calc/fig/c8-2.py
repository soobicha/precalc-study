from math import *
v=lambda t:6-2*t
a=P((0,5.6),(-5,7),None,step=1,ystep=2,xl='t',yl='v').area(v,0,3,G).area(v,3,5,R).f(v,B,0,5,lw=3).txt(1,1.7,'+9',c=G,fs=20).txt(4.45,-1.0,'−4',c=R,fs=18)
b=P((-1,11),(-1.3,1.6),axes=False).seg((-.6,0),(10.6,0),K,2)
for i in range(0,11): b.seg((i,-.1),(i,.1),K,1.5).txt(i,-.42,str(i),fs=13)
b.arr((0,.42),(9,.42),G,4).arr((9,.95),(5,.95),R,4).txt(2.3,.78,'9 to the right',c=G,fs=14).txt(7.2,1.33,'4 back',c=R,fs=14).pt(0,0,None,c=K).pt(5,0,None,c=O,ms=10).txt(5,-.95,'end: 5',c=O,fs=14).txt(0,-.95,'start',fs=14)
fig(1,'three','Displacement $9-4=5$. Distance $9+4=13$.',[a,b],w=6.4,h=5.6,cols=1,hs=.25)
q=P((0,12),(0,8),axes=False)
for y,t,fc,c in((6.7,'position  $s$','#cfe2f5',B),(4,'velocity  $v$','#dcefdc',G),(1.3,'acceleration  $a$','#fbe3cd',O)): q.rect(3.6,y-.75,4.8,1.5,fc,c,2).txt(6,y,t,c=c,fs=19)
for y in(5.35,2.65): q.arr((4.4,y+.5),(4.4,y-.5),R,3).arr((7.6,y-.5),(7.6,y+.5),V,3)
q.txt(1.9,4,'differentiate',c=R,fs=16,rot=90).txt(10.2,4,'integrate, + C',c=V,fs=16,rot=90)
fig(2,'ladder','Down: differentiate. Up: integrate, and find the constant.',[q],w=5.8,h=3.8)
a=P((0,5.6),(-5,7),'velocity $v$',step=1,ystep=2,xl='t',yl='v').area(v,0,3,G).area(v,3,5,R).f(v,B,0,5,lw=3)
b=P((0,5.6),(-5,7),'speed $|v|$',step=1,ystep=2,xl='t',yl='|v|').area(v,0,3,G).area(lambda t:abs(v(t)),3,5,G).f(lambda t:abs(v(t)),B,0,5,lw=3,n=501).dash((3,0),(5,-4),R).txt(1,1.7,'9',c=G,fs=20).txt(4.45,1.0,'4',c=G,fs=18)
fig(3,'fold','What lies below is folded up.',[a,b],w=8.6,h=3.4)
q=P((0,14),(0,7.4),axes=False).rect(.3,3,3.3,1.5,'#eceff2',K,1.8).txt(1.95,3.75,'What is asked?',fs=15)
for y,t,l,fc,c in((6.3,'the change',r'$\int_a^b v\,dt$','#cfe2f5',B),(3.75,'the whole way',r'$\int_a^b |v|\,dt$','#dcefdc',G),(1.2,'the place',r'$s(a)+\int_a^b v\,dt$','#fbe3cd',O)):
    q.rect(8.6,y-.95,5,1.9,fc,c,1.8).txt(11.1,y,l,c=c,fs=19).arr((3.75,3.75+(y-3.75)*.18),(8.4,y),c,2.4).txt(5.75,{6.3:6.0,3.75:4.05,1.2:1.5}[y],t,c=c,fs=15)
fig(4,'choose','Three questions, three expressions.',[q],w=7,h=3.8)
