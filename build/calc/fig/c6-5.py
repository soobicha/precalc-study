f=lambda x:x*x
def m(n,v):
    p=P((.4,4.4),(0,18),'$n=%d$: %s'%(n,v),axes=False).bars(f,1,4,n,'right').f(f,B,.6,4.12,lw=3).seg((.5,0),(4.4,0),K,1.6).txt(1,-1.1,'1',fs=14).txt(4,-1.1,'4',fs=14)
    return p
fig(1,'idea','The staircase gets closer to the curve. The sums run toward 21.',[m(4,'26.91'),m(12,'22.91'),m(60,'21.38')],w=9.6,h=3.4)
d=P((0,16),(0,7),axes=False).txt(4.6,5.2,'$\\lim_{n\\to\\infty}\\;\\sum_{i=1}^{n}$',fs=25,c=R).txt(9.1,5.35,'$f(x_i)$',fs=25,c=B).txt(12.0,5.35,'$\\Delta x$',fs=25,c=O).txt(5.1,1.4,'$\\int_a^b$',fs=34,c=R).txt(9.1,1.5,'$f(x)$',fs=25,c=B).txt(12.0,1.5,'$dx$',fs=25,c=O).arr((5.1,3.8),(5.1,2.7),R,2.4).arr((9.1,4.6),(9.1,2.4),B,2.4).arr((12.0,4.6),(12.0,2.4),O,2.4).txt(1.6,5.2,'sum',c=D,fs=15).txt(1.6,1.5,'integral',c=D,fs=15)
fig(2,'dictionary','Each part of the sum has its partner in the integral.',[d],w=8,h=3.4)
g=lambda x:x**3
s=dict(step=2,ystep=250)
fig(3,'shift','Both integrals are correct. It is the same region.',[P((-.5,10.9),(0,1080),'$x^3$ from 4 to 10',**s).area(g,4,10,O).f(g,B,0,10.15,lw=3),P((-.5,10.9),(0,1080),'$(4+x)^3$ from 0 to 6',**s).area(lambda x:g(4+x),0,6,O).f(lambda x:g(4+x),B,-.4,6.15,lw=3)],w=9.4,h=3.4)
