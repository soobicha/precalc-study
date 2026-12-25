q=lambda t:P((-1.4,4.6),(-.6,8),t,step=1,ystep=1)
fig(1,'same','Cancelling $(x-2)$ fills the hole and changes nothing else. So both functions have the limit 5 at $x=2$.',
 [q('(a) $f(x)=\\frac{x^2+x-6}{x-2}$').f(lambda x:x+3,B,a=-1.4,b=1.9).f(lambda x:x+3,B,a=2.1,b=4.6).hole(2,5,'(2, 5)',c=B,dx=10,dy=-8),q('(b) $g(x)=x+3$').f(lambda x:x+3,G).pt(2,5,'(2, 5)',c=G,dx=10,dy=-8)],h=4.2)
A_=2.4;b_=.9
l=P((-.6,3.2),(-.5,3),'area $A-b^2$',axes=False,eq=True).rect(0,0,A_,A_,'#d6e4f5',K).rect(A_-b_,A_-b_,b_,b_,'white',K).seg((0,A_-b_),(A_-b_,A_-b_),D,1.4,'--').txt(1.2,-.25,'$\\sqrt{A}$').txt(-.28,1.2,'$\\sqrt{A}$').txt(A_-b_/2,A_-b_/2,'$b^2$ cut out',fs=10.5).txt(A_+.18,A_-b_/2,'$b$').txt(A_/2,(A_-b_)/2,'1',c=D).txt((A_-b_)/2,A_-b_/2,'2',c=D)
r=P((-.5,4),(-.5,3),'the same two pieces as a rectangle',axes=False,eq=True).rect(0,.4,A_,A_-b_,'#d6e4f5',K).rect(A_,.4,b_,A_-b_,'#d6e4f5',K).txt(A_/2,.4+(A_-b_)/2,'1',c=D).txt(A_+b_/2,.4+(A_-b_)/2,'2 (turned)',c=D,fs=10.5).txt((A_+b_)/2,.12,'$\\sqrt{A}+b$').txt(-.32,.4+(A_-b_)/2,'$\\sqrt{A}-b$',rot=90)
fig(2,'conj','Why the root disappears: $(\\sqrt{A}-b)(\\sqrt{A}+b)=A-b^2$. The L-shaped area on the left is the rectangle on the right.',[l,r],h=3.7,w=9.6)
fig(3,'trig','$y=\\frac{\\sin^2x}{1-\\cos x}$ is the wave $1+\\cos x$ with holes where $\\cos x=1$. At 0 the curve heads for 2.',
 [P((-7,7),(-.5,2.7),xt=[(-2*np.pi,'$-2\\pi$'),(-np.pi,'$-\\pi$'),(np.pi,'$\\pi$'),(2*np.pi,'$2\\pi$')],yt=[1,2]).f(lambda x:1+np.cos(x),B).hole(0,2,'(0, 2)',c=B,dx=12,dy=8).hole(2*np.pi,2,c=B).hole(-2*np.pi,2,c=B)],w=9,h=3.5)
o=lambda t,y,s:P((-.4,6.4),y,t,step=1,ystep=s)
fig(4,'order','All three fractions are $\\frac00$ at $x=3$. The limit is 0, 6, or does not exist, depending on how many factors $(x-3)$ are left.',
 [o('(a) $\\frac{(x-3)^2}{x-3}$',(-3.4,3.6),1).f(lambda x:x-3,B,a=-.4,b=2.9).f(lambda x:x-3,B,a=3.1,b=6.4).hole(3,0,c=B),o('(b) $\\frac{(x-3)(x+3)}{x-3}$',(-.6,9.6),2).f(lambda x:x+3,G,a=-.4,b=2.9).f(lambda x:x+3,G,a=3.1,b=6.4).hole(3,6,c=G),o('(c) $\\frac{(x-3)(x+3)}{(x-3)^2}$',(-22,24),10).f(lambda x:(x+3)/(x-3),R,a=-.4,b=2.98).f(lambda x:(x+3)/(x-3),R,a=3.02,b=6.4).dash((3,-22),(3,24))],h=4)
fig(0,'cubic','The graph of $\\frac{x^3+x^2-12x}{x^2+4x}$ is the line $y=x-3$ with two holes. The limit at $-4$ is the height of the left hole, $-7$.',
 [P((-6.4,4.4),(-9.4,2.4),step=1,ystep=2).f(lambda x:x-3,B,a=-6,b=4.2).hole(-4,-7,'(−4, −7)',c=R,dx=12,dy=-12).hole(0,-3,'(0, −3)',c=R,dx=12,dy=-12).arr((-5.6,-7.9),(-4.4,-6.75),G,2).arr((-2.5,-4.8),(-3.6,-5.95),G,2)],w=7,h=4.4)
u=P((-1.25,1.45),(-1.25,1.3),'the unit circle',eq=True,step=1,ystep=1).pol(lambda t:1+0*t,0,2*np.pi,c=K,lw=1.4) if hasattr(P,'pol') else P((-1.25,1.45),(-1.25,1.3),'the unit circle',eq=True)
a_=.9; u.seg((0,0),(np.cos(a_),np.sin(a_)),V,2.4).seg((0,0),(np.cos(a_),0),B,3).seg((np.cos(a_),0),(np.cos(a_),np.sin(a_)),R,3).txt(.3,-.14,'$\\cos x$',c=B,bg=True).txt(.86,.38,'$\\sin x$',c=R,bg=True).txt(.2,.5,'1',c=V,bg=True)
c_=P((0,10),(0,10),axes=False)
for y,l,r in((8.3,'$1-\\cos x$ next to $\\sin^2x$','$\\sin^2x=(1-\\cos x)(1+\\cos x)$'),(6,'$1-\\sin x$ next to $\\cos^2x$','$\\cos^2x=(1-\\sin x)(1+\\sin x)$'),(3.7,'$\\sin(2x)$ next to $\\sin x$ or $\\cos x$','$\\sin(2x)=2\\,\\sin x\\,\\cos x$'),(1.4,'$\\cos(2x)$','the form that contains the other side')): c_.rect(0,y-.95,10,1.9,fc='#f3f7fc',ec=B,lw=1).txt(.3,y+.42,'you see: '+l,ha='left',fs=12).txt(.3,y-.42,'use: '+r,ha='left',c=G,fs=12)
fig(0,'identities','Left: the legs $\\cos x$ and $\\sin x$ and the hypotenuse 1 give $\\sin^2x+\\cos^2x=1$. Right: which identity to reach for.',[u,c_],h=4.6)
q=P((0,10),(0,6.4),axes=False)
def bx(x,y,w,h_,t,fc,ec,fs=12.5): q.rect(x-w/2,y-h_/2,w,h_,fc=fc,ec=ec).txt(x,y,t,fs=fs)
bx(5,5.8,3.4,.8,'substitution gives $\\frac{0}{0}$','#eeeeee',K,14)
bx(1.65,3.35,3.1,1.7,'polynomials:\nfactor and cancel $(x-a)$','#dfeaf8',B); bx(5,3.35,3.1,1.7,'root plus or minus a number:\nmultiply top and bottom\nby the conjugate','#fff6df',O,12); bx(8.35,3.35,3.1,1.7,'sine and cosine:\nuse an identity to find\na common factor','#efe3f8',V,12)
bx(5,.85,4.4,.8,'cancel, then substitute again','#e2f2e2',G)
for x in(1.65,5,8.35): q.arr((5+(x-5)*.3,5.38),(x,4.28),K,1.5).arr((x,2.45),(5+(x-5)*.35,1.32),K,1.5)
fig(0,'tools','Three tools for one form. The first and the last line are always a substitution.',[q],w=8.6,h=4.9)
fig(0,'slope','The first limit with $h$: the slope of the line through two points of $y=x^2$ is $6+h$. Here $h=1$.',
 [P((-.6,5),(-2,20),step=1,ystep=5).f(lambda x:x*x,B,a=-.6,b=4.4).seg((2.2,9-.8*7),(4.5,9+1.5*7),R,2).pt(3,9,'(3, 9)',c=K,dx=-46,dy=6).pt(4,16,'$(3+h,\\ (3+h)^2)$',c=K,dx=-120,dy=4).dash((3,9),(4,9),G).dash((4,9),(4,16),G).txt(3.5,7.9,'$h$',c=G).txt(4.62,12.3,'$6h+h^2$',c=G,ha='center',bg=True)],w=7,h=4.4)
