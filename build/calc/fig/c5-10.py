from math import *
f=lambda x:x**3/6-2*x; d=lambda x:x*x/2-2
a=P((-4,4),(-3.4,3.4),None,step=2,ystep=2,yl='f').f(f,B,-3.85,3.85,lw=3).pt(-2,f(-2),'maximum',c=R,dx=0,dy=11,ha='center').pt(2,f(2),'minimum',c=G,dx=0,dy=-12,ha='center').pt(0,0,'inflection point',c=O,dx=9,dy=9).dash((-2,-3.4),(-2,f(-2)),R).dash((0,-3.4),(0,0),O).dash((2,-3.4),(2,f(2)),G)
b=P((-4,4),(-3,5),None,step=2,ystep=2,yl="f'").f(d,B,-3.7,3.7,lw=3).pt(-2,0,None,c=R).pt(2,0,None,c=G).pt(0,-2,'lowest',c=O,dx=9,dy=-7).dash((-2,-3),(-2,5),R).dash((0,-3),(0,5),O).dash((2,-3),(2,5),G)
c=P((-4,4),(-3.4,3.4),None,step=2,ystep=2,yl="f''").f(lambda x:x,B,-3.3,3.3,lw=3).pt(0,0,'crosses',c=O,dx=10,dy=-9).dash((-2,-3.4),(-2,3.4),R).dash((0,-3.4),(0,3.4),O).dash((2,-3.4),(2,3.4),G).pt(-2,-2,'negative: cap',c=R,dx=-9,dy=6,ha='right').pt(2,2,'positive: cup',c=G,dx=9,dy=-7)
fig(1,'idea',"One $x$, three heights. A turning point of one graph is a zero of the next.",[a,b,c],w=6.2,h=8.6,cols=1,hs=.36)
g=lambda x:.42*(x-2)*(x-6)
p=P((0,8.6),(-2.4,5.6),None,step=1,ystep=1,yl="f'").f(g,G,.02,2,lw=3).f(g,R,2,6,lw=3).f(g,G,6,8,lw=3).area(g,.02,2,G).area(g,2,6,R).area(g,6,8,G).pt(2,0,None).pt(6,0,None).pt(4,g(4),'lowest',c=O,dx=0,dy=-13,ha='center').txt(.65,.75,'+',c=G,fs=22).txt(4,-.8,'−',c=R,fs=22).txt(7.45,.75,'+',c=G,fs=22).txt(1.3,4.3,"$f$ goes up",c=G,fs=13.5,ha='left').txt(4,1.2,"$f$ goes down",c=R,fs=13.5).txt(5.75,3.4,"$f$ goes up",c=G,fs=13.5)
fig(2,'prime',"This is the graph of $f'$. Ask: above or below the axis?",[p],w=6.8,h=3.9)
u=P((0,6),(0,5),"$f$",xt=[(3,'$c$')],yt=[],yl='f').f(lambda x:1.2+.4*(x-3)**2,B,.2,5.8,lw=3).pt(3,1.2,None,c=G)
v=P((0,6),(-2.6,2.6),"$f'$",xt=[(3,'$c$')],yt=[],yl="f'").f(lambda x:.8*(x-3),R,.2,3,lw=3).f(lambda x:.8*(x-3),G,3,5.8,lw=3).pt(3,0,None).txt(1.2,-.6,'below',c=R,fs=13).txt(4.1,1.7,'above',c=G,fs=13)
fig(3,'justify',"“$f'$ crosses the axis from below to above at $c$” is a complete reason for the minimum.",[u,v],w=8.8,h=3.4)
h=lambda x:.055*(x-1)*(x-3.6)**2*(x-6.6)*-1
w=P((0,8),(-2.6,2.6),None,xt=[],yt=[],yl="f''").f(h,B,.28,7.35,lw=3).pt(1,0,'A',c=O,dx=-9,dy=11,ha='right',fs=16).pt(3.6,0,'B',c=D,dx=0,dy=-15,ha='center',fs=16).pt(6.6,0,'C',c=O,dx=9,dy=12,fs=16).txt(1.0,-2.1,'crosses',c=O,fs=13,ha='left').txt(3.6,-1.35,'only touches',c=D,fs=13).txt(6.2,-1.35,'crosses',c=O,fs=13)
fig(4,'second',"The graph of $f''$. $f$ has inflection points at A and C, but not at B.",[w],w=6.8,h=3.5)
s=dict(step=2,ystep=2)
fig(5,'puzzle',"Which graph is $f$, which is $f'$, which is $f''$?",[P((-4,4),(-3.4,5),'A',**s).f(d,B,-3.7,3.7,lw=3),P((-4,4),(-3.4,3.4),'B',**s).f(lambda x:x,B,-3.3,3.3,lw=3),P((-4,4),(-3.4,3.4),'C',**s).f(f,B,-3.85,3.85,lw=3)],w=10.6,h=3.4,cols=3)
def gp(t,fn): return P((-2,4),(-6,6),t,step=1,ystep=2).f(fn,B,-2,.97,lw=3,n=1200).f(fn,B,1.03,4,lw=3,n=1200).dash((1,-6),(1,6),O)
fig(6,'asymptote','Three graphs with an asymptote. The signs tell which one is the derivative of which.',[gp('1',lambda x:-1/(x-1)**2),gp('2',lambda x:1/(x-1)),gp('3',lambda x:2/(x-1)**3)],w=10.6,h=3.4,cols=3)

F=lambda x:x**5/20+x**4/4-2*x*x+x; F1=lambda x:x**4/4+x**3-4*x+1; F2=lambda x:(x-1)*(x+2)**2
a=P((-3.8,3),(-11,5),None,step=1,ystep=2,yl='f').f(F,R,-3.1,1,lw=3).f(F,G,1,2.6,lw=3).pt(1,F(1),None,c=O).txt(1.5,-4.6,'bend changes',c=O,fs=13)
b=P((-3.8,3),(-3,9),None,step=1,ystep=2,yl="f'").f(F1,B,-3.35,2.35,lw=3).pt(1,F1(1),'valley',c=O,dx=0,dy=-18,ha='center').pt(-2,F1(-2),None,c=D).txt(-1.95,2.2,'level, but\nstill falling',c=D,fs=13)
c=P((-3.8,3),(-8,9),None,step=1,ystep=2,yl="f''").f(F2,B,-3.3,1.6,lw=3).pt(1,0,None,c=O).txt(1.25,-2.9,'crosses',c=O,fs=13,ha='left').pt(-2,0,'touches',c=D,dx=0,dy=9,ha='center')
fig(0,'three',"The inflection point at 1 in all three graphs. At $-2$ $f''$ only touches the axis.",[a,b,c],w=11.6,h=3.7,cols=3)
def bars(t,v,y,st,c,k0): 
    q=P((.3,9),y,t,xt=[(i,str(i)) for i in range(1,9)],ystep=st,xl='',yl=None) if False else P((.3,9),y,t,step=1,ystep=st)
    for i,h_ in enumerate(v): q.rect(k0+i-.36,min(0,h_),.72,abs(h_),fc=(R if h_<0 else c),ec='none')
    return q
fig(0,'dash',"Total, new cases, change of the new cases: $f$, $f'$ and $f''$ for one outbreak.",[bars('all cases',[40,60,100,170,260,330,370,390],(0,440),100,B,1),bars('new this week',[20,40,70,90,70,40,20],(0,105),20,G,2),bars('change of the new cases',[20,30,20,-20,-30,-20],(-38,38),10,G,3)],w=11.8,h=3.5,cols=3)
