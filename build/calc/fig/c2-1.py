f=lambda x:.22*x**2+.6
fig(1,'idea','Two lines through $P$. The secant (red) also goes through $Q$. When $Q$ slides down the curve to $P$, the secant turns into the tangent (blue).',
 [P((-.3,6),(-.8,8.6),nox=True,noy=True).f(f,K,a=0,b=5.9).pt(2,f(2),'$P$',dx=-6,dy=14).pt(5,f(5),'$Q$',c=R,dx=-10,dy=10).seg((.9,f(2)-1.1*1.54),(5.7,f(2)+3.7*1.54),R).seg((.3,f(2)-1.7*.88),(5.6,f(2)+3.6*.88),B).txt(4.2,6.9,'secant',c=R,ha='right').txt(5.1,3.15,'tangent at $P$',c=B)],w=6.8,h=4.2)
s=lambda t:.5*t*t
fig(2,'secant','The average rate of change on $[2,6]$ is the slope of the secant line: $\\frac{16}{4}=4$ meters per second.',
 [P((-.5,7.4),(-2,25),step=1,ystep=5,xl='t',yl='s').f(s,K,a=0,b=7).seg((1.4,-.4),(6.9,21.6),R).pt(2,2,'(2, 2)',dx=-8,dy=10).pt(6,18,'(6, 18)',dx=-10,dy=8).arr((2,2),(6,2),B).arr((6,2),(6,18),G).txt(4.6,3.1,'$\\Delta t=4$',c=B).txt(6.15,9.5,'$\\Delta s=16$',c=G,ha='left')],w=6.8,h=4.4)
def q(t,a,m): return P((1,7.4),(-3,26),t,step=1,ystep=5,xl='t',yl='s').f(s,K,a=1,b=7.1).seg((a-.6,s(a)-.6*m),(7,18+m),R).pt(a,s(a),c=R).pt(6,18)
fig(3,'three','The left point moves toward $t=6$. The slopes of the secants, 4, 5 and 5.75, head for 6, the slope of the tangent.',
 [q('(a) from $t=2$: slope 4',2,4),q('(b) from $t=4$: slope 5',4,5),q('(c) from $t=5.5$: slope 5.75',5.5,5.75)],h=4)
w=lambda x:2+4/np.pi*np.sin(np.pi*x/4)*1.0*2/1
w=lambda x:4+8/np.pi*np.sin(np.pi*x/4)
fig(4,'read','The slope of the curve at four places. Rising: positive. Level: 0. Falling: negative.',
 [P((-1.6,7.6),(-.6,7.8),step=1,ystep=1,grid=True).f(w,K,a=-1.4,b=7.4).tan(w,0,R,half=1.1).tan(w,2,G,half=1.2).tan(w,4,B,half=1.1).tan(w,6,G,half=1.2).pt(0,4).pt(2,w(2)).pt(4,4).pt(6,w(6)).txt(1.35,4.3,'slope 2',c=R,ha='left',bg=True).txt(2,7.2,'slope 0',c=G,bg=True).txt(4.6,4.6,'slope −2',c=B,ha='left',bg=True).txt(6,.75,'slope 0',c=G,bg=True)],w=7.4,h=4.4)
c=lambda x:(x-2)*2+1+.45*(x-2)**2
fig(5,'tangent','The tangent line at (2, 1) also passes through (5, 7). Its slope, $\\frac{7-1}{5-2}=2$, is $f\'(2)$.',
 [P((-1.5,6.4),(-4,9.4),step=1,ystep=2).f(c,K,a=-1.4,b=4.6).seg((-.3,-3.6),(6,9),R).pt(2,1,'(2, 1)',dx=10,dy=-9).pt(5,7,'(5, 7)',c=R,dx=10,dy=-8).txt(3.05,6.6,'$y=f(x)$',ha='right')],w=6.6,h=4.4)
_s=lambda t:400*(.6*(t/50)+1.2*(t/50)**2-.8*(t/50)**3)
_a=P((-3,56),(-25,440),'',step=10,ystep=100,xl='t (s)',yl='d (m)').f(_s,B,a=0,b=50).dash((0,0),(50,400),R).f(lambda t:200+9.6*(t-25),G,a=16,b=34).pt(25,200,'',c=K).pt(50,400,'(50, 400)',dx=-66,dy=4).txt(12,170,'slope 8',c=R).txt(37.5,245,'slope 9.6',c=G)
fig(0,'runner','The dashed line is the average, 8 meters per second. The curve is flatter, steeper, flatter.',[_a],w=6,h=4.2)
_h=lambda x:1+4*(1-((x-1)/4)**2)*1.0
_c=lambda x:5-2*(x-1)**2/8
_b=P((-.6,7.4),(-1.4,6.4),'',step=1,ystep=1).f(lambda x:5-(x-1)**2/4,B,a=-.4,b=5.9).f(lambda x:0*x+5,R,a=-.3,b=2.5).f(lambda x:1-2*(x-5),G,a=4.2,b=6.1).pt(1,5,'(1, 5)',dx=8,dy=-20).pt(5,1,'(5, 1)',dx=9,dy=3).txt(3.35,5.3,'slope 0',c=R).txt(3.85,.75,'slope −2',c=G)
fig(0,'height-slope','High and flat at the left point, low and steep at the right one.',[_b],w=5.4,h=4.2)
_L=[]
for _m,_t in [(2,'slope 2'),(1,'slope 1'),(.5,r'slope $\frac{1}{2}$'),(.1,'slope 0.1'),(-.5,r'slope $-\frac{1}{2}$'),(-2,'slope −2')]:
    _x=min(2,2/abs(_m)); _q=P((-2.1,2.1),(-2.1,2.1),_t,axes=False)
    for _k in range(-2,3): _q.seg((_k,-2),(_k,2),'#c9ccd2',1).seg((-2,_k),(2,_k),'#c9ccd2',1)
    _L.append(_q.f(lambda x,m=_m:m*x,B,a=-_x,b=_x,lw=2.6).pt(0,0,''))
fig(0,'steep','Six slopes to remember. Slope 1 is the diagonal of the squares.',_L,w=10.8,h=1.9)
