f=lambda x:x**3+x
p=P((-2.6,4.2),(-2.6,4.2),step=1,ystep=1,eq=True).f(f,B,a=-1.15,b=1.35).par(f,lambda t:t,-1.15,1.35,G).dash((-2.4,-2.4),(4,4)).seg((.6,.4),(1.45,3.8),R,2.4).seg((.4,.6),(3.8,1.45),O,2.4).pt(1,2,'(1, 2)',dx=-9,dy=4,ha='right').pt(2,1,'(2, 1)',dx=2,dy=-20).txt(1.55,3.75,'slope 4',c=R,ha='left').txt(3.05,.75,'slope $\\frac{1}{4}$',c=O,ha='left').txt(.2,-2.2,'$f(x)=x^3+x$',c=B,ha='left',fs=13).txt(-2.5,-.75,'$g=f^{-1}$',c=G,ha='left',fs=13)
fig(1,'idea','Mirror the curve in the line $y=x$. The point $(1,2)$ becomes $(2,1)$, and the slope 4 becomes $\\frac{1}{4}$.',[p],w=5.8,h=5)
q=P((0,8),(0,3.3),axes=False)
X=[1,3,5,7];rows=[['$x$','$f(x)$','$g(x)$',"$f'(x)$"],['2','6','−1','3'],['6','9','2','−1/4']]
for i,r in enumerate(rows):
    for j,t in enumerate(r): q.rect(X[j]-1,2.15-i*1,2,1,'#f0f0f0' if i==0 else 'white',D).txt(X[j],2.65-i,t,fs=15,c={(2,2):B,(1,3):R,(2,0):O}.get((i,j),K))
q.arr((1.35,.45),(4.6,.45),O,2).arr((4.75,.85),(1.3,1.5),B,2).arr((1.35,1.78),(6.6,1.78),R,2)
fig(2,'table',"$g'(6)$: read $g(6)=2$ in row 6, go to row 2, read $f'(2)=3$, and take $\\frac{1}{3}$.",[q],w=6.2,h=3)
