def box(q,x,y,w,h,t,c=K,fc='white',fs=11.5): return q.rect(x-w/2,y-h/2,w,h,fc,c,1.6).txt(x,y,t,c=c,fs=fs)
q=P((0,12.7),(0,10.6),axes=False)
box(q,6,9.7,5.4,1.2,'A. Direct substitution: put in $x=a$',fc='#eef3fa')
box(q,1.9,6.9,3.4,1.7,'B. $\\frac{b}{0}$, $b\\neq 0$\nasymptote, no limit',R,'#fdecea'); box(q,6,6.9,3.4,1.7,'C. a real number\nlimit found',G,'#e7f4e8'); box(q,10.1,6.9,3.4,1.7,'D. $\\frac{0}{0}$\nindeterminate',O,'#fdf3e3')
for x,l in((1.9,''),(6,''),(10.1,'')): q.arr((6,9.1),(x,7.8),K,1.6)
box(q,1.9,3.9,3.5,1.5,'E. Factor\nand cancel',V,'#f3ebf7'); box(q,6,3.9,3.5,1.5,'F. Multiply by\nthe conjugate',V,'#f3ebf7'); box(q,10.1,3.9,3.5,1.5,'G. Trigonometric\nidentity',V,'#f3ebf7')
for x in(1.9,6,10.1): q.arr((10.1,6.05),(x,4.7),O,1.5)
box(q,4.3,1.1,5.6,1.2,'back to A: substitute again',K,'#eef3fa'); box(q,10.1,1.1,3.5,1.4,'H. Approximate:\ntable or graph',D,'#f3f3f3')
q.arr((1.9,3.1),(3.4,1.75),V,1.5).arr((6,3.1),(4.9,1.75),V,1.5).arr((8.5,3.35),(6.9,1.75),V,1.5).seg((11.8,6.9),(12.35,6.9),D,1.4).seg((12.35,6.9),(12.35,1.1),D,1.4).arr((12.35,1.1),(11.87,1.1),D,1.4).txt(11.3,2.4,'nothing fits',c=D,fs=10.5)
fig(1,'flow','Which method? Substitute first (A). Only the result $\\frac00$ (D) needs a tool, and after the tool you substitute again.',[q],w=9.4,h=7)
f=lambda x:(np.exp(2*x)-1)/x
fig(2,'approx','$y=\\frac{e^{2x}-1}{x}$ near 0. No algebra removes the $\\frac00$ here, but the outputs close in on 2.',
 [P((-.055,.055),(1.92,2.08),xt=[-.05,-.01,.01,.05],yt=[1.95,2.05]).f(f,B,a=-.055,b=-.0008).f(f,B,a=.0008,b=.055).pt(-.01,f(-.01),'(−0.01, 1.980)',c=K,dx=-6,dy=12).pt(.01,f(.01),'(0.01, 2.020)',c=K,dx=8,dy=-12).hole(0,2,'2',c=R,dx=-12,dy=6)],w=7.6,h=4)
fig(3,'tools','The form of the expression names the tool. These four rows are enough for the practice sets.',
 [table([['you got $\\frac{0}{0}$ and you see','tool','example'],['polynomials on top and below','factor and cancel','$\\frac{x^2-9x+20}{x^2-3x-10}$'],['a square root $\\pm$ a number','conjugate','$\\frac{\\sqrt{5x-6}-2}{x-2}$'],['sine, cosine, double angles','identity','$\\frac{\\cos(2x)}{\\sin x-\\cos x}$'],['$e^x$ or $\\ln x$ mixed with $x$','table or graph','$\\frac{e^{2x}-1}{x}$']])],w=9.4,h=3.9)
