from math import *
p=P((0,17),(0,4.8),'from far away',step=3,ystep=1).f(sqrt,B,0,16.5,lw=2.8).tan(sqrt,9,R,half=6.5).pt(9,3,None,c=K).rect(8.2,2.78,2.0,.5,'none' if False else 'white',D)
p=P((0,17),(0,4.8),'from far away',step=3,ystep=1).f(sqrt,B,0,16.5,lw=2.8).tan(sqrt,9,R,half=6.5).pt(9,3,'$(9,3)$',c=K,dy=-16,dx=4,ha='left').txt(1.6,3.6,'tangent line\nat 9',c=R,ha='left',fs=13)
q=P((8.9,9.5),(2.98,3.09),'close to 9',xt=[(9,'9'),(9.3,'9.3')],yt=[(3,'3'),(3.05,'3.05')]).f(sqrt,B,8.9,9.48,lw=2.8).tan(sqrt,9,R,half=.46).pt(9,3,None,c=K).dash((9.3,2.98),(9.3,3.05)).dash((8.9,3.05),(9.3,3.05)).pt(9.3,3.05,None,c=R).txt(9.05,3.075,'line: 3.05\ncurve: 3.0496',c=R,ha='left',fs=13)
fig(1,'idea','From far away the tangent line leaves the curve. Close to 9 you cannot tell them apart.',[p,q],w=9.4,h=3.8,cols=2)
f=lambda x:3.4-.42*(x-2.4)**2; g=lambda x:.8+.42*(x-2.4)**2
def s(F,t,c,w,y): 
    a=P((0,5),(0,4.6),t,xt=[(1.7,'$a$')],yt=[]).f(F,B,.2,4.5,lw=2.8); S=(F(1.7001)-F(1.7))/.0001; a.seg((.2,F(1.7)-1.5*S),(4.5,F(1.7)+2.8*S),R,2.2).pt(1.7,F(1.7),None,c=K).txt(2.5,y,w,c=c,fs=13); return a
fig(2,'sides','Which side of the curve the line lies on depends on how the curve bends.',[s(f,'bends downward',R,'line above:\ntoo large',1.0),s(g,'bends upward',R,'line below:\ntoo small',3.4)],w=8.8,h=3.6,cols=2)
r=P((-5.5,1.6),(-4.4,1),None,xt=[(1,'1')],ystep=1).f(lambda x:1/(x-1),B,-5.4,.78,lw=2.8).f(lambda x:-x/4-.75,R,-5.3,1.4,lw=2.2).pt(-1,-.5,'$(-1,-\\frac{1}{2})$',c=K,dx=-4,dy=-22,ha='right').dash((1,-4.4),(1,1)).txt(-5.1,-2.6,'$L(x)=-\\frac{1}{4}x-\\frac{3}{4}$',c=R,ha='left',fs=16).txt(-1.55,-3.4,'$y=\\frac{1}{x-1}$',c=B,fs=17)
fig(3,'rational','The line is good near −1 and useless near 1.',[r],w=6.6,h=4)
