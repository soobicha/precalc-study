f=lambda x:x**3+x
p=P((-2.6,4.2),(-2.6,4.2),step=1,ystep=1,eq=True).f(f,B,a=-1.15,b=1.35).par(f,lambda t:t,-1.15,1.35,G).dash((-2.4,-2.4),(4,4)).seg((.6,.4),(1.45,3.8),R,2.4).seg((.4,.6),(3.8,1.45),O,2.4).pt(1,2,'(1, 2)',dx=-9,dy=4,ha='right').pt(2,1,'(2, 1)',dx=2,dy=-20).txt(1.55,3.75,'slope 4',c=R,ha='left').txt(3.05,.75,'slope $\\frac{1}{4}$',c=O,ha='left').txt(.2,-2.2,'$f(x)=x^3+x$',c=B,ha='left',fs=13).txt(-2.5,-.75,'$g=f^{-1}$',c=G,ha='left',fs=13)
fig(1,'idea','Mirror the curve in the line $y=x$. The point $(1,2)$ becomes $(2,1)$, and the slope 4 becomes $\\frac{1}{4}$.',[p],w=5.8,h=5)
q=P((0,8),(0,3.3),axes=False)
X=[1,3,5,7];rows=[['$x$','$f(x)$','$g(x)$',"$f'(x)$"],['2','6','−1','3'],['6','9','2','−1/4']]
for i,r in enumerate(rows):
    for j,t in enumerate(r): q.rect(X[j]-1,2.15-i*1,2,1,'#f0f0f0' if i==0 else 'white',D).txt(X[j],2.65-i,t,fs=15,c={(2,2):B,(1,3):R,(2,0):O}.get((i,j),K))
q.arr((1.35,.45),(4.6,.45),O,2).arr((4.75,.85),(1.3,1.5),B,2).arr((1.35,1.78),(6.6,1.78),R,2)
fig(2,'table',"$g'(6)$: read $g(6)=2$ in row 6, go to row 2, read $f'(2)=3$, and take $\\frac{1}{3}$.",[q],w=6.2,h=3)
p=P((0,10),(0,6.4),axes=False)
for i,(a,b) in enumerate(((1,2),(2,10),(3,30))):
    y=4.6-i*1.7
    p.txt(2.2,y,str(a),fs=17).txt(7.8,y,str(b),fs=17).arr((2.7,y+.18),(7.2,y+.18),B,2).arr((7.2,y-.22),(2.7,y-.22),G,2)
p.rect(1.5,.4,1.4,5.1,'none',D).rect(7.1,.4,1.4,5.1,'none',D).txt(2.2,5.95,'inputs of $f$',fs=13).txt(7.8,5.95,'outputs of $f$',fs=13).txt(4.95,5.2,'$f(x)=x^3+x$',c=B,fs=14).txt(4.95,3.9,'$g=f^{-1}$ goes back',c=G,fs=14)
fig(0,'map','$f$ goes from left to right, its inverse $g$ goes back. $f(1)=2$ and $g(2)=1$ are the same fact.',[p],w=6.4,h=3.9)
a=P((-1.6,1.7),(-1.6,1.8),step=1,ystep=1,eq=True).f(lambda x:x**3,B,a=-1.15,b=1.17).seg((-.9,0),(.9,0),R,2.8).pt(0,0,'').txt(-.9,1.25,'$y=x^3$',c=B).txt(.75,-.45,'level',c=R)
b=P((-1.6,1.7),(-1.6,1.8),step=1,ystep=1,eq=True).par(lambda t:t**3,lambda t:t,-1.15,1.15,G).seg((0,-.9),(0,.9),R,2.8).pt(0,0,'').txt(-.95,1.3,'$y=\\sqrt[3]{x}$',c=G).txt(.55,-.6,'vertical',c=R)
fig(0,'vertical','A level tangent line in the mirror is a vertical one. There the inverse has no slope.',[a,b],w=8,h=3.9)
h=lambda c:c/(c+10)
q=P((0,128),(0,1.12),step=20,yt=[(.5,'0.5'),(.9,'0.9'),(1,'1')],xl='c (mg/L)',yl='A').f(h,B,a=0,b=124)
def bd(q,A,c):
    lo,hi=10*(A-.01)/(1-A+.01),10*(A+.01)/(1-A-.01)
    q.rect(0,A-.01,hi,.02,c+'' if False else '#f6d5d0' if c==R else '#fbe3c6','none').seg((lo,.004),(hi,.004),c,6).dash((lo,A-.01),(lo,0)).dash((hi,A+.01),(hi,0))
bd(q,.5,R);bd(q,.9,O)
q.pt(10,.5,'c = 10',dx=12,dy=-3).pt(90,.9,'c = 90',dx=-6,dy=16).txt(15,.12,'width 0.8',c=R,ha='left',fs=12.5).txt(91.5,.12,'width 20',c=O,ha='center',fs=12.5)
fig(0,'calib','The same reading error of ±0.01. On the steep part the concentration is exact, on the flat part it is not.',[q],w=7.4,h=4)
