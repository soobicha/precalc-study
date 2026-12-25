d=lambda t:5*t*t
fig(1,'speed','The question that started calculus: how fast is the ball falling at the moment $t=2$? Over shorter and shorter stretches, the average speed closes in on 20 m/s.',
 [P((0,3.6),(0,58),'(a) distance fallen, $d=5t^2$',xl='t',yl='d',ystep=10).f(d,B).seg((2,20),(3,45),R,2.4).dash((2,20),(3,20)).dash((3,20),(3,45)).pt(2,20,'(2, 20)',dx=-8,dy=12).pt(3,45,'(3, 45)',dx=-8,dy=10).txt(2.5,16,'1 s').txt(3.28,32,'25 m',c=R),
  table([['stretch after $t=2$','average speed'],['1 s','25 m/s'],['0.1 s','20.5 m/s'],['0.01 s','20.05 m/s'],['0.001 s','20.005 m/s'],['closes in on','20 m/s']],hl={(5,1):R,(5,0):R})],w=10.6,h=4.2)
fig(2,'hole','The input closes in on 3 from both sides (blue), and the output closes in on 6 (red). The function has no value at 3, and the limit does not need one.',
 [P((0,5.6),(0,9)).f(lambda x:x+3,K,a=0,b=2.93).f(lambda x:x+3,K,a=3.07,b=5.4).dash((3,0),(3,5.8)).dash((0,6),(2.9,6)).hole(3,6,'(3, 6)',dx=10,dy=-10).arr((1.6,.28),(2.8,.28),B,2.4).arr((4.5,.28),(3.2,.28),B,2.4).arr((.18,4.5),(.18,5.8),R,2.4).arr((.18,7.6),(.18,6.2),R,2.4).txt(4.6,8.5,'$y=\\frac{x^2-9}{x-3}$',ha='right')])
base=lambda t:P((-1.2,3.2),(-.6,4.6),t,step=1).f(lambda x:x+1,B,a=-1.2,b=.94).f(lambda x:x+1,B,a=1.06,b=3.2)
fig(3,'three','Same curve, three different points at $x=1$. The value changes from graph to graph; the limit is 2 every time.',
 [base('(a) value 2').pt(1,2,c=B),base('(b) no value').hole(1,2,c=B),base('(c) value 3.5').hole(1,2,c=B).pt(1,3.5,c=B)],h=4)
f=lambda x:x*x
fig(4,'promise','You ask for outputs within 0.1 of 4 (green band). Inputs within 0.02 of 2 (gray band) keep the promise. A narrower green band would need a narrower gray band, and there always is one.',
 [P((1.9,2.1),(3.6,4.4),step=.05,ystep=.1).band(1.98,2.02,'#dddddd').hband(3.9,4.1,'#cfe8cf',.8).f(f,B,lw=2.4).pt(2,4,'(2, 4)',dx=10,dy=-12).txt(2.075,3.95,'within 0.1 of 4',c=G).txt(2.0,3.66,'within 0.02 of 2',c=D,bg=True)])
fig(5,'jump','Postage near 30 grams. From the left the price is always 1, from the right always 1.75. The two sides never agree, so there is no limit at 30.',
 [P((0,55),(0,2.3),xl='grams',yl='price',step=10,yt=[1,1.75]).seg((0,1),(30,1),B,2.6).seg((30.6,1.75),(50,1.75),R,2.6).pt(30,1,c=B).hole(30,1.75,c=R).arr((14,1.13),(27,1.13),B,2).arr((46,1.62),(34,1.62),R,2).dash((30,0),(30,1.7)).txt(17,1.25,'heads for 1',c=B).txt(43,1.48,'heads for 1.75',c=R)],h=3.7)

fig(0,'parts','One statement, four parts. The number under the arrow is an input, the number after the equals sign is an output.',
 [P((0,12),(0,6),axes=False).txt(3.1,3.2,r'$\lim$',fs=40).txt(3.1,2.35,r'$x\to 3$',fs=24,c=B).txt(5.5,3.2,r'$f(x)$',fs=40).txt(7.5,3.2,'$=$',fs=40).txt(8.9,3.2,'$6$',fs=40,c=R)
  .txt(1.9,5.3,'the number that\nthe outputs head for',fs=14).arr((2.1,4.7),(2.8,3.8),D,1.5).txt(2.6,.5,'the inputs close in on 3\n(an input, horizontal axis)',fs=14,c=B).arr((2.9,1.1),(3.05,2.0),B,1.5)
  .txt(6.2,5.3,'of this function',fs=14).arr((6.0,4.95),(5.6,3.85),D,1.5).txt(9.5,.9,'the limit\n(an output, vertical axis)',fs=14,c=R).arr((9.2,1.5),(8.95,2.55),R,1.5)],w=8.6,h=3.9)
fig(0,'apart','(a) One point of the parabola was moved: value 1, limit 4. (b) The outputs are 2 all the way: no value at 3, limit 2.',
 [P((-2.4,3.3),(-.7,8.4),'(a) $y=x^2$, but the value at 2 is 1',step=1,ystep=1).f(lambda x:x*x,B,a=-2.4,b=1.965).f(lambda x:x*x,B,a=2.035,b=3).dash((0,4),(1.93,4)).dash((2,0),(2,3.8)).hole(2,4,'limit 4',c=B,dx=12,dy=-3).pt(2,1,'value 1',c=R,dx=12,dy=0),
  P((-.6,5.4),(-.6,3.4),'(b) $y=\\frac{2x-6}{x-3}$',step=1,ystep=1).seg((-.6,2),(2.9,2),B).seg((3.1,2),(5.3,2),B).hole(3,2,'limit 2, no value',c=B,dx=4,dy=18)],h=4.4)
fig(0,'exist','Four places to test. Both sides head for the same height at 4, 6 and 7. Only the jump at 2 has no limit.',
 [P((-.5,9),(-.5,5.6),step=1,ystep=1,grid=True).f(lambda x:.5*x+1,B,a=0,b=2).pt(2,2,c=B).f(lambda x:4.5-.5*(x-2),B,a=2.06,b=3.93).hole(2,4.5,c=B).hole(4,3.5,c=B).f(lambda x:3.5-.75*(x-4),B,a=4.07,b=6).f(lambda x:2+(x-6),B,a=6,b=6.93).hole(7,3,c=B).f(lambda x:3+.6*(x-7),B,a=7.07,b=8.6).pt(7,1,c=B)
  .txt(2.15,1.55,'jump: no limit',c=R,ha='left').txt(4.6,4.05,'hole',c=G,bg=True).txt(6,1.45,'corner',c=G,bg=True).txt(7.35,.55,'moved dot',c=G,bg=True)],w=8.6,h=4.6)
u=lambda x:.25*(x+1)**2-5
fig(0,'practice','(a) for problem 9a: what is the limit at 3? (b) for problem 9b: what is the limit at −2?',
 [P((-6.4,6),(-6,5),'(a) $f$',step=1,ystep=1,grid=True).f(u,B,a=-6.4,b=2.88).f(u,B,a=3.12,b=5.2).hole(3,-1,c=B),
  P((-6.4,6),(-3,6),'(b) $g$',step=1,ystep=1,grid=True).f(lambda x:4-.35*(x+2)**2+.4*(x+2),B,a=-6,b=-2).pt(-2,4,c=B).f(lambda x:1+.12*(x+2)**2-.7*(x+2),B,a=-1.86,b=5.6).hole(-2,1,c=B)],h=4.6)
