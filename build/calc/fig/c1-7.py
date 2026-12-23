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
