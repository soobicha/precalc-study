F=lambda x:.5*x*x+1; f=lambda x:x
a=P((0,5.2),(0,10),'$F$',step=1,ystep=2); X=[1,1.75,2.5,3.25,4]; C_=[B,G,O,V]
b=P((0,5.2),(0,5),'$f=F\'$',step=1,ystep=1)
for i in range(4):
    l,r=X[i],X[i+1]; a.seg((l,F(l)),(r,F(l)),D,1.4).seg((r,F(l)),(r,F(r)),C_[i],4); m=(l+r)/2; b.rect(l,0,r-l,f(m),None,C_[i],1.8).rect(l,0,r-l,f(m),{B:'#cfe2f5',G:'#d9ead9',O:'#fbe3cd',V:'#e6d9f0'}[C_[i]],None,0)
    a.txt(r+.14,(F(l)+F(r))/2,'%.2f'%(F(r)-F(l)),c=C_[i],ha='left',fs=12); b.txt(m,.45*f(m),'%.2f'%(f(m)*(r-l)),c=C_[i],fs=11.5)
a.f(F,K,.3,4.15,lw=2.6); b.f(f,K,0,4.7,lw=2.6)
fig(1,'tele','Each climb of $F$ is one strip under $f$. Together 7.5.',[a,b],w=9.6,h=3.9)
q=P((0,3),(-3.6,10.6),step=1,ystep=2)
for k,c_ in((-3,O),(1,B),(5,G)): q.f(lambda x,k=k:x*x+k,c_,0,2.15,lw=2.6).seg((1,1+k),(2,1+k),c_,1.4).seg((2,1+k),(2,4+k),c_,3.6).pt(1,1+k,None,c=c_).pt(2,4+k,None,c=c_).txt(2.3,4.3+k,'$C=%d$'%k,c=c_,ha='left').txt(2.07,2.5+k,'3',c=c_,ha='left',fs=15)
fig(3,'fam','The curves differ, the climb from 1 to 2 is always 3.',[q],w=6.2,h=4)
w9=lambda x:1.5+.6*np.sin(.9*x)+.12*x
def p9(a,b,c,t,l): return P((0,6.4),(0,3.4),t,xt=[(.8,'$c$'),(2.4,'$a$'),(5.4,'$b$')],yt=[],xl='t').area(w9,a,b,c,.28).f(w9,K,.3,6,lw=2.8).dash((2.4,0),(2.4,w9(2.4))).txt((a+b)/2,.8,l,c=c,fs=16)
fig(2,'two','Whole area minus the left part leaves the part from $a$ to $b$.',[p9(.8,5.4,B,'$F(b)$','$F(b)$'),p9(.8,2.4,R,'$F(a)$','$F(a)$'),p9(2.4,5.4,G,'$F(b)-F(a)$',r'$\int_a^bf\,dt$')],w=11.5,h=3)
