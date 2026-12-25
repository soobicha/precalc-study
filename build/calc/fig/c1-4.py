GR='#cfe8cf'; GY='#dcdcdc'
def game(f,c,L0,e,d,xr,yr,t=None,**k): return P(xr,yr,t,**k).band(c-d,c+d,GY).hband(L0-e,L0+e,GR,.75).f(f,B,lw=2.5)
fig(1,'game','One round of the game for $f(x)=2x-1$ at 3. Demand: within 1 of 5. Answer: within 0.5 of 3. The line stays inside the green band as long as the input stays inside the gray band.',
 [game(lambda x:2*x-1,3,5,1,.5,(1.6,4.4),(2.2,8),xt=[2,2.5,3,3.5,4],yt=[3,4,5,6,7]).pt(3,5,c=B).txt(4.0,5.35,'demand',c=G).txt(4.0,4.65,'5 ± 1',c=G).txt(3,2.72,'answer: 3 ± 0.5',c=D,bg=True)],w=8,h=5)
q=P((1.95,4.1),(-1,1.6),axes=False).arr((1.95,0),(4.1,0),K,1.4)
for v in np.arange(2,4.01,.2): q.seg((v,-.1),(v,.1),K,1).txt(v,-.42,num(round(v,1)),fs=11.5)
fig(2,'dist','Distance has no sign. 2.8 and 3.2 are both 0.2 away from 3: $|2.8-3|=|3.2-3|=0.2$.',
 [q.pt(3,0,c=K).pt(2.8,0,c=B).pt(3.2,0,c=R).seg((2.8,.45),(2.99,.45),B,2.4).seg((3.01,.45),(3.2,.45),R,2.4).txt(2.9,.85,'0.2',c=B).txt(3.1,.85,'0.2',c=R)],w=8,h=2.3)
g=lambda f,d,t:game(f,3,5,1,d,(1.6,4.4),(2.2,8),t,xt=[2,3,4],yt=[4,5,6]).pt(3,5,c=B)
fig(3,'slope','The same demand, $\\varepsilon=1$, for two lines. The steep line needs a smaller $\\delta$.',[g(lambda x:2*x-1,.5,'slope 2: $\\delta=0.5$'),g(lambda x:5*x-10,.2,'slope 5: $\\delta=0.2$')],h=4.4)
fig(4,'moved','$p(x)=3x$ for $x\\neq 2$ and $p(2)=1$. The moved dot is not inside the green band. The definition never looks at it, so the limit is still 6.',
 [game(lambda x:3*x,2,6,1.2,.4,(0,3.6),(0,10),xt=[1,2,3],yt=[2,4,6,8]).hole(2,6,c=B).pt(2,1,'(2, 1)',c=B,dx=10,dy=0).txt(3.2,6.35,'6 ± $\\varepsilon$',c=G)],w=7.4,h=4.4)
fig(5,'curve','$y=x^2$ near 3 with $\\varepsilon=0.7$ and $\\delta=0.7/7=0.1$. At the edges of the gray band the outputs are 8.41 and 9.61, inside the green band from 8.3 to 9.7.',
 [game(lambda x:x*x,3,9,.7,.1,(2.75,3.25),(7.4,10.7),xt=[2.8,2.9,3,3.1,3.2],yt=[8,(8.3,'8.3'),9,(9.7,'9.7'),10.5]).pt(3,9,c=B).pt(2.9,8.41,'8.41',c=K,dx=-8,dy=8).pt(3.1,9.61,'9.61',c=K,dx=8,dy=-10)],w=8,h=4.6)
fig(0,'kink','A hole at (4, 6) with slope 2 on the left and slope 0.5 on the right. Demand: within 0.5 of 6. The left side allows 0.25, the right side 1. The answer is the smaller one.',
 [P((2.6,5.9),(4.4,7.6),xt=[3,3.75,4.25,5],yt=[5,5.5,6,6.5,7]).band(3.75,4.25,GY).hband(5.5,6.5,GR,.75).f(lambda x:6+2*(x-4),B,a=3.2,b=3.985,lw=2.5).f(lambda x:6+.5*(x-4),B,a=4.015,b=5.8,lw=2.5).hole(4,6,c=B).dash((5,4.4),(5,6.5)).arr((4,4.72),(3.75,4.72),R,1.8).txt(3.45,4.72,'0.25',c=R).arr((4,5.1),(5,5.1),D,1.6).txt(4.65,4.92,'1 would be allowed here',c=D,fs=11.5,ha='left').txt(5.45,6.32,'6 ± 0.5',c=G)],w=8.4,h=4.8)
fig(0,'lose','The function is 1 on the left of 0 and 3 on the right. Even the middle number 2 loses: with $\\varepsilon=0.5$ the graph never enters the green band.',
 [P((-2.6,2.6),(-.4,4),step=1,yt=[1,2,3]).hband(1.5,2.5,GR,.75).band(-.5,.5,GY,.6).seg((-2.6,1),(-.06,1),B,2.6).seg((.06,3),(2.6,3),B,2.6).hole(0,1,c=B).hole(0,3,c=B).txt(1.7,2,'2 ± 0.5',c=G)],w=7.4,h=3.9)
