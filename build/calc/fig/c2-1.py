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
