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
fig(2,'gap','Equal numbers cancel. $1$ and $\\frac{1}{2}$ have no partner.',[q],w=8.8,h=3.3)
