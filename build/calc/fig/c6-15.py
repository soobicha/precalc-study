from math import *
q=P((0,12),(0,6),axes=False).rect(3.6,4.5,4.8,1.2,'white',K,1.8).txt(6,5.1,'Is there an odd power?',fs=16).arr((4.8,4.4),(2.9,3.2),B,2.6).arr((7.2,4.4),(9.1,3.2),O,2.6).txt(3.2,4,'yes',c=B,fs=15).txt(8.8,4,'no',c=O,fs=15)
q.rect(.2,.7,5.4,2.4,'#cfe2f5',B,1.8).txt(2.9,1.9,'split off one factor for $du$,\nthe rest with\n$\\sin^2x+\\cos^2x=1$',c=B,fs=14).rect(6.4,.7,5.4,2.4,'#fbe3cd',O,1.8).txt(9.1,2.5,'double angle:',c=O,fs=14).txt(9.1,1.4,r'$\sin^2x=\frac{1-\cos(2x)}{2}$',c=O,fs=17)
fig(1,'choose','One question decides.',[q],w=7.6,h=3.8)
T=[(pi/2,r'$\frac{\pi}{2}$'),(pi,r'$\pi$'),(3*pi/2,r'$\frac{3\pi}{2}$'),(2*pi,r'$2\pi$')]
s2=lambda x:sin(x)**2; c2=lambda x:cos(x)**2
fig(2,'half','$\\sin^2x$ is a wave around one half, twice as fast as $\\sin x$.',[P((0,7),(-1.3,1.45),None,xt=T,yt=[(-1,'$-1$'),(.5,r'$\frac{1}{2}$'),(1,'1')]).f(sin,'#9aa5b1',0,2*pi,lw=2,ls='--').f(s2,B,0,2*pi,lw=3.2).dash((0,.5),(2*pi,.5),O).txt(2.35,1.22,'$\\sin^2x$',c=B,fs=16).txt(5.6,-1.05,'$\\sin x$',c='#6b7580',fs=16)],w=7,h=3.5)
half=lambda x:.5
p=P((0,7),(0,1.3),None,xt=T,yt=[(.5,r'$\frac{1}{2}$'),(1,'1')]).rect(0,0,2*pi,.5,'#cfe2f5',B,0)
for a,b in ((0,pi/4),(3*pi/4,5*pi/4),(7*pi/4,2*pi)): p.area(c2,a,b,G,g=half)
for a,b in ((pi/4,3*pi/4),(5*pi/4,7*pi/4)): p.area(half,a,b,R,g=c2)
fig(3,'rect','The green hills fit into the red valleys. The area is $2\\pi\\cdot\\frac{1}{2}=\\pi$.',[p.f(c2,B,0,2*pi,lw=3).seg((0,.5),(2*pi,.5),O,2)],w=7,h=3)
q=P((0,12),(0,5),axes=False).txt(1.2,3.9,r'$\cos^4x$',c=B,fs=20).arr((2.3,3.9),(3.6,3.9),K,2.2).txt(6.7,3.9,r'$\frac{1+2\cos(2x)+\cos^2(2x)}{4}$',c=B,fs=20).arr((8.1,3.2),(8.1,2),O,2.4).txt(8.4,2.6,'once more',c=O,fs=14,ha='left').txt(6.2,1.2,r'$\frac{3}{8}+\frac{\cos(2x)}{2}+\frac{\cos(4x)}{8}$',c=O,fs=21)
fig(4,'fourth','The double angle twice: from $x$ to $2x$ to $4x$.',[q],w=7.4,h=3.1)
