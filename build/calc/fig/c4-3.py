V=lambda t:3000*(1-.05*t)**2
p=P((0,21.5),(0,3400),None,step=5,ystep=1000,xl='t',yl='V').f(V,B,0,20,lw=2.8).tan(V,10,R,half=7).pt(10,750,'750 liters left',c=B,dx=10,dy=10,ha='left').txt(4.6,2560,'slope at 10 minutes:\n−150 liters per minute',c=R,ha='left',fs=14).seg((10,0),(10,750),D,1.2,':')
fig(1,'idea','A height (750 liters) and a slope (−150 liters per minute). The question tells you which one is asked.',[p],w=7,h=4)
q=P((0,21.5),(0,3400),None,step=5,ystep=1000,xl='t',yl='V').f(V,B,0,20,lw=2.8).seg((0,3000),(10,750),O,2.6,'--').tan(V,10,R,half=6).pt(0,3000,None,c=O).pt(10,750,None,c=R).txt(5.6,2150,'average of the first 10 minutes:\n−225 liters per minute',c=O,ha='left',fs=13).txt(12.2,1000,'at 10 minutes:\n−150 liters per minute',c=R,ha='left',fs=13)
fig(2,'both','The secant line gives the average rate, the tangent line the rate at one moment.',[q],w=7,h=4)
C=lambda q_:1000+4*q_+.02*q_*q_
a=P((0,215),(0,2900),'cost of q units',step=50,ystep=500,xl='q',yl='C').f(C,B,0,205,lw=2.8).tan(C,100,R,half=80).pt(100,1600,None,c=R).txt(14,2350,'slope at 100:\n8 dollars per unit',c=R,ha='left',fs=13)
b=P((99.6,101.7),(1596.5,1611.5),'the next unit, magnified',xt=[(100,'100'),(101,'101')],yt=[],xl='q',yl='C').f(C,B,99.7,101.5,lw=2.8).tan(C,100,R,half=1.35).pt(100,1600,None,c=R).seg((100,1600),(101,1600),O,2.2).seg((101,1600),(101,1608.02),O,2.6).txt(101.06,1603.6,'8.02 on the curve\n8 on the line',c=O,ha='left',fs=12.5)
fig(3,'marginal','The marginal cost is almost exactly the cost of one more unit.',[a,b],w=9.4,h=3.8,cols=2)
