from math import *
p=P((0,14),(0,5),axes=False)
for i,(t,w,r,d,c,f) in enumerate((('$x^3$','variable below,\nnumber above','power rule','$3x^2$',B,'#e3edf8'),('$3^x$','number below,\nvariable above','exponential rule','$3^x\\,\\ln3$',G,'#e4f2e4'),('$x^x$','variable below\nand above','take ln first','$x^x(\\ln x+1)$',R,'#fbe6e2'))):
    x=2.4+4.6*i; p.rect(x-2.1,.2,4.2,4.6,'white',c).rect(x-2.1,3.5,4.2,1.3,f,c).txt(x,4.12,t,c=c,fs=24).txt(x,2.75,w,fs=12.5).txt(x,1.75,r,c=c,fs=14).txt(x,.85,d,fs=18)
fig(1,'idea','First look at where the variable is.',[p],w=8.6,h=3.4)
q=P((0,2.15),(0,3.6),None,step=.5,ystep=1).f(lambda x:x**x,B,.004,2,lw=2.8).tan(lambda x:x**x,1,R,half=.75).pt(1,1,'$(1,1)$, slope 1',c=R,dx=12,dy=-14,ha='left').pt(1/e,(1/e)**(1/e),None,c=G).txt(.62,.25,'lowest point at $x=\\frac{1}{e}$',c=G,ha='left',fs=13,bg='white').hole(0,1).txt(1.45,2.9,'$y=x^x$',c=B,fs=17)
fig(2,'xx','$y=x^x$ for $x>0$. It falls first, then it rises faster and faster.',[q],w=6.6,h=4.2)
r=P((0,16),(0,6.4),axes=False)
def bx(x,y,w,t,c,f,fs=17): r.rect(x-w/2,y-.62,w,1.24,f,c).txt(x,y,t,c=c,fs=fs)
r.rect(5.1,4.4,5.8,1.9,'#ececec',K).txt(8,5.32,'$\\ln\\ \\frac{x^3\\,\\sqrt{x+1}}{(x-2)^4}$',fs=22)
for x,a,b,s,c,f in((2.5,'$3\\ln x$','$\\frac{3}{x}$','',B,'#e3edf8'),(8,'$\\frac{1}{2}\\ln(x+1)$','$\\frac{1}{2(x+1)}$','+',G,'#e4f2e4'),(13.5,'$4\\ln(x-2)$','$\\frac{4}{x-2}$','−',R,'#fbe6e2')):
    bx(x,2.75,4.1,a,c,f); r.arr((8+(x-8)*.42,4.35),(x,3.45),c,1.8).arr((x,2.05),(x,1.4),c,1.8).txt(x,.65,b,c=c,fs=21)
    if s: r.txt(x-2.75,2.72,s,fs=20).txt(x-2.75,.62,s,fs=20)
fig(3,'ln','The logarithm turns multiplying into adding, and powers into factors.',[r],w=8.8,h=3.9)
