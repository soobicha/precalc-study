from numpy import *
def box(t,a,b,rows,c):
    p=P((0,10),(0,4.4),t,axes=False).rect(3.4,.9,3.2,2.2,fc='#eef3f8',ec=B,lw=1.8).txt(5,2,rows,c=B,fs=15).arr((1.9,2),(3.35,2),K).arr((6.65,2),(8.1,2),K).txt(.9,2,a,c=R,fs=16).txt(9.15,2,b,c=G,fs=16); return p
fig(1,'machines','A function takes an input and returns one output. Both can be a single number or a list of numbers.',[box('1 number in, 1 number out','$3$','$9$','$x^2$',B),box('2 in, 1 out','$(3,2)$','$11$','$x^2+y$',B),box('1 in, 2 out','$0$','$(1,0)$','$(\\cos t,\\sin t)$',B),box('2 in, 2 out','$(3,2)$','$(-2,3)$','$(-y,x)$',B)],cols=2,w=10.6,h=4.6,hs=.25)
a=P((-.5,5),(-1,3),'two separate numbers',axes=False).arr((-.3,2),(4.9,2),K,1.4).arr((-.3,0),(4.9,0),K,1.4)
for i in range(5): a.seg((i,1.93),(i,2.07),K,1.2).txt(i,1.72,str(i),fs=12).seg((i,-.07),(i,.07),K,1.2).txt(i,-.28,str(i),fs=12)
a.pt(3,2,'$x=3$',c=R,dy=16,dx=-4).pt(2,0,'$y=2$',c=G,dy=16,dx=-4)
b=P((-.5,4.6),(-.5,3.6),'one point',step=1,ystep=1,grid=True,eq=True).seg((0,0),(3,0),R,3).seg((3,0),(3,2),G,3).pt(3,2,'(3, 2)')
fig(2,'point','The pair of numbers 3 and 2 is one point in the plane.',[a,b],w=10.6,h=3.9)
s1=S3((-2,2),(-2,2),(0,8),'graph',ticks=False).surf(lambda x,y:x*x+y*y,n=24)
s2=cmap(P((-3,3),(-3,3),'contour map',eq=True,xt=[],yt=[]),lambda x,y:x*x+y*y,[1,2,4,6,8],fs=10)
s3=P((-6,7),(-6,6),'parametric curve',eq=True,xt=[],yt=[]).par(lambda t:t*cos(t),lambda t:t*sin(t),0,6.28,R,2.6)
s4=vfield(P((-3,3),(-3,3),'vector field',eq=True,xt=[],yt=[]),lambda x,y:(-y,x),n=7)
s5=gmap(gmap(P((-4,4),(-4,4),'transformation',eq=True,xt=[],yt=[]),x=(-1.5,1.5),y=(-1.5,1.5),n=6,c='#aaaaaa'),lambda x,y:(1.5*x-1.1*y,1.1*x+1.5*y),(-1.5,1.5),(-1.5,1.5),6,c=B)
fig(3,'five','Five ways to draw a function with several variables.',[s1,s2,s3,s4,s5],w=14,h=3.3,cols=5,ws=.12)
l=P((-2,2),(-1.2,1.2),'a number line: 2 directions',axes=False).arr((-1.9,0),(1.95,0),K,1.2).arr((0,.12),(.9,.12),R,2.6).arr((0,.12),(-.9,.12),R,2.6).pt(0,0,None)
r=P((-1.4,1.4),(-1.2,1.2),'the plane: every direction',eq=True,axes=False)
for i in range(8): r.arr((0,0),(cos(i*pi/4),sin(i*pi/4)),R,2.2)
r.pt(0,0,None); fig(4,'directions','A small step of the input. On the line there are two directions, in the plane infinitely many.',[l,r],w=9.6,h=3.4)
