from math import atan2,degrees
def t(ttl,w,h,hy,op,ad,c1,c2,c3):
    q=P((-.5,4.6),(-.8,3.2),ttl,axes=False,eq=True).poly([(0,0),(w,0),(w,h)],'#f4f8fc',K,2.2).rect(w-.26,0,.26,.26,None,K,1.2)
    q.op(lambda ax:ax.add_patch(__import__('matplotlib.patches',fromlist=['Arc']).Arc((0,0),1.5,1.5,theta1=0,theta2=degrees(atan2(h,w)),color=O,lw=2)))
    return q.txt(1.0,.29,'$\\theta$',c=O,fs=16).txt(w/2,-.42,ad,c=c3,fs=15).txt(w+.13,h/2,op,c=c2,fs=15,ha='left').txt(w/2-.25,h/2+.42,hy,c=c1,fs=15,rot=degrees(atan2(h,w)))
fig(1,'tri','Which side is the hypotenuse? That decides the substitution.',[t('$x=a\\sin\\theta$',3.1,2.3,'$a$','$x$','$\\sqrt{a^2-x^2}$',B,R,G),t('$x=a\\tan\\theta$',3.1,2.3,'$\\sqrt{a^2+x^2}$','$x$','$a$',G,R,B),t('$x=a\\sec\\theta$',3.1,2.3,'$x$','$\\sqrt{x^2-a^2}$','$a$',R,G,B)],w=8.6,h=2.9)
f=lambda x:sqrt(max(0,16-x*x)); x0=2.6; y0=f(x0)
import numpy as np
A_=np.linspace(atan2(y0,x0),pi/2,40)
q=P((0,4.8),(0,4.6),xt=[(x0,'$x$'),4],yt=[4],eq=True).poly([(0,0)]+[(4*cos(a),4*sin(a)) for a in A_],'#fbe3cd',O,1.8).poly([(0,0),(x0,0),(x0,y0)],'#cfe2f5',B,1.8).f(f,K,0,4,lw=3,n=3000).txt(.75,2.5,'sector\n$8\\theta$',c=O,fs=15).txt(1.75,.85,'triangle\n$\\frac{1}{2}x\\sqrt{16-x^2}$',c=B,fs=14).txt(.3,1.05,'$\\theta$',c=O,fs=16)
fig(3,'sector','The area from 0 to $x$ is a sector and a triangle.',[q],w=5.8,h=4.9)
fig(2,'back','Every function of $\\theta$ is a fraction of two sides.',[P((-.6,5.2),(-.9,3.6),axes=False).seg((0,0),(4,0),K).seg((4,0),(4,3),K).seg((0,0),(4,3),K).txt(2,-.42,r'$\sqrt{25-x^2}$',c=O,fs=17).txt(4.35,1.5,'$x$',c=B,fs=17).txt(1.7,1.75,'$5$',c=K,fs=17).txt(.95,.28,r'$\theta$',c=R,fs=17),table([[r'$\sin\theta=\frac{x}{5}$',r'$\csc\theta=\frac{5}{x}$'],[r'$\cos\theta=\frac{\sqrt{25-x^2}}{5}$',r'$\sec\theta=\frac{5}{\sqrt{25-x^2}}$'],[r'$\tan\theta=\frac{x}{\sqrt{25-x^2}}$',r'$\cot\theta=\frac{\sqrt{25-x^2}}{x}$']],w=5,h=2.6)],w=9.6,h=3.0)
fig(5,'chain','Two substitutions there, two back. The last one is undone first.',[P((0,10),(-1.2,1.8),axes=False).rect(0.2,0,1.8,1,fc=L,ec=B).txt(1.1,.5,'$x$',c=B,fs=20).rect(4.1,0,1.8,1,fc=L,ec=O).txt(5,.5,r'$\theta$',c=O,fs=20).rect(8,0,1.8,1,fc=L,ec=G).txt(8.9,.5,'$u$',c=G,fs=20).arr((2.1,.75),(4.0,.75),K).arr((6,.75),(7.9,.75),K).arr((4.0,.25),(2.1,.25),R).arr((7.9,.25),(6,.25),R).txt(3.05,1.15,r'$x=2\sin\theta$',fs=14).txt(6.95,1.15,r'$u=\cos\theta$',fs=14).txt(3.05,-.3,'triangle',c=R,fs=14).txt(6.95,-.3,r'$\cos\theta$ for $u$',c=R,fs=14)],w=8,h=2.5)
q=P((0,6.9),(0,6.6),xl='x',yl='y',step=3,ystep=3,eq=True).f(lambda x:sqrt(max(0,36-x*x)),K,0,6,2.4)
_s=np.linspace(0,np.pi/6,30); q.poly([(0,0)]+[(6*sin(t_),6*cos(t_)) for t_ in _s],'#cfe3f7',B).poly([(0,0),(3,0),(3,27**.5)],'#fbe3c4',O).txt(.85,4.1,'sector\n$3\\pi$',c=B,fs=14,bg=False).txt(2.15,1.35,'triangle',c=O,fs=14,bg=False).txt(.42,1.7,'30°',c=B,fs=12,bg=False).txt(4.6,2.6,'radius 6',c=D,fs=13)
fig(4,'cut','The area from 0 to 3 under the circle, in two pieces.',[q],w=4.6,h=4.2)
