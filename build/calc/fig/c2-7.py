f=lambda x:.25*x*x+.4; g=lambda x:.5*x+.6; s=lambda x:f(x)+g(x)
z=lambda t:P((-.4,3.7),(-.3,6),t,step=1,ystep=1)
fig(1,'idea','Heights add: $1.4+1.6=3$. Slopes add too: $1+0.5=1.5$.',[z('$f$: slope 1 at 2').f(f,B,a=0,b=3.5).tan(f,2,R,half=.9).pt(2,f(2)).txt(2.2,1.0,'height 1.4',ha='left',fs=12),z('$g$: slope 0.5').f(g,G,a=0,b=3.5).tan(g,2,R,half=.9).pt(2,g(2)).txt(2.2,1.2,'height 1.6',ha='left',fs=12),z('$f+g$: slope 1.5').f(s,K,a=0,b=3.5).tan(s,2,R,half=.9).pt(2,s(2)).txt(2.25,2.7,'height 3',ha='left',fs=12)],h=4)
u=lambda x:.5*x*x+.5
fig(2,'shift','Adding 2 lifts the graph. The slope at $x=1$ is 1 on both copies.',[P((-1.8,3.2),(-.4,7),step=1,ystep=1).f(u,B).f(lambda x:u(x)+2,G).tan(u,1,R,half=.9).tan(lambda x:u(x)+2,1,R,half=.9).pt(1,1).pt(1,3).arr((-1.2,u(-1.2)+.1),(-1.2,u(-1.2)+1.9),D).txt(-1.12,2.2,'$+2$',ha='left').txt(2.2,2.6,'$y=f(x)$',c=B,ha='left').txt(1.35,5.1,'$y=f(x)+2$',c=G,ha='right')],w=6.2,h=4)
v=lambda x:.35*x*x
fig(3,'multiple','Twice the height, twice the slope: at $x=2$ the slopes are 1.4 and 2.8.',[P((-.4,3.9),(-.8,7),step=1,ystep=1).f(v,B,a=0,b=3.7).f(lambda x:2*v(x),G,a=0,b=3.1).tan(v,2,R,half=1).tan(lambda x:2*v(x),2,R,half=.85).pt(2,1.4).pt(2,2.8).dash((2,0),(2,2.8)).txt(3.3,3.1,'$y=f(x)$',c=B,ha='left').txt(2.75,6.4,'$y=2f(x)$',c=G,ha='right')],w=6.2,h=4)
fig(4,'table','For $H\\,\'(2)=2f\\,\'(2)-4g\\,\'(2)$ you need only the two green columns.',[table([['$x$','$f(x)$','$g(x)$',"$f'(x)$","$g'(x)$"],['2','9','−4','5','−3']],hl={(1,3):G,(1,4):G,(0,3):G,(0,4):G,(1,1):'#bbbbbb',(1,2):'#bbbbbb',(0,1):'#bbbbbb',(0,2):'#bbbbbb'},fs=17).seg((1.15,.15),(1.85,1.85),R,1.6).seg((2.15,.15),(2.85,1.85),R,1.6)],w=6.6,h=1.7)
p=P((0,10),(0,5),axes=False)
for i,(a,b,c) in enumerate((('$\\frac{d}{dx}(9)+\\frac{d}{dx}(4x)$','$\\frac{d}{dx}(9)-\\frac{d}{dx}(4x)$',R),('$0+\\frac{d}{dx}(4x)$','$0-\\frac{d}{dx}(4x)$',K),('$4\\cdot 1$','$-4\\cdot 1$',K),('$4$','$-4$',K))):
    y=3.7-i*.95; p.txt(.2,y,f'Step {i+1}',c=D,ha='left',fs=12).txt(1.6,y,'='+a if 0 else '$=$ '+a,c=c,ha='left',fs=15).txt(6.1,y,'$=$ '+b,c=G if i==0 else K,ha='left',fs=15)
p.txt(1.6,4.65,'wrong work for $\\frac{d}{dx}(9-4x)$',ha='left',fs=12.5,c=D).txt(6.1,4.65,'correct work',ha='left',fs=12.5,c=D).seg((5.6,.3),(5.6,4.9),D,1)
fig(5,'errors','Only step 1 is a mistake: plus instead of minus. The later steps follow correctly from it, but the result is wrong.',[p],w=8.4,h=3.6)
_a=P((-1.4,7.6),(-.6,6),'',step=1,ystep=1).f(lambda x:abs(x-2)+1,B,a=-1.2,b=6.8,n=1601).pt(2,1,'(2, 1)',dx=-14,dy=-22).pt(6,5,'',c=G).dash((6,0),(6,5),K).txt(1.6,2.6,'slope −1',c=R,fs=13).txt(3.3,3.3,'slope 1',c=G,fs=13)
fig(0,'absgraph',r'$g(x)=|x-2|+1$. The place 6 lies on the right arm.',[_a],w=6,h=4)
