import numpy as np
T_=[0,1,2,3,4]; f=lambda t:5*2**t
a=P((-.2,4.9),(-3,92),title='normal axis',step=1,ystep=20,xl='t').f(f,B,0,4.15,lw=2.8)
b=P((-.2,4.9),(1.2,4.75),title='logarithmic axis',step=1,xl='t',yt=[(log(v),str(v)) for v in(5,10,20,40,80)]).f(lambda t:log(5)+t*log(2),B,0,4.3,lw=2.8)
for t in T_: a.pt(t,f(t),None,c=R); b.pt(t,log(f(t)),None,c=R)
b.txt(3.1,2.35,'slope $k=\\ln2$',c=R,fs=14,ha='left')
fig(1,'log','The same five numbers 5, 10, 20, 40, 80. Equal factors are equal steps on the right.',[a,b],w=9.8,h=3.8)
g=lambda t:20+60*np.exp(t/5*log(2/3))
p=P((-.8,24),(0,92),step=5,ystep=20,xl='t',yl='T').f(g,B,0,23.5,lw=3).seg((0,20),(23.5,20),O,2,(0,(5,4))).txt(20.5,13,'room: 20',c=O,fs=13.5)
for t,s in((0,'60'),(5,'40'),(15,'17.8')): p.arr((t+.12,20),(t+.12,g(t)),G,2,both=True).txt(t+.55,20+(g(t)-20)*(.45 if t<15 else .5),s,c=G,ha='left',fs=14,bg=True).pt(t,g(t),None,c=B)
fig(2,'cooling','The gap to the room falls by the factor $\\frac{2}{3}$ every 5 minutes: 60, 40, 26.7, 17.8.',[p],w=6.8,h=4)
