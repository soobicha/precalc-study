from numpy import *
def Z(m,t):
    s=S3((0,1.6),(0,1.6),(0,2.3),t,box=False,view=(-62,20),scale=(.8,.8,1)); z=lambda x:.35+m*(x-.3)
    s.face3([(0,0,0),(1.6,0,0),(1.6,1.6,0),(0,1.6,0)],fc='#f3f5f6',ec='#b9c3cc',lw=1); Q=[(.3,.3),(1.3,.3),(1.3,1.3),(.3,1.3)]
    s.face3([(x,y,0) for x,y in Q],fc='#c3ccd3',ec=D,lw=1.4,lift=.5).face3([(x,y,z(x)) for x,y in Q],fc=O,ec='#a85708',lw=1.8,al=.85,lift=4)
    for x,y in Q: s.seg3((x,y,0),(x,y,z(x)),D,1.1,'--',lift=2)
    return s
fig(1,'shadow','The same shadow. The area grows with the slope.',[Z(0,'slope 0: area 1'),Z(.75,'slope 0.75: area 1.25'),Z(1.75,'slope 1.75: area 2.02')],w=11,h=4.3)
s=S3((-1.15,1.6),(-1.15,1.15),(-1.1,1.1),None,box=False,view=(-40,12),scale=(1.2,1,.96)); C=[O,'#9cc3e6','#f0c088','#5f9bd0']
for i in range(4):
    z1,z0=1-.5*i,.5-.5*i; s.psurf(lambda t,p:(sin(p)*cos(t),sin(p)*sin(t),cos(p)),(0,2*pi),(arccos(z1),arccos(z0)),c=C[i],n=(48,6),mesh=0)
s.cur(lambda t:(cos(t)*sqrt(.75),sin(t)*sqrt(.75),.5),0,2*pi,K,1.6,lift=.05).cur(lambda t:(cos(t),sin(t),0),0,2*pi,K,1.6,lift=.05).cur(lambda t:(cos(t)*sqrt(.75),sin(t)*sqrt(.75),-.5),0,2*pi,K,1.6,lift=.05)
fig(2,'zones','Four slices of equal height, four equal surfaces.',[s],w=5.4,h=4.6)
