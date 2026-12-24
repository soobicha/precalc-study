from numpy import *
F=lambda x,y:(x+sin(y),y+sin(x)); a,b=-2,1; u,v=F(a,b)
A=gmap(P((-5,5),(-4.6,4.6),'the whole grid',eq=True,axes=False),F,(-4,4),(-4,4),n=16,c=B,c2=G,cell=(a,b,.5)).pt(u,v,None,c=R)
d=.02; Z=gmap(P((u-2.2*d,u+2.2*d),(v-2*d,v+2*d),'strong zoom',eq=True,axes=False),F,(a-4*d,a+4*d),(b-4*d,b+4*d),n=8,c=B,c2=G,cell=(a,b,d),lw=2).pt(u,v,None,c=R)
fig(1,'zoom','The image of a small square is nearly a parallelogram.',[A,Z],w=10.4,h=4.8)
M=lambda x,y:(2*x-3*y,x+y); L_=lambda t:P((-3.8,3.3),(-1.3,3.3),t,eq=True,step=1)
fig(2,'matrix','Area 1 becomes area 5.',[gmap(L_('before'),lambda x,y:(x,y),(-4,4),(-2,4),n=8,c='#9aa4ad').poly([(0,0),(1,0),(1,1),(0,1)]).arr((0,0),(1,0),R,3).arr((0,0),(0,1),G,3),L_('after').poly([(0,0),(2,1),(-1,2),(-3,1)]).arr((0,0),(2,1),R,3,t='$(2,1)$',at=1,dx=16,dy=6).arr((0,0),(-3,1),G,3,t='$(-3,1)$',at=1,dx=0,dy=12)],w=11,h=4)
p=P((0,10),(0,6),None,axes=False)
for i in range(3):
    for j in range(2):
        on=(i,j)==(1,0); p.rect(3+j*3,3.4-i*1.6,2.9,1.5,fc='#fdf0e2' if on else '#eef3f8',ec=O if on else 'white',lw=2).txt(4.45+j*3,4.15-i*1.6,'$\\partial f_%d/\\partial %s$'%(i+1,'xy'[j]),c=O if on else K,fs=17)
    p.txt(2.1,4.15-i*1.6,'$f_%d$'%(i+1),fs=18)
p.txt(4.45,5.4,'$x$',fs=18).txt(7.45,5.4,'$y$',fs=18)
fig(3,'shape','Row: which output? Column: which input?',[p],w=6.6,h=4.2)
def Q_(t,M,c):
    q=P((-.4,2.3),(-.4,2),t,eq=True,axes=False).poly([(0,0),(1,0),(1,1),(0,1)],fc='#eeeeee',ec='#aaaaaa'); a_,b_=M; return q.poly([(0,0),a_,(a_[0]+b_[0],a_[1]+b_[1]),b_],fc=c,ec=c,al=.35).arr((0,0),a_,R,2.6).arr((0,0),b_,G,2.6)
fig(4,'sizes','Gray: the unit square. Colored: its image.',[Q_('det = 2.1',((1.5,.1),(.55,1.45)),B),Q_('det = 1',((1,0),(.9,1)),B),Q_('det = 0.4',((.8,.1),(.3,.55)),B),Q_('det = 0',((1.6,.8),(.8,.4)),B)],cols=4,w=13,h=3.4,ws=.05)
