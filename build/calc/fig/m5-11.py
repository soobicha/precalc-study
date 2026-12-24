from numpy import *
f2=lambda x,y:2.3-.3*x*x-.25*y*y+.15*x; f1=lambda x,y:.55+.18*x*x+.12*y*y; T=linspace(0,2*pi,61); s=S3((-1.7,1.7),(-1.7,1.7),(-.2,3.1),None,box=False,view=(-45,18),scale=(1,1,1))
s.psurf(lambda r,t:(r*cos(t),r*sin(t),f1(r*cos(t),r*sin(t))),(0,1),(0,2*pi),c='#a9cfae',n=(10,48),al=.95,lift=-.4).psurf(lambda r,t:(r*cos(t),r*sin(t),f2(r*cos(t),r*sin(t))),(0,1),(0,2*pi),c='#f0c088',n=(10,48),al=.95,lift=.2)
for u,v in zip(T[:-1],T[1:]): s.face3([(cos(u),sin(u),f1(cos(u),sin(u))),(cos(v),sin(v),f1(cos(v),sin(v))),(cos(v),sin(v),f2(cos(v),sin(v))),(cos(u),sin(u),f2(cos(u),sin(u)))],fc='#9cc3e6',ec='#9cc3e6',al=.6)
s.arr3((0,0,2.3),(0,0,3),R,3.2,lift=9).arr3((.2,-.2,.4),(.2,-.2,-.15),R,3.2,lift=9); t=.2; s.arr3((cos(t),sin(t),1.3),(1.6*cos(t),1.6*sin(t),1.3),R,3.2,lift=9).t3(-.55,-.2,2.35,'$S_2$',fs=18).t3(.3,-1,1.35,'$S_3$',fs=18).t3(-.55,-1.35,.35,'$S_1$',fs=18)
fig(1,'sides','Lid $S_2$, bottom $S_1$, side $S_3$, each with its outward normal.',[s],w=5.8,h=5.2)
p=P((0,17),(0,3),None,axes=False)
for i,(a,b) in enumerate((('1','functions'),('2','derivatives'),('3','optimization'),('4','integrals'),('5','theorems'))):
    x=.2+3.4*i; p.rect(x,.7,2.7,1.6,'#eef4fa',B,1.8).txt(x+1.35,1.85,'unit '+a,c=B,fs=13,bg=False).txt(x+1.35,1.2,b,c=K,fs=13.5,bg=False)
    if i<4: p.arr((x+2.75,1.5),(x+3.35,1.5),K,2)
fig(2,'course','The path of Calculus 3.',[p],w=10,h=2.2)
