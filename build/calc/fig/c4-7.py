from math import *
f=lambda x:1.5*(x-1)+.35*(x-1)**2; g=lambda x:.6*(x-1)-.12*(x-1)**2
p=P((0,4.2),(-1.2,5.6),None,xt=[(1,'$a$')],yt=[]).f(f,B,.3,3.6,lw=2.8).f(g,G,.3,3.9,lw=2.8).tan(f,1,B,half=1.9).tan(g,1,G,half=2.1).pt(1,0,None,c=K).seg((2,0),(2,f(2)),B,2,':').seg((2,0),(2,g(2)),G,3.4).txt(3.05,4.9,'$f$',c=B,fs=18).txt(3.75,1.05,'$g$',c=G,fs=18).txt(.25,4.6,"$\\frac{f(x)}{g(x)}\\ \\approx\\ \\frac{f'(a)}{g'(a)}$",ha='left',fs=22)
fig(1,'idea','Both functions are 0 at $a$. Close to $a$ only the slopes count.',[p],w=7,h=4.2)
q=P((0,17),(0,7),axes=False)
def bx(x,y,w,t,c,f_,fs=13.5,h_=1.35): q.rect(x-w/2,y-h_/2,w,h_,f_,c).txt(x,y,t,c=c,fs=fs)
bx(8.5,6.1,6.6,'put the number in',K,'#ececec',15)
for x,t,c,f_,r in((2.7,'a number',G,'#e4f2e4','done'),(8.5,'$\\frac{0}{0}$  or  $\\frac{\\infty}{\\infty}$',B,'#e3edf8',"differentiate top\nand bottom"),(14.3,'number over 0',R,'#fbe6e2','no limit, or\n$+\\infty$ or $-\\infty$')): q.arr((8.5+(x-8.5)*.4,5.35),(x,4.35),c,2); bx(x,3.6,4.9,t,c,f_,17 if x==8.5 else 14); q.arr((x,2.85),(x,2.0),c,2); bx(x,1.2,4.9,r,c,'white',13.5,1.5)
q.arr((11.0,1.2),(11.55,1.2),B,0.1) if False else q.seg((10.98,1.2),(11.45,1.2),B,2).seg((11.45,1.2),(11.45,5.0),B,2).arr((11.45,5.0),(10.2,5.4),B,2).txt(11.62,2.45,'test\nagain',c=B,ha='left',fs=11.5)
fig(2,'test','Test before the first round and after every round.',[q],w=8.8,h=4)
r=P((0,6.8),(0,62),None,step=1,ystep=20).f(exp,R,0,4.12,lw=2.8).f(lambda x:x*x,O,0,6.3,lw=2.8).f(sqrt,G,0,6.3,lw=2.8).f(log,B,1,6.3,lw=2.8).txt(3.55,50,'$e^x$',c=R,fs=19).txt(5.7,42,'$x^2$',c=O,fs=18).txt(5.2,7.2,'$\\sqrt{x}$ and $\\ln x$: near the axis',c=G,fs=11)
s=P((0,105),(0,11.5),None,step=20,ystep=2).f(sqrt,G,0,100,lw=2.8,n=900).f(log,B,1,100,lw=2.8).txt(66,9.4,'$\\sqrt{x}$',c=G,fs=18).txt(72,3.2,'$\\ln x$',c=B,fs=18)
fig(3,'race','Left: $e^x$ beats every power. Right: even the root beats $\\ln x$.',[r,s],w=9.4,h=3.8,cols=2)
