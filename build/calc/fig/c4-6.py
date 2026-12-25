from math import *
p=P((0,17),(0,4.8),'from far away',step=3,ystep=1).f(sqrt,B,0,16.5,lw=2.8).tan(sqrt,9,R,half=6.5).pt(9,3,None,c=K).rect(8.2,2.78,2.0,.5,'none' if False else 'white',D)
p=P((0,17),(0,4.8),'from far away',step=3,ystep=1).f(sqrt,B,0,16.5,lw=2.8).tan(sqrt,9,R,half=6.5).pt(9,3,'$(9,3)$',c=K,dy=-16,dx=4,ha='left').txt(1.6,3.6,'tangent line\nat 9',c=R,ha='left',fs=13)
q=P((8.9,9.5),(2.98,3.09),'close to 9',xt=[(9,'9'),(9.3,'9.3')],yt=[(3,'3'),(3.05,'3.05')]).f(sqrt,B,8.9,9.48,lw=2.8).tan(sqrt,9,R,half=.46).pt(9,3,None,c=K).dash((9.3,2.98),(9.3,3.05)).dash((8.9,3.05),(9.3,3.05)).pt(9.3,3.05,None,c=R).txt(9.05,3.075,'line: 3.05\ncurve: 3.0496',c=R,ha='left',fs=13)
fig(1,'idea','From far away the tangent line leaves the curve. Close to 9 you cannot tell them apart.',[p,q],w=9.4,h=3.8,cols=2)
f=lambda x:3.4-.42*(x-2.4)**2; g=lambda x:.8+.42*(x-2.4)**2
def s(F,t,c,w,y): 
    a=P((0,5),(0,4.6),t,xt=[(1.7,'$a$')],yt=[]).f(F,B,.2,4.5,lw=2.8); S=(F(1.7001)-F(1.7))/.0001; a.seg((.2,F(1.7)-1.5*S),(4.5,F(1.7)+2.8*S),R,2.2).pt(1.7,F(1.7),None,c=K).txt(2.5,y,w,c=c,fs=13); return a
fig(2,'sides','Which side of the curve the line lies on depends on how the curve bends.',[s(f,'bends downward',R,'line above:\ntoo large',1.0),s(g,'bends upward',R,'line below:\ntoo small',3.4)],w=8.8,h=3.6,cols=2)
r=P((-3.4,3.7),(-6.3,1.4),None,xt=[(1,'1'),(3,'3')],ystep=1).f(lambda x:2/(x-3),B,-3.3,2.67,lw=2.8).f(lambda x:-x/2-.5,R,-3.2,3.5,lw=2.2).pt(1,-1,'$(1,-1)$',c=K,dx=-4,dy=-20,ha='right').dash((3,-6.3),(3,1.4)).txt(-3.1,-2.6,'$L(x)=-\\frac{1}{2}x-\\frac{1}{2}$',c=R,ha='left',fs=16).txt(-2.2,-4.7,'$y=\\frac{2}{x-3}$',c=B,fs=17)
fig(0,'rational','The line is good near 1 and useless near 3.',[r],w=6.6,h=4.2)
k=lambda x:sqrt(x*x+.0001)
a=P((-1.05,1.05),(-.12,1.12),'from far away',step=.5,ystep=.5).f(k,B,-1,1,lw=2.8,n=801)
b=P((-.021,.021),(-.002,.0236),'near 0, 50 times larger',xt=[(-.02,'−0.02'),(-.01,'−0.01'),(.01,'0.01'),(.02,'0.02')],yt=[(.02,'0.02')]).f(k,B,-.02,.02,lw=2.8).f(abs,D,-.02,.02,lw=1.2).pt(0,.01,'0.01',c=R,dx=9,dy=-16,ha='left').seg((-.006,.01),(.006,.01),R,2.2)
fig(0,'soft','It looked like a corner. Close up it is a smooth curve with a level tangent.',[a,b],w=9.2,h=3.7)
z=lambda f,t,L,y,c:P((-1.3,1.45),y,t,step=1,ystep=1).f(f,c,-.8 if 'ln' in t else -1.25,1.3,lw=2.8).f(L,R,-1.2,1.3,lw=2)
e1=z(lambda x:e**x,'$e^x$ and $1+x$',lambda x:1+x,(-.6,3.6),B).pt(0,1,None,c=K); e2=z(sin,'sin $x$ and $x$',lambda x:x,(-1.5,1.6),B).pt(0,0,None,c=K); e3=z(lambda x:log(1+x),'ln$(1+x)$ and $x$',lambda x:x,(-1.7,1.6),B).pt(0,0,None,c=K)
fig(0,'zero','Three curves and their tangent lines at 0. Near 0 you may use the line.',[e1,e2,e3],w=10.4,h=3.8,cols=3)
