from numpy import *
V_=dict(box=False,view=(-40,22),scale=(1,1,1)); N=[]
for t,k in(('flat disk',0),('dome',1),('deep bag',2)):
    s=S3((-1.4,1.4),(-1.4,1.4),(-1.4,1.4),t,**V_)
    if k==0: s.psurf(lambda r,t:(r*cos(t),r*sin(t),0),(0,1),(0,2*pi),c='#9cc3e6',n=(10,48),al=.95)
    if k==1: s.psurf(lambda p,t:(sin(p)*cos(t),sin(p)*sin(t),cos(p)),(0,pi/2),(0,2*pi),c='#f0c088',n=(16,48),al=.92)
    if k==2: s.psurf(lambda p,t:((1+.35*sin(2*p))*sin(p)*cos(t),(1+.35*sin(2*p))*sin(p)*sin(t),-1.25*cos(p)),(0,pi/2),(0,2*pi),c='#a9cfae',n=(16,48),al=.92)
    s.cur(lambda t:(cos(t),sin(t),0),0,2*pi,R,3.6,lift=.15); N.append(s)
fig(1,'same','One edge, three surfaces, one flux of the curl.',N,w=10.4,h=3.9)
a=P((-1.5,1.5),(-1.2,1.2),'interval',eq=True,axes=False).seg((-1.1,0),(1.1,0),B,5).pt(-1.1,0,None,c=R,ms=12).pt(1.1,0,None,c=R,ms=12)
b=P((-1.5,1.5),(-1.2,1.2),'flat region',eq=True,axes=False).poly([(1.15*cos(t)+.12*cos(2*t),.85*sin(t)) for t in linspace(0,2*pi,80)],fc='#cfe2f3',ec=R,lw=4)
c=S3((-1.3,1.3),(-1.3,1.3),(-.5,1.5),'bent surface',box=False,view=(-45,26),scale=(1,1,.75)).psurf(lambda p,t:(sin(p)*cos(t),sin(p)*sin(t),1.1*cos(p)),(0,pi/2),(0,2*pi),c='#9cc3e6',n=(14,44),al=.92).cur(lambda t:(cos(t),sin(t),0),0,2*pi,R,4,lift=.15)
d=S3((-1.3,1.3),(-1.3,1.3),(-1.3,1.3),'body',box=False,view=(-45,20),scale=(1,1,1)).psurf(lambda p,t:(sin(p)*cos(t),sin(p)*sin(t),cos(p)),(0,pi),(0,2*pi),c='#d98a80',n=(20,44),al=.95)
fig(2,'ladder','Blue: the inside. Red: the edge.',[a,b,c,d],w=11,h=3.2)
