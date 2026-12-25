p=P((-.06,1.1),(-.75,1.15),axes=False).seg((0,0),(1,0),K,2); C=['#cfe2f5','#fbe3cd','#d5ead5','#f6d5d1','#e3d9ee','#cfe2f5','#fbe3cd']
for n in range(1,8): p.rect(1/(n+1),.12,1/n-1/(n+1),.5,C[n-1],K,1.4)
p.rect(0,.12,1/8,.5,'#f2f2f2',D,1)
for n,t in((1,'1'),(2,'$\\frac{1}{2}$'),(3,'$\\frac{1}{3}$'),(4,'$\\frac{1}{4}$'),(5,'$\\frac{1}{5}$')): p.seg((1/n,-.06),(1/n,.06),K,1.6).txt(1/n,-.36,t,fs=17)
p.txt(0,-.36,'0',fs=16).txt(.75,.37,'$1-\\frac{1}{2}$',fs=19).txt(.4165,.37,'$\\frac{1}{2}-\\frac{1}{3}$',fs=17).txt(.7,.88,'first piece',c=B,fs=14).txt(.4165,.88,'second',c=O,fs=14)
fig(1,'fold','The pieces lie end to end. Together they fill the way from 0 to 1.',[p],w=8.8,h=3)
q=P((-1.1,8.4),(-.4,3.1),axes=False).txt(-.75,2.5,'plus',c=B,fs=15).txt(-.75,.5,'minus',c=O,fs=15)
F_=lambda n:'1' if n==1 else '$\\frac{1}{%d}$'%n
for i in range(1,8): q.txt(i,2.5,F_(i),c=R if i<3 else B,fs=22); q.txt(i,.5,F_(i+2),c=O,fs=22)
for i in range(1,6): q.arr((i+.12,.92),(i+1.86,2.08),D,1.5,ms=11)
q.rect(.6,2.02,1.8,.98,None,R,2.2)
fig(3,'gap','Equal numbers cancel. $1$ and $\\frac{1}{2}$ have no partner.',[q],w=8.8,h=3.3)
p=P((0,11),(-.3,5.4),axes=False).txt(1,4.9,'$n$',fs=15).txt(4.2,4.9,'first part',fs=15).txt(8.3,4.9,'second part',fs=15)
for i,(n,a,b) in enumerate((('2','$-\\frac{5}{4}$','$+\\frac{5}{5}$'),('3','$-\\frac{5}{5}$','$+\\frac{5}{6}$'),('4','$-\\frac{5}{6}$','$+\\frac{5}{7}$'),('$N$','$-\\frac{5}{N+2}$','$+\\frac{5}{N+3}$'))):
    y=4-i*1.2; p.txt(1,y,n,fs=17).txt(4.2,y,a,c=R if i==0 else D,fs=21,bg=False).txt(8.3,y,b,c=R if i==3 else D,fs=21,bg=False)
    if i<3: p.seg((7.3,y-.15),(5.2,y-1.0),B,1.8,'-' if i<2 else ':')
p.rect(3.3,3.45,1.8,1.1,None,R,2.2).rect(7.2,-.15,2.2,1.1,None,R,2.2)
fig(2,'diag','Diagonal neighbors cancel. The two framed ones stay.',[p],w=7.4,h=4)
ps=[]
for t,g,yr,ys,cl in(('$1-\\frac{1}{N+1}$',lambda n:1-1/(n+1.),(0,1.2),.5,G),('$\\ln(N+1)$',lambda n:np.log(n+1.),(0,3.2),1,R),('$1-1+1-\\dots$',lambda n:n%2,(-.2,1.3),.5,O)):
    q=P((0,17),yr,title=t,xl='N',yl='sum',step=5,ystep=ys)
    for n in range(1,17): q.pt(n,g(n),None,cl,ms=6)
    ps.append(q)
fig(4,'three','Settle, grow, jump. Only the first one converges.',ps,w=11.5,h=3.1,cols=3)
b_=[3,1.9,1.3,.95,.75,.62,.54,.49]
p=P((0,9.6),(-.25,3.5),axes=False).dash((0,.4),(9.4,.4),R,1.6).txt(8.9,.13,'limit',c=R,fs=14,bg=False)
for i,v_ in enumerate(b_):
    p.seg((.4+i,v_),(1.4+i,v_),B,3)
    if i<7: p.arr((1.4+i,v_),(1.4+i,b_[i+1]),O,2)
p.txt(.9,3.25,'$b_1$',c=B,fs=16,bg=False).txt(1.95,2.15,'$b_2$',c=B,fs=16,bg=False).txt(2.95,1.55,'$b_3$',c=B,fs=16,bg=False).txt(2.35,2.55,'$b_1-b_2$',c=O,fs=14,bg=False).arr((8.6,3),(8.6,.4),G,2.2,both=True).txt(7.1,1.9,'all steps together:\nfirst minus limit',c=G,fs=14,bg=False).dash((1.4,3),(8.6,3),D)
fig(5,'walk','The single steps don\'t matter, only the start and the end.',[p],w=7.6,h=3.5)
p=P((-.4,2.2),(0,5.4),step=1,ystep=1)
for k,c in zip(range(1,6),[B,G,O,V,R]): p.seg((0,0),(1,k),c,2).pt(1,k,None,c)
p.dash((1,0),(1,5.3),D).txt(1.55,1,'$45°$',c=B,fs=15).txt(1.62,2,'$63.4°$',c=G,fs=15).txt(1.62,3,'$71.6°$',c=O,fs=15).txt(1.62,4,'$76.0°$',c=V,fs=15).txt(1.62,5,'$78.7°$',c=R,fs=15)
fig(6,'rays','The angle between two neighboring rays is one term. Together they fill the way from $45°$ to $90°$.',[p],w=4.2,h=4.8)
