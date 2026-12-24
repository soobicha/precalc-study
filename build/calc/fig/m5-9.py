from numpy import *
f=lambda x,y:2+.3*x-.35*x*x-.25*y*y+.2*y; X=lambda t:1.2*cos(t); Y=lambda t:1.0*sin(t)+.12*cos(2*t)
s=S3((-1.6,1.6),(-1.6,1.6),(0,2.6),None,ticks=False,view=(-52,22),scale=(1,1,.95)).psurf(lambda r,t:(r*X(t),r*Y(t),f(r*X(t),r*Y(t))),(0,1),(0,2*pi),c='#9cc3e6',n=(14,54),al=.9).face3([(X(t),Y(t),0) for t in linspace(0,2*pi,70)],fc='#f6d7b6',ec=None,al=.8).cur(lambda t:(X(t),Y(t),f(X(t),Y(t))),0,2*pi,R,3.4,lift=.15).cur(lambda t:(X(t),Y(t),0),0,2*pi,O,3.4,lift=.15)
for t in(.2,1.8,3.4,4.9): s.arr3((X(t),Y(t),f(X(t),Y(t))-.1),(X(t),Y(t),.12),D,1.6,lift=.1)
s.t3(0,0,2.05,'$S$',fs=19).t3(X(5.6)+.3,Y(5.6)-.1,f(X(5.6),Y(5.6)),'$C$',c=R,fs=19).t3(X(5.6)+.32,Y(5.6)-.1,.02,'$C_1$',c=O,fs=19).t3(0,0,0,'$R$',fs=19)
fig(1,'plan','Everything is pressed down to the floor.',[s],w=6,h=5.2)
