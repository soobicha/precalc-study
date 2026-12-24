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
fig(2,'sector','The area from 0 to $x$ is a sector and a triangle.',[q],w=5.8,h=4.9)
