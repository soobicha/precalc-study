from math import *
p=P((0,18),(0,4.2),axes=False)
N=('draw','name','connect','differentiate','put in','answer')
for i,(t,c,f) in enumerate(zip(N,(K,K,B,R,G,K),('#ececec','#ececec','#e3edf8','#fbe6e2','#e4f2e4','#ececec'))):
    x=1.5+3*i; p.rect(x-1.3,1.9,2.6,1.4,f,c).txt(x,2.6,t,c=c,fs=13)
    if i<5: p.arr((x+1.33,2.6),(x+1.67,2.6),K,1.8)
p.txt(5.9,1.05,'only letters, no numbers for things that change',c=R,fs=12.5).txt(14.9,1.05,'now the numbers',c=G,fs=12.5).seg((.2,1.5),(11.8,1.5),R,1.6).seg((12.2,1.5),(17.8,1.5),G,1.6)
fig(1,'idea','Six steps. The numbers of “this moment” come in after differentiating.',[p],w=10,h=2.6)
q=P((-4.4,9.6),(-.7,5.2),axes=False,eq=True)
q.poly([(-1.4,2.8),(1.4,2.8),(0,0)],'#cfe0f3',B,1.6).seg((-2,4),(0,0),K,2.6).seg((2,4),(0,0),K,2.6).seg((-2,4),(2,4),D,1.4,'--').seg((0,0),(0,4),D,1.4,'--').seg((0,2.8),(1.4,2.8),R,3).seg((0,4),(2,4),O,3).txt(1,4.35,'2',c=O,fs=16).txt(.7,2.42,'$r$',c=R,fs=17).arr((-2.6,0),(-2.6,4),O,1.6,both=True).txt(-3.0,2,'4',c=O,fs=16).txt(-.32,1.7,'$h$',c=R,fs=17).txt(4.2,3.2,'similar triangles:',ha='left',fs=15).txt(4.2,2.1,'$\\frac{r}{h}=\\frac{2}{4}$',ha='left',fs=21).txt(4.2,.9,'so  $r=\\frac{h}{2}$',ha='left',fs=19)
fig(2,'cone','The water has the same shape as the cup. That removes the letter $r$.',[q],w=7.6,h=3.6)
r=P((-1.2,13.6),(-1.5,7),axes=False,eq=True)
r.seg((-.8,0),(13,0),D,1.6).seg((0,0),(0,6),K,4).pt(0,6,None,c=O,ms=12).seg((0,6),(12,0),O,1.8,'--').seg((8,0),(8,2),B,5).pt(8,2,None,c=B,ms=8).seg((8,0),(12,0),R,4).arr((0,-.55),(8,-.55),B,1.6,both=True).arr((8,-.55),(12,-.55),R,1.6,both=True).txt(4,-1.1,'$x$',c=B,fs=17).txt(10,-1.1,'$s$',c=R,fs=17).txt(-.6,3,'6',fs=16).txt(7.5,.95,'2',c=B,fs=16).txt(5.6,5.6,'$\\frac{6}{x+s}=\\frac{2}{s}$',ha='left',fs=21)
fig(3,'shadow','The large and the small triangle have the same angles, so the ratios of their sides are equal.',[r],w=7.6,h=4.1)
