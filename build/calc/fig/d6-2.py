import numpy as np
p=P((-.1,1.1),(-.1,1.1),axes=False,eq=True)
x,y,W,H=0,0,1,1; C=['#cfe2f5','#fbe3cd','#d5ead5','#f6d5d1','#e3d9ee','#cfe2f5','#fbe3cd','#d5ead5']; L_=['$\\frac{1}{2}$','$\\frac{1}{4}$','$\\frac{1}{8}$','$\\frac{1}{16}$','$\\frac{1}{32}$','','','']
for i in range(8):
    if i%2==0: p.rect(x,y,W/2,H,C[i],K,1.6); p.txt(x+W/4,y+H/2,L_[i],fs=[32,28,23,17,12,1,1,1][i]); x+=W/2; W/=2
    else: p.rect(x,y+H/2,W,H/2,C[i],K,1.6); p.txt(x+W/2,y+3*H/4,L_[i],fs=[32,28,23,17,12,1,1,1][i]); H/=2
fig(1,'square','$\\frac{1}{2}+\\frac{1}{4}+\\frac{1}{8}+\\dots=1$: first term $\\frac{1}{2}$, factor $\\frac{1}{2}$.',[p],w=4.8,h=4.8)
def run(r,N,t,yr,ys,c,lim=None):
    q=P((0,N+1),yr,title=t,xl='n',yl='S',step=4,ystep=ys); s=0
    if lim: q.dash((0,lim),(N+1,lim),R,1.6)
    for n in range(1,N+1): s+=r**(n-1); q.pt(n,s,None,c,ms=7)
    return q
fig(2,'three','Factor between $-1$ and $1$: the sums settle. Otherwise they do not.',[run(.6,12,'$r=0.6$: sum 2.5',(0,3),1,B,2.5),run(-.6,12,'$r=-0.6$: sum 0.625',(0,1.2),.5,G,.625),run(1.1,12,'$r=1.1$: no sum',(0,24),8,O)],w=12.6,h=3.6)
b=P((-.6,8.8),(0,8.9),axes=False).seg((-.5,0),(8.7,0),K,2).arr((0,8),(0,.1),R,2.4).txt(.28,4.4,'8',c=R,fs=18)
x=0; h=6; w_=2.4
for i in range(5):
    u=np.linspace(0,1,60); b.op(lambda ax,x=x,h=h,w_=w_,u=u:ax.plot(x+w_*u,4*h*u*(1-u),color=B,lw=2.4)); b.dash((x+w_/2,0),(x+w_/2,h)); 
    if i<4: b.txt(x+w_/2,h+.45,['6','4.5','3.375','2.53'][i],c=B,fs=15)
    x+=w_; h*=.75; w_*=.86
fig(5,'ball','Down once: 8. Then each height twice: $2(6+4.5+3.375+\\dots)$.',[b],w=9,h=3.8)
p=P((-.06,1.06),(-.06,1.06),axes=False,eq=True); a=0;b=0;s=1
for i in range(6):
    h=s/2; p.rect(a,b+h,h,h,'#ffffff',K,1.5).rect(a+h,b,h,h,'#ffffff',K,1.5).rect(a,b,h,h,'#cfe2f5',B,2)
    if i<3: p.txt(a+h/2,b+h/2,['$\\frac{1}{4}$','$\\frac{1}{16}$','$\\frac{1}{64}$'][i],c=B,fs=[30,20,12][i],bg=False)
    a+=h; b+=h; s=h
fig(3,'thirds','In every step one of three equal squares is blue: $\\frac{1}{4}+\\frac{1}{16}+\\frac{1}{64}+\\dots=\\frac{1}{3}$.',[p],w=4.8,h=4.8)
z=P((0,41),(0,1.08),yl='missing part',xl='n',step=10,ystep=.5)
for r,c,xx,yy in((.5,G,4.4,.12),(.8,B,8.6,.24),(.95,O,20.5,.45)):
    z.f(lambda n,r=r:r**n,c,0,40,2.6).txt(xx,yy,f'$r={r}$',c=c,fs=16,ha='left')
z.dash((0,.01),(41,.01),R,1.2)
fig(6,'decays','The closer the factor is to 1, the longer the wait.',[z],w=7.6,h=3.6)
p=P((-2.4,2.4),(-2.3,2.3),axes=False,eq=True)
c=[(-2,-2),(2,-2),(2,2),(-2,2)]
for i in range(8):
    p.poly(c,['#cfe3f8','#fbe3c4'][i%2],K)
    c=[((c[j][0]+c[(j+1)%4][0])/2,(c[j][1]+c[(j+1)%4][1])/2) for j in range(4)]
fig(4,'squares','Each square has half the area of the one around it.',[p],w=4.4,h=4.2)
