def b(t,l=3,r=3,dot=3,lo=1,ro=1):
    q=P((-.5,4.5),(-.8,5.2),t,step=1,ystep=1).f(lambda x:l+.5*(x-2),B,b=2).f(lambda x:r-.5*(x-2),B,a=2).dash((2,0),(2,5.2))
    if lo:q.hole(2,l,c=B)
    if ro:q.hole(2,r,c=B)
    if dot is not None:q.pt(2,dot,c=R)
    return q
fig(1,'fit','Left piece, right piece and dot at $x=2$. Only in (a) all three have the same height, so only (a) is continuous there.',
 [b('(a) continuous',lo=0,ro=0),b('(b) dot at 1',dot=1),b('(c) no dot',dot=None),b('(d) jump',r=1,dot=1,ro=0)],w=13,h=3.6)
Y,N='yes','no'
rows=[['point','both one-sided\nlimits exist','the limit\nexists','$f$ is\ndefined','continuous'],['continuous',Y,Y,Y,Y],['hole, no dot',Y,Y,N,N],['hole, dot elsewhere',Y,Y,Y,N],['jump, with a dot',Y,N,Y,N],['jump, no dot',Y,N,N,N],['asymptote, no dot',N,N,N,N]]
fig(2,'stairs','Six kinds of points and what is true at each. “Continuous” needs all the others. “Defined” is independent of the limits.',[table(rows,hl={(i,j):(G if rows[i][j]==Y else R) for i in range(1,7) for j in range(1,5)},fs=13)],w=9.6,h=4.3)
q=lambda c,t:P((-.8,5.4),(-2.5,16),t,step=1,ystep=2).f(lambda x:x*x-1,B,b=3).f(lambda x:2*x+c,R,a=3).dash((3,0),(3,8+0*c))
fig(3,'pieces','The border $x=3$. (a) Both rules give 8. (b) The rules give 8 and 10.',[q(2,'(a) $2x+2$ on the right').pt(3,8,'(3, 8)',c=K,dx=-10,dy=9),q(4,'(b) $2x+4$ on the right').pt(3,8,'(3, 8)',c=B,dx=10,dy=-9).hole(3,10,'(3, 10)',c=R,dx=-10,dy=9)],h=4.2)
fig(0,'one-side','Only the right side has a limit, $-3$. The left side is unbounded, and no dot belongs to $x=6$: none of the four statements is true.',
 [P((-.6,11.4),(-5.4,8.6),step=2,ystep=2,grid=True).f(lambda x:.6+3/(6-x),B,a=.1,b=5.63).f(lambda x:-3-.5*np.sin((x-6)*1.1),B,a=6.1,b=11).hole(6,-3,c=B).dash((6,-5.4),(6,8.6),R)],w=7.4,h=4.2)
fig(0,'written','The two rules meet at $(-1,\\ 3)$. Dashed: the parts of the rules that are not used.',
 [P((-4,2.6),(-6.2,8.8),step=1,ystep=2).f(lambda x:4-x*x,B,a=-3.15,b=-1).f(lambda x:4-x*x,B,a=-1,b=2.3,lw=1.1,ls='--').f(lambda x:2*x+5,R,a=-1,b=1.8).f(lambda x:2*x+5,R,a=-3.9,b=-1,lw=1.1,ls='--').pt(-1,3,'(−1, 3)',c=K,dx=-58,dy=6)],w=7,h=4.4)
fig(0,'tip','$g(x)=3^{x-2}$ up to 2, then $3^{2-x}$. A sharp tip, but no break.',
 [P((-.6,5),(-.3,1.45),step=1,ystep=.5).f(lambda x:3**(x-2),B,a=-.5,b=2).f(lambda x:3**(2-x),R,a=2,b=4.8).pt(2,1,'(2, 1)',c=K,dx=10,dy=6)],w=7,h=3.6)
fig(0,'fourpts','Four places to check: $-5$, $-1$, 3 and 6.',
 [P((-8.4,8.6),(-3.2,5.6),step=1,ystep=1,grid=True).f(lambda x:4-.28*(x+5)**2,B,a=-8,b=-5).seg((-4.93,.95),(-1,-2),B).seg((-1,-2),(3,2),B).f(lambda x:2+(x-3)/3+.12*np.sin((x-3)*np.pi/3)*3,B,a=3,b=6).f(lambda x:3-.25*(x-6)**2,B,a=6,b=8.3).pt(-5,4,c=B).hole(-5,1,c=B).hole(3,2,c=B).hole(6,3,c=B).pt(6,-2,c=B)],w=8.4,h=4.5)
