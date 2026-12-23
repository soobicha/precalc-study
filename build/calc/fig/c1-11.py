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
