f=lambda x:x**3-6*x**2+9*x+1; d=lambda x:3*x**2-12*x+9
fig(1,'idea',"A cubic (top) and its derivative (bottom) over the same $x$-axis. Level places of $f$ are zeros of $f'$.",
 [P((-.6,4.7),(-1,8.4),'$f(x)=x^3-6x^2+9x+1$',step=1,ystep=2).f(f,B,a=-.2,b=4.4).tan(f,1,R,half=.6).tan(f,3,R,half=.6).pt(1,5).pt(3,1).dash((1,-1),(1,5)).dash((3,-1),(3,1)),
  P((-.6,4.7),(-4.4,12),"$f'(x)=3x^2-12x+9$",step=1,ystep=2).f(d,G,a=-.2,b=4.3).area(d,1,3,R).pt(1,0,c=R).pt(3,0,c=R).dash((1,0),(1,12)).dash((3,0),(3,12)).txt(2,-3.75,"$f'<0$: $f$ falls",c=R,fs=12,bg=True).txt(.4,8.6,"$f'>0$",c=G,ha='left').txt(3.12,8.6,"$f'>0$",c=G,ha='left')],cols=1,w=6.2,h=7.6,hs=.5)
g=lambda x:2/x**3-1/x+x*x if x>.05 else np.nan
fig(2,'mixed','$y=\\frac{2}{x^3}-\\frac{1}{x}+x^2$ and its tangent line at $x=2$ with slope $3\\frac{7}{8}$.',[P((-.4,3.8),(-1,11),step=1,ystep=2).f(g,B,a=.45,b=3.5).tan(g,2,R,half=1).pt(2,g(2),'(2, 3.75)',dx=10,dy=-8)],w=6,h=4)
fig(3,'tangent','The tangent line at (2, 3): slope $-3$, and it meets the $y$-axis at 9.',[P((-.6,4.7),(-2,10.4),step=1,ystep=1).f(f,B,a=-.2,b=4.4).seg((-.3,9.9),(3.6,-1.8),R).pt(2,3,'(2, 3)',dx=12,dy=6).pt(0,9,'(0, 9)',c=R,dx=12,dy=4).txt(.85,7.6,'$y=-3x+9$',c=R,ha='left')],w=6,h=4.4)
_a=P((-.9,5.2),(-4.6,13),r"slopes of the cubic: $y=3x^2-12x+9$",step=1,ystep=3).f(lambda x:3*x*x-12*x+9,B,a=-.28,b=4.28).f(lambda x:0*x+9,O,a=-.6,b=4.9,lw=1.8).pt(0,9,'(0, 9)',dx=10,dy=8,c=O).pt(4,9,'(4, 9)',dx=-56,dy=8,c=O).pt(1,0,'',c=G).pt(3,0,'',c=G).pt(2,-3,'(2, −3)',dx=8,dy=-14)
fig(0,'places','Green: slope 0 at 1 and 3. Orange: slope 9 at 0 and 4. Lowest slope: −3, at 2.',[_a],w=6,h=4.2)
_g=lambda x:x**3-12*x+4
_a=P((-4.6,4.7),(-17,25),'',step=1,ystep=5).f(_g,G,a=-3.9,b=-2,lw=2.8).f(_g,R,a=-2,b=2,lw=2.8).f(_g,G,a=2,b=4,lw=2.8).pt(-2,20,'(−2, 20)',dx=-28,dy=12).pt(2,-12,'(2, −12)',dx=-26,dy=-24).txt(-4.1,8,'rises',c=G,fs=13).txt(.95,4.5,'falls',c=R,fs=13).txt(4.2,8,'rises',c=G,fs=13)
fig(0,'signs',r'$y=x^3-12x+4$: the sign of the slope tells you where the curve rises and falls.',[_a],w=6.4,h=4.3)
