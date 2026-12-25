import numpy as np
def two(b,yr,t,ys):
    p=P((0,21),yr,title=t,xl='n',yl='S',step=5,ystep=ys); s=u=0
    for n in range(1,21): s+=(-1)**(n+1)*b(n); u+=b(n); p.pt(n,u,None,O,ms=6).pt(n,s,None,B,ms=6)
    return p
a=two(lambda n:1/n**2,(0,2),'$\\frac{1}{n^2}$: absolute',.5).txt(14,1.8,'without signs: 1.645',c=O,fs=14).txt(14,.62,'with signs: 0.822',c=B,fs=14)
b=two(lambda n:1/n,(0,4.2),'$\\frac{1}{n}$: conditional',1).txt(10,3.9,'without signs: grows',c=O,fs=14).txt(14,.25,'with signs: 0.693',c=B,fs=14)
fig(1,'pair','Orange: all terms positive. Blue: with alternating signs.',[a,b],w=10.8,h=4)
p=P((0,12),(0,6.6),axes=False)
def q(x,y,t,c,w=3.6,f='white'): p.rect(x-w/2,y-.42,w,.84,f,c,2).txt(x,y,t,c=K if f=='white' else c,fs=15)
q(3,6,'terms to 0 ?',B); q(3,4,'converges without signs ?',B,5.2); q(3,2,'converges with signs ?',B,5.2)
q(9.6,6,'divergent',R,3.4,'#fbe9e7'); q(9.6,4,'absolute',G,3.4,'#e9f4ea'); q(9.6,2,'conditional',O,3.4,'#fdf3e7'); q(3,.45,'divergent',R,3.4,'#fbe9e7')
p.arr((4.9,6),(7.8,6),K,2).arr((5.7,4),(7.8,4),K,2).arr((5.7,2),(7.8,2),K,2).arr((3,5.5),(3,4.5),K,2).arr((3,3.5),(3,2.5),K,2).arr((3,1.5),(3,.95),K,2)
for x,y,t in((6.3,6.3,'no'),(6.7,4.3,'yes'),(6.7,2.3,'yes'),(3.45,5,'yes'),(3.4,3,'no'),(3.4,1.22,'no')): p.txt(x,y,t,c=D,fs=14)
fig(3,'tree','Ask in this order. You often finish after the second question.',[p],w=8.4,h=4.9)
p=P((0,10),(0,5.2),axes=False)
for x0,t,c,a,b,ta,tb in((.2,'$\\frac{(-1)^{n+1}}{n^2}$: absolute',G,1.234,.411,'1.234','0.411'),(5.2,'$\\frac{(-1)^{n+1}}{n}$: conditional',O,3.6,3.6,'$\\infty$','$\\infty$')):
    p.txt(x0+2.2,4.75,t,c=c,fs=17)
    for dx,h,cc,s,l in((.3,a,B,ta,'plus'),(2.4,b,R,tb,'minus')):
        p.rect(x0+dx,.6,1.8,max(h,.4) if h<3 else 3,'#cfe2f5' if cc==B else '#f6d5d1',cc,2).txt(x0+dx+.9,.25,l,c=cc,fs=14).txt(x0+dx+.9,.6+(h if h<3 else 1.5)+(.35 if h<3 else 0),s,c=cc,fs=18 if h<3 else 26,bg=False)
fig(2,'boxes','Left both boxes are finite. Right both are infinite.',[p],w=8.4,h=4)
p=P((-2.6,2.6),(-1.2,1.3),axes=False).arr((-2.5,0),(2.5,0),K,1.5).seg((-1,0),(1,0),G,8).hole(1,0,None,R,ms=13).pt(-1,0,None,O,ms=13).txt(0,.42,'absolute',c=G,fs=16).txt(-1,.8,'conditional',c=O,fs=16).txt(1.05,.8,'divergent',c=R,fs=16).txt(-1.9,-.72,'divergent',c=D,fs=14).txt(1.9,-.72,'divergent',c=D,fs=14).txt(2.45,-.3,'$x$',fs=17)
for v in(-1,0,1): p.txt(v,-.36,str(v),fs=15)
fig(6,'border','$\\sum\\frac{x^n}{n}$: inside absolute, on the border it depends.',[p],w=7.4,h=2.8)
def _cd(ax):
    ax.set_xlim(0,12); ax.set_ylim(0,4); ax.axis('off')
    from matplotlib.patches import FancyBboxPatch as _F
    for i,(t_,c_,ls_) in enumerate((('absolute',G,['without signs: finite','one proof']),('conditional',O,['without signs: infinite','with signs: converges','two proofs']),('divergent',R,['terms don\'t go to 0','(or another test)','one proof']))):
        ax.add_patch(_F((.2+4*i,.3),3.5,3.3,boxstyle='round,pad=0,rounding_size=.15',fc='white',ec=c_,lw=2.2))
        ax.text(1.95+4*i,3.05,t_,ha='center',fontsize=17,color=c_,weight='bold')
        for j,s_ in enumerate(ls_): ax.text(1.95+4*i,2.3-.62*j,s_,ha='center',fontsize=12.5,color=D,weight='bold' if 'proof' in s_ else 'normal')
fig(4,'proofs','What you have to show for each of the three words.',[P((0,1),(0,1),axes=False).op(_cd)],w=8,h=2.8)
p=P((-1.5,3.6),(-1.2,1.4),axes=False).seg((-1.4,0),(0,0),R,5).seg((0,0),(1,0),O,5).arr((1,0),(3.4,0),G,4)
for x in (0,1,2,3): p.txt(x,-.42,str(x),fs=16,bg=False)
p.pt(0,0,None,R,ms=9).pt(1,0,None,O,ms=9).txt(-.8,.45,'divergent',c=R,fs=15,bg=False).txt(.5,.75,'conditional',c=O,fs=15,bg=False).txt(2.2,.45,'absolute',c=G,fs=15,bg=False).txt(1,-.95,'$p$ in $\\sum\\frac{(-1)^n}{n^p}$',fs=16,bg=False)
fig(5,'line','The exponent decides. 0 belongs to red, 1 to orange.',[p],w=7,h=2.7)
