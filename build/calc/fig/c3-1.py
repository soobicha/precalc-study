p=P((0,13.4),(0,3.6),axes=False)
def box(x,t,c,f): p.rect(x-1.15,.9,2.3,1.7,f,c).txt(x,1.75,t,c=c,fs=16)
p.txt(.55,1.75,'$x$',fs=18).arr((1,1.75),(2.5,1.75),K,2).arr((5.1,1.75),(6.9,1.75),K,2).arr((9.5,1.75),(11.3,1.75),K,2).txt(6,2.15,'$u=g(x)$',fs=13.5).txt(12.3,1.75,'$y=f(u)$',fs=15)
box(3.8,'$g$',B,'#e3edf8');box(8.2,'$f$',G,'#e4f2e4')
p.txt(3.8,3.0,"$g'(x)=6$: changes $\\times\\,6$",c=B,fs=13).txt(8.2,3.0,"$f'(u)=4$: changes $\\times\\,4$",c=G,fs=13).txt(1.1,.45,'change 0.01',c=R,fs=12.5).txt(6,.45,'change 0.06',c=R,fs=12.5).txt(12.0,.45,'change 0.24',c=R,fs=12.5)
fig(1,'idea',"A small change goes through both machines. The factors are multiplied: $6\\cdot4=24$.",[p],w=9.4,h=3)
H=np.pi/2
a=P((-1,7),(-1.7,2.2),xt=[(H,'$\\frac{\\pi}{2}$'),(np.pi,'$\\pi$'),(2*np.pi,'$2\\pi$')],ystep=1).f(np.sin,B,a=-.9,b=6.8).f(lambda x:np.sin(3*x),G,a=-.9,b=6.8,n=900).seg((-.55,-.55),(1.5,1.5),R,2.2).seg((-.45,-1.35),(.6,1.8),O,2.2).txt(1.55,1.55,'slope 1',c=R,ha='left',fs=12.5).txt(.68,1.95,'slope 3',c=O,ha='left',fs=12.5).txt(3.0,.62,'$\\sin x$',c=B,ha='left').txt(4.35,1.2,'$\\sin 3x$',c=G,ha='left')
fig(2,'scale','$\\sin 3x$ does everything three times as fast. So every slope is three times as steep.',[a],w=7.6,h=3.6)
q=P((0,10),(0,3.3),axes=False)
X=[1,3,5,7,9];rows=[['$x$','$f(x)$','$g(x)$',"$f'(x)$","$g'(x)$"],['−1','5','3','4','6'],['3','−1','2','−2','7']]
for i,r in enumerate(rows):
    for j,t in enumerate(r): q.rect(X[j]-1,2.15-i*1,2,1,'#f0f0f0' if i==0 else 'white',D).txt(X[j],2.65-i,t,fs=15,c={(1,2):B,(2,3):R,(1,4):G}.get((i,j),K))
q.arr((4.75,1.42),(1.35,.78),B,2).arr((1.4,.5),(6.4,.5),R,2)
fig(3,'table',"$F'(-1)$: $g(-1)=3$ (blue) sends you to row 3. Read $f'(3)=-2$ there (red). $g'(-1)=6$ (green) comes from row $-1$.",[q],w=7,h=3)
