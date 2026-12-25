q=P((0,12),(0,9.4),axes=False)
def bx(x,y,w,t,c=K,fc='#f4f4f4',h=1.15,fs=13): q.rect(x-w/2,y-h/2,w,h,fc,c).txt(x,y,t,fs=fs)
Y_=[8.6,6.3,4,1.7]
bx(3.3,Y_[0],5.6,'degree of top $\\geq$ degree of bottom?'); bx(3.3,Y_[1],5.6,'top = number $\\cdot$ (bottom)$\'$ ?'); bx(3.3,Y_[2],5.6,'can the bottom be factored?'); bx(3.3,Y_[3],5.6,'complete the square: arctan',B,'#cfe2f5')
for y,t,c,fc in((Y_[0],'divide first',O,'#fbe3cd'),(Y_[1],'logarithm of the bottom',G,'#d9ead9'),(Y_[2],'partial fractions (lesson 6)',V,'#e6d9f0')): bx(9.4,y,4.8,t,c,fc); q.arr((6.15,y),(6.95,y),K,2).txt(6.5,y+.42,'yes',fs=12)
for i in range(3): q.arr((3.3,Y_[i]-.6),(3.3,Y_[i+1]+.6),K,2).txt(3.75,(Y_[i]+Y_[i+1])/2,'no',fs=12)
fig(1,'which','Which way for a fraction? Ask from top to bottom.',[q],w=7.8,h=4.9)
fig(2,'asym','The line $y=4$ plus a small rest.',[P((-1.2,7),(0,13),step=1,ystep=2).dash((-1.1,4),(6.8,4),O).f(lambda x:4+3/(x+1),B,-.66,6.7,lw=3).arr((2,4.03),(2,5),G,1.8,both=True,ms=9).txt(3.1,7.3,'$\\frac{3}{x+1}$',c=G,fs=20).arr((2.85,6.4),(2.12,4.6),G,1.4).txt(6.3,3.3,'$y=4$',c=O)],w=6.8,h=3.7)
import warnings
fig(3,'bells','Left: top of the hill at $-2$. Right: only between $-1$ and 7.',[P((-11,7.5),(0,.15),'$\\frac{1}{(x+2)^2+9}$',step=2,yt=[(1/9,'$\\frac{1}{9}$')]).f(lambda x:1/((x+2)**2+9),B,-10.5,7,lw=2.8).dash((-2,0),(-2,1/9),R),P((-1.8,8.2),(0,1.35),'$\\frac{1}{\\sqrt{16-(x-3)^2}}$',step=1,yt=[.25,1]).f(lambda x:1/sqrt(16-(x-3)**2),G,-.92,6.92,lw=2.8).dash((-1,0),(-1,1.25),R).dash((7,0),(7,1.25),R)],w=9.4,h=3.4)
fig(4,'split','The green hill gives the arctangent, the blue curve the logarithm.',[P((-9.5,7.5),(-.45,1.25),step=2,ystep=.5).f(lambda x:(2*x+4)/(x*x+4*x+13),B,-9.2,7,lw=2.4).f(lambda x:6/(x*x+4*x+13),G,-9.2,7,lw=2.4).f(lambda x:(2*x+10)/(x*x+4*x+13),K,-9.2,7,lw=3).txt(3.4,1.0,'sum',c=K,fs=15).txt(-5.9,.52,r'$\frac{6}{(x+2)^2+9}$',c=G,fs=17).txt(-7.0,-.38,r'$\frac{2x+4}{(x+2)^2+9}$',c=B,fs=17).arr((3.0,.93),(1.6,.72),K)],w=7.6,h=3.9)
