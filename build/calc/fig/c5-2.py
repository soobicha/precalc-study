from math import *
import numpy as np
q0=2.4+1.25*sin(1.25*4.35)
f=lambda x: 2.4+1.25*sin(1.25*(x-.25)) if x<4.6 else (q0+(5.9-q0)*((x-4.6)/1.4)**1.25 if x<=6 else 5.9-1.7*(x-6)**.95)
t,b=.25+pi/2/1.25,.25+3*pi/2/1.25
p=P((0,8),(0,7),None,xt=[],yt=[]).f(f,B,.3,7.5,lw=3,n=1500).seg((t-.9,3.65),(t+.9,3.65),R,2.6).seg((b-.8,1.15),(b+.8,1.15),R,2.6).pt(t,3.65,None,c=R).pt(b,1.15,None,c=R).pt(6,5.9,None,c=O).txt(t,4.15,"$f'=0$",c=R,fs=16).txt(b,.55,"$f'=0$",c=R,fs=16).txt(6,6.5,"$f'$ undefined",c=O,fs=15)
fig(1,'idea','Every top and every bottom between the ends is a critical point.',[p],w=7,h=4.1)
g=lambda x:2.5+1.5*sin(1.3*x-.6)+.12*x
xs=np.linspace(.4,5.4,4000); ys=[g(v) for v in xs]; M,m=xs[int(np.argmax(ys))],xs[int(np.argmin(ys))]
u=P((0,6),(0,6),'continuous, closed: both exist',xt=[(.4,'$a$'),(5.4,'$b$')],yt=[]).f(g,B,.4,5.4,lw=3).pt(.4,g(.4),None,c=B).pt(5.4,g(5.4),None,c=B).pt(M,g(M),'highest',c=R,dx=0,dy=9,ha='center').pt(m,g(m),'lowest',c=G,dx=0,dy=-20,ha='center')
k=lambda x:5-.45*(x-2.8)**2
v=P((0,6),(0,6),'a hole: no highest value',xt=[(.4,'$a$'),(5,'$b$')],yt=[(5,'5')]).f(k,B,.4,5,lw=3).hole(2.8,5).pt(2.8,1.3,None,c=B).pt(.4,k(.4),None,c=B).pt(5,k(5),None,c=B).txt(2.8,2.95,'4.9, 4.99, 4.999, …\nnever 5',c=R,fs=11.5)
w=P((0,5),(0,5),'open interval: neither',step=1,ystep=1).f(lambda x:x,B,1,4,lw=3).hole(1,1).hole(4,4).txt(1.7,3.7,'3.9, 3.99, 3.999, …',c=R,fs=12)
fig(2,'evt','The theorem needs a continuous function and a closed interval.',[u,v,w],w=10.8,h=3.5,cols=3)
a=P((-2,2),(-4,4),'$x^3$',step=1,ystep=2).f(lambda x:x**3,B,-1.55,1.55,lw=3).seg((-.75,0),(.75,0),R,3).pt(0,0,None,c=R).txt(-1.15,2.7,'critical point,\nno extremum',c=R,fs=11)
c=P((-2,2),(-1,3),'$|x|$',step=1,ystep=1).f(abs,B,-1.9,1.9,lw=3,n=801).pt(0,0,None,c=R).txt(1.05,2.55,'critical point,\nminimum',c=R,fs=12)
d=P((-2,2),(-1,7),'$1/x^2$',step=1,ystep=2).f(lambda x:1/x**2,B,-2,-.38,lw=3).f(lambda x:1/x**2,B,.38,2,lw=3).txt(1.45,4.6,'no value at 0:\nnot critical',c=O,fs=12)
fig(3,'candidates','Zero or undefined makes a candidate, but only if the function has a value there.',[a,c,d],w=10.4,h=3.4,cols=3)

import numpy as np
from scipy.interpolate import PchipInterpolator, CubicHermiteSpline
X_=[0.4,2,4,6.4,8.6]; Y_=[1.7,3.4,.9,4.9,2.6]
L_=CubicHermiteSpline(X_,Y_,[1.6,0,0,0,-1.3])
a=P((0,9.6),(0,6),None,xt=[],yt=[]).f(lambda x:float(L_(x)),B,.4,8.6,lw=3,n=500)
for n,x0,y0,c_,dx,dy in zip('ABCDE',X_,Y_,[O,G,R,G,O],[-4,0,0,0,10],[-24,12,-26,12,2]): a.pt(x0,y0,n,c=c_,dx=dx,dy=dy,ha='center' if n!='E' else 'left',fs=18)
a.txt(2,4.45,'relative\nmaximum',c=G,fs=13).txt(6.4,5.75,'absolute maximum',c=G,fs=13).txt(5.2,.42,'absolute minimum',c=R,fs=13,ha='left')
fig(0,'landscape','B is only the highest point close by. D is the highest of all.',[a],w=7.2,h=4)
F_=lambda x:x**3/3-2*x*x+3*x+1
u=P((-.6,4.6),(-.6,3.6),'$f(x)=\\frac{x^3}{3}-2x^2+3x+1$',step=1,ystep=1).f(F_,B,-.35,4.3,lw=3).tan(F_,1,R,half=.7).tan(F_,3,R,half=.7).pt(1,F_(1),None,c=R).pt(3,1,None,c=R).dash((1,0),(1,F_(1))).dash((3,0),(3,1))
v=P((-.6,4.6),(-1.6,3.6),"$f'(x)=(x-1)(x-3)$",step=1,ystep=1).f(lambda x:(x-1)*(x-3),G,-.13,4.13,lw=3).pt(1,0,None,c=R).pt(3,0,None,c=R)
fig(0,'pair','The zeros of the derivative are the level places of the function.',[u,v],w=9.6,h=3.9,cols=2)
A1=CubicHermiteSpline([.2,1.5,4],[1.2,3.6,1.2],[2.2,0,-1.1]); A2=CubicHermiteSpline([4,6,7.75],[1.2,2.8,6],[1.2,0,5.5]); A3=lambda x:1.6+.9*(1/(x-8)-1)**2 if x<9 else 1.6+1.1*(x-9)**2
r=P((0,10.6),(0,6.3),None,xt=[(1.5,'1.5'),(4,'4'),(6,'6'),(8,'8'),(9,'9')],yt=[]).f(lambda x:float(A1(x)),B,.2,4,lw=3).f(lambda x:float(A2(x)),B,4,7.73,lw=3).f(A3,B,8.314,10.4,lw=3).dash((8,0),(8,6))
for x0,y0 in((1.5,3.6),(6,2.8),(9,1.6)): r.seg((x0-.55,y0),(x0+.55,y0),R,2.6).pt(x0,y0,None,c=R)
r.pt(4,1.2,None,c=R).txt(4,.62,'corner',c=R,fs=13).txt(1.5,4.05,'level',c=R,fs=13).txt(6,3.3,'level',c=R,fs=13).txt(9.1,1.0,'level',c=R,fs=13)
fig(0,'readcrit','Four critical points. At 8 the function does not exist.',[r],w=7.6,h=4)
