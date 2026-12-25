fig(1,'three','Substitute $x=2$: (a) $\\frac34$, a number, so that is the limit. (b) $\\frac30$: no limit. (c) $\\frac00$: not decided yet, and the limit turns out to be 3.',
 [P((-.4,4.4),(-.4,1.6),'(a) $\\frac{x+1}{x+2}$',step=1,ystep=.5).f(lambda x:(x+1)/(x+2),B).pt(2,.75,'(2, 0.75)',c=B,dx=4,dy=-15),P((-.4,4.4),(-14,14),'(b) $\\frac{x+1}{x-2}$',step=1,ystep=5).f(lambda x:(x+1)/(x-2),R,a=-.4,b=1.97).f(lambda x:(x+1)/(x-2),R,a=2.03,b=4.4).dash((2,-14),(2,14)),P((-.4,4.4),(-.6,5.6),'(c) $\\frac{x^2-x-2}{x-2}$',step=1,ystep=1).f(lambda x:x+1,G,a=-.4,b=1.9).f(lambda x:x+1,G,a=2.1,b=4.4).hole(2,3,c=G)],h=4)
f=lambda x:3*x*x-x+4
fig(2,'poly','A polynomial has no holes or jumps. The curve runs into the point $(-2, 18)$, so the limit is the value, 18.',
 [P((-3.4,2.6),(-3,36),step=1,ystep=10).f(f,B).pt(-2,18,'(−2, 18)',c=B,dx=10,dy=6).arr((-3.05,29.5),(-2.35,19.5),R,2.2).arr((-1.05,5.6),(-1.8,13.6),R,2.2)],h=4.2)
u=P((-1.45,1.5),(-1.35,1.4),'a point at angle $x$ is $(\\cos x,\\ \\sin x)$',eq=True,nox=True,noy=True)
u.par(np.cos,np.sin,0,2*np.pi,K,1.6)
for a,l,dx,dy,ha in((0,'(1, 0)',8,10,'left'),(np.pi/6,'$(\\frac{\\sqrt{3}}{2},\\frac{1}{2})$',12,-1,'left'),(np.pi/4,'$(\\frac{\\sqrt{2}}{2},\\frac{\\sqrt{2}}{2})$',14,10,'left'),(np.pi/3,'$(\\frac{1}{2},\\frac{\\sqrt{3}}{2})$',0,24,'left'),(np.pi/2,'(0, 1)',-8,10,'right'),(np.pi,'(−1, 0)',-6,10,'right')):
    u.seg((0,0),(np.cos(a),np.sin(a)),L,1.4).pt(np.cos(a),np.sin(a),l,c=B,dx=dx,dy=dy)
t=P((-1.75,5.1),(-5,5),'$y=\\tan x=\\frac{\\sin x}{\\cos x}$',xt=[(-np.pi/2,'$-\\frac{\\pi}{2}$'),(np.pi/2,'$\\frac{\\pi}{2}$'),(np.pi,'$\\pi$'),(3*np.pi/2,'$\\frac{3\\pi}{2}$')],ystep=2)
for a,b in((-np.pi/2,np.pi/2),(np.pi/2,3*np.pi/2)): t.f(np.tan,B,a=a+.05,b=b-.05)
for v in(-1,1,3): t.dash((v*np.pi/2,-5),(v*np.pi/2,5),R)
fig(3,'trig','Left: the values of sine and cosine to know by heart. Right: tangent has no limit where the cosine is 0 (red lines).',[u,t],h=4.8)
p=lambda c,t:P((-1.6,4.4),(-3.6,5.4),t,step=1,ystep=1).f(lambda x:x*x-1,B,a=-1.6,b=2,lw=2.4).f(lambda x:c-2*x,R,a=2,b=4.3,lw=2.4)
fig(4,'piece','The rule changes at $x=2$. (a) Both pieces reach height 3, so the limit is 3. (b) The left piece heads for 3, the right piece for 1: no limit.',
 [p(7,'(a) $7-2x$ on the right').pt(2,3,'(2, 3)',c=K,dx=10,dy=4),p(5,'(b) $5-2x$ on the right').hole(2,3,c=B).pt(2,1,c=R)],h=4.4)
fig(0,'abs','The graph of $\\frac{|x-3|}{x-3}$: $-1$ on the left of 3, $1$ on the right. The sides disagree.',
 [P((-1.4,7.4),(-1.9,2.1),step=1,ystep=1).seg((-1.3,-1),(2.9,-1),R).seg((3.1,1),(7.2,1),B).hole(3,-1,c=R).hole(3,1,c=B).dash((3,-1.75),(3,1.9),K).txt(.9,-1.45,'inside negative: $\\frac{-(x-3)}{x-3}=-1$',c=R,fs=13,bg=True).txt(5.3,1.5,'inside positive: $\\frac{x-3}{x-3}=1$',c=B,fs=13,bg=True)],w=7.6,h=3.9)
q=P((0,10),(0,6.4),axes=False)
def bx(x,y,w,h_,t,fc,ec,fs=12.5): q.rect(x-w/2,y-h_/2,w,h_,fc=fc,ec=ec).txt(x,y,t,fs=fs)
bx(5,5.85,5.4,.8,'Does the rule change at the target?\n(boundary, absolute value)','#fff6df',O)
bx(1.75,3.75,3.1,1.3,'left side and right side,\neach with its own rule;\ncompare','#efe3f8',V)
bx(7,3.9,2.6,.8,'substitute $x=a$','#dfeaf8',B)
bx(4.55,1.6,1.9,1.25,'a number:\nthat is\nthe limit','#e2f2e2',G); bx(7,1.6,1.9,1.25,'$\\frac{b}{0}$, $b\\neq 0$:\nno limit','#fbe0dd',R); bx(9,1.6,1.6,1.25,'$\\frac{0}{0}$:\nlessons\n1.7 to 1.9','#eeeeee',K)
q.arr((3.4,5.42),(1.9,4.45),V,1.6).arr((6.2,5.42),(6.9,4.35),B,1.6).arr((6.3,3.48),(4.8,2.28),G,1.6).arr((7,3.48),(7,2.28),R,1.6).arr((7.7,3.48),(8.8,2.28),K,1.6).txt(2.2,5.05,'yes',c=V).txt(6.95,5.0,'no',c=B)
fig(0,'plan','One plan for this lesson: look for a boundary first, then substitute.',[q],w=8.6,h=5.2)
