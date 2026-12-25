V=lambda t:2000*(1-.04*t)**2
p=P((0,27),(0,2300),None,step=5,ystep=500,xl='t',yl='V').f(V,B,0,25,lw=2.8).tan(V,10,R,half=7).pt(10,720,'720 liters left',c=B,dx=10,dy=10,ha='left').txt(5.4,1750,'slope at 10 minutes:\n−96 liters per minute',c=R,ha='left',fs=14).seg((10,0),(10,720),D,1.2,':')
fig(0,'idea','A height (720 liters) and a slope (−96 liters per minute). The question tells you which one is asked.',[p],w=7,h=4)
q=P((0,27),(0,2300),None,step=5,ystep=500,xl='t',yl='V').f(V,B,0,25,lw=2.8).seg((0,2000),(10,720),O,2.6,'--').tan(V,10,R,half=6).pt(0,2000,None,c=O).pt(10,720,None,c=R).txt(6.3,1480,'average of the first 10 minutes:\n−128 liters per minute',c=O,ha='left',fs=13).txt(12.6,860,'at 10 minutes:\n−96 liters per minute',c=R,ha='left',fs=13)
fig(0,'both','The secant line gives the average rate, the tangent line the rate at one moment.',[q],w=7,h=4)
S_=lambda n:5*log(2*n)
w=P((0,44),(0,25.5),None,step=10,ystep=5,xl='n',yl='S').f(S_,B,.6,42,lw=2.8).tan(S_,10,R,half=8).tan(S_,30,G,half=9).pt(10,S_(10),None,c=R).pt(30,S_(30),None,c=G).txt(11.2,10.9,'at 10 terms:\n0.5 steps per term',c=R,ha='left',fs=13.5).txt(29,15.6,'at 30 terms:\n0.17 steps per term',c=G,ha='left',fs=13.5)
fig(0,'search','The longer the list, the less an additional term matters.',[w],w=7,h=3.9)
C=lambda q_:1000+4*q_+.02*q_*q_
a=P((0,215),(0,2900),'cost of q units',step=50,ystep=500,xl='q',yl='C').f(C,B,0,205,lw=2.8).tan(C,100,R,half=80).pt(100,1600,None,c=R).txt(14,2350,'slope at 100:\n8 dollars per unit',c=R,ha='left',fs=13)
b=P((99.6,101.7),(1596.5,1611.5),'the next unit, magnified',xt=[(100,'100'),(101,'101')],yt=[],xl='q',yl='C').f(C,B,99.7,101.5,lw=2.8).tan(C,100,R,half=1.35).pt(100,1600,None,c=R).seg((100,1600),(101,1600),O,2.2).seg((101,1600),(101,1608.02),O,2.6).txt(101.06,1603.6,'8.02 on the curve\n8 on the line',c=O,ha='left',fs=12.5)
fig(3,'marginal','The marginal cost is almost exactly the cost of one more unit.',[a,b],w=9.4,h=3.8,cols=2)

R_=lambda q_:16*q_
r=P((0,560),(0,9200),None,step=100,ystep=2000,xl='q',yl='\\$').f(C,B,0,520,lw=2.8).f(R_,G,0,540,lw=2.8).tan(C,300,R,half=120).seg((300,C(300)),(300,R_(300)),O,3).pt(300,C(300),None,c=R).pt(300,R_(300),None,c=G).pt(100,1600,None,c=K).pt(500,8000,None,c=K).txt(290,5200,'gap: 800',c=O,ha='right',fs=14).txt(330,6400,'revenue: slope 16',c=G,ha='right',fs=14).txt(330,2900,'cost: at 300 units\nalso slope 16',c=R,ha='left',fs=13.5).txt(108,1000,'no profit yet',c=K,ha='left',fs=12)
fig(0,'profit','The profit is the gap between the two graphs. It is largest where both have the same slope.',[r],w=7,h=4.3)
