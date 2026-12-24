from numpy import *
import random as rn
rn.seed(5); A_=[];B_=[]
while len(A_)<34:
    x,y=rn.uniform(-.8,.8),rn.uniform(-.8,.8)
    if x*x+y*y<.6: A_.append((x,y))
while len(B_)<48:
    x,y=rn.uniform(-1.7,1.7),rn.uniform(-1.7,1.7)
    if 1.5<x*x+y*y<2.8: B_.append((x,y))
l=P((-2,2),(-2,2),'before',eq=True,step=1); r=P((-.3,3),(-.3,3),'after $(x^2,\\,y^2)$',eq=True,step=1)
for x,y in A_: l.pt(x,y,None,c=B,ms=5); r.pt(x*x,y*y,None,c=B,ms=5)
for x,y in B_: l.pt(x,y,None,c=O,ms=5); r.pt(x*x,y*y,None,c=O,ms=5)
r.seg((-.1,1.15),(1.15,-.1),K,2,'--')
fig(1,'layer','No straight line separates blue from orange on the left. After the transformation a straight cut is enough.',[l,r],w=10,h=4.6)
p=P((-4.5,7.5),(-.8,2.9),None,axes=False).arr((-4.2,2),(4.4,2),K,1.3).arr((-4.2,0),(7.2,0),K,1.3).txt(5,2,'start',fs=14,ha='left').txt(7.3,.33,'goal',fs=14,ha='right')
for i in range(-3,4):
    c=R if i<0 else B if i>0 else G; p.pt(i,2,None,c=c).txt(i,2.38,num(i),c=c,fs=14).arr((i,1.9),(i*i-3,.1),c,1.5,ms=11)
for i in range(-4,8): p.seg((i,-.07),(i,.07),K,1).txt(i,-.35,num(i),fs=12)
fig(2,'line','The number line under $x^2-3$. Red and blue land on the same places: a fold.',[p],w=9,h=3.4)
f=lambda x,y:(x*x+y*y,x*x-y*y)
fig(3,'bend','The point (1, 1) moves to (2, 0). The equal squares get very different sizes.',[gmap(P((-.5,2.6),(-.5,2.6),'before',eq=True,step=1),x=(0,2),y=(0,2),n=8,c=B,c2=G,cell=(1,1,.25)).pt(1,1,'(1, 1)',c=R,dx=-8,dy=-12),gmap(P((-1,8.8),(-4.7,4.7),'after',eq=True,step=2),f,(0,2),(0,2),8,B,G,cell=(1,1,.25)).pt(2,0,'(2, 0)',c=R,dx=-2,dy=-18)],w=9.6,h=4.8)
s1=S3((-3,3),(-3,3),(-2,2),'sheet',box=False,scale=(1,1,.66)).psurf(lambda u,v:(u,v,0),(-2.6,2.6),(-2.6,2.6),c='#8fbbe0',n=24).cur(lambda t:(t,-2.6,0),-2.6,2.6,R,3.5).cur(lambda t:(t,2.6,0),-2.6,2.6,R,3.5).cur(lambda t:(-2.6,t,0),-2.6,2.6,G,3.5).cur(lambda t:(2.6,t,0),-2.6,2.6,G,3.5)
s2=S3((-3,3),(-3,3),(-2,2),'tube',box=False,scale=(1,1,.66)).psurf(lambda u,v:(u,.9*cos(v),.9*sin(v)),(-2.8,2.8),(0,2*pi),c='#8fbbe0',n=(24,32)).cur(lambda t:(t,-.9,0),-2.8,2.8,R,3.5,lift=.1)
for a in(-2.8,2.8): s2.cur(lambda t,a=a:(a,.9*cos(t),.9*sin(t)),0,2*pi,G,3.5,lift=.1)
s3=S3((-4,4),(-4,4),(-2.66,2.66),'torus',box=False,scale=(1,1,.66),view=(-55,34)).psurf(lambda t,s:((3+cos(s))*cos(t),(3+cos(s))*sin(t),sin(s)),(0,2*pi),(0,2*pi),c='#8fbbe0',n=(56,28)).cur(lambda t:(4*cos(t),4*sin(t),0),0,2*pi,R,3,lift=.1).cur(lambda s:((3+cos(s))*cos(-pi/2),(3+cos(s))*sin(-pi/2),sin(s)),0,2*pi,G,3,lift=.1)
fig(4,'roll','The red edges meet and make a tube. Then the green edges meet and make a torus.',[s1,s2,s3],w=12,h=3.6,ws=.05)
