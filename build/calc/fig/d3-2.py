a=lambda x:3*x*x; b=lambda x:x*x+1
A_=P((-.3,1.75),(-.6,5.4),title='$y=3x^2$: fits',step=.5,ystep=1).f(a,B,-.3,1.32,lw=2.8).tan(a,.5,G,.35,3).tan(a,1,G,.28,3).pt(.5,.75,'slope 3, rule $\\frac{2\\cdot0.75}{0.5}=3$',c=G,dx=12,dy=-9).pt(1,3,'slope 6,\nrule $\\frac{2\\cdot3}{1}=6$',c=G,dx=12,dy=-12)
B_=P((-.3,1.75),(-.6,5.4),title="$y=x^2+1$: doesn't fit",step=.5,ystep=1).f(b,B,-.3,1.7,lw=2.8).tan(b,1,G,.42,3).tan(b,1,R,.42,3,m=4,ls='--').pt(1,2,None,c=K).txt(1.5,2.62,'slope 2',c=G,ha='left',fs=13.5).txt(1.02,3.75,'rule $\\frac{2\\cdot2}{1}=4$',c=R,ha='right',fs=13.5)
fig(1,'test',"The rule is $y'=\\frac{2y}{x}$. Left it fits at every point. Right it already fails at $x=1$.",[A_,B_],w=9.8,h=4)
p=P((-2.4,2.4),(-2.6,4.6),step=1,ystep=1)
for c,k in((1.2,B),(.5,B),(.15,B),(0,R),(-.15,G),(-.5,G),(-1.2,G)): p.f(lambda x,c=c:x+1+c*np.exp(x),k,lw=3 if c==0 else 2)
import numpy as np
p.txt(2.46,3.42,'$y=x+1$\n($C=0$)',c=R,ha='left',fs=13).txt(-.75,3.55,'$C>0$',c=B,fs=14,bg=True).txt(.55,-1.75,'$C<0$',c=G,fs=14,ha='left',bg=True)
fig(3,'family',"Solutions of $y'=y-x$ are $y=x+1+Ce^x$. Each $C$ gives one curve.",[p],w=6.8,h=4.5)
fig(2,'cross','Slope and rule agree only at $x=1.5$. That is not enough.',[P((-.3,3.4),(-.4,6.6),step=.5,ystep=1).f(lambda x:3+0*x,G,-.2,3.2,lw=2.8).f(lambda x:2*x,O,-.2,3.2,lw=2.8).pt(1.5,3).txt(.45,3.4,"slope $f'(x)=3$",c=G,fs=14).txt(2.35,5.7,'rule $f(x)-x=2x$',c=O,fs=14,ha='right')],w=6,h=3.4)
fig(4,'exps',"Both are solutions of $y''-y'-6y=0$.",[P((-1.3,1.3),(-.3,6.4),step=1,ystep=2).f(lambda x:np.exp(3*x),B,-1.25,.61,lw=2.8).f(lambda x:np.exp(-2*x),G,-.92,1.25,lw=2.8).txt(.85,4.4,'$e^{3x}$',c=B,fs=17).txt(-1.1,3.4,'$e^{-2x}$',c=G,fs=17)],w=5.6,h=3.2)
q_=P((-3.9,3.9),(-.5,4.4),title=r'$y=\sqrt{12-x^2}$: fits',step=1,ystep=1).f(lambda x:np.sqrt(np.maximum(12-x*x,0)),B,-3.464,3.464,lw=2.8).tan(lambda x:np.sqrt(12-x*x),2,G,.7,3).pt(2,8**.5,c=G).txt(2.1,3.7,r'slope $=-\frac{x}{y}$',c=G,ha='left',fs=14)
r_=P((-1,12.9),(-.5,4.4),title=r'$y=\sqrt{12-x}$: does not fit',step=3,ystep=1).f(lambda x:np.sqrt(np.maximum(12-x,0)),B,-1,12,lw=2.8).tan(lambda x:np.sqrt(12-x),3,G,2,3).tan(lambda x:np.sqrt(12-x),3,R,1.1,3,m=-1,ls='--').pt(3,3).txt(5.3,3.1,r'slope $-\frac{1}{6}$',c=G,ha='left',fs=14).txt(4.2,1.6,'rule $-1$',c=R,ha='left',fs=14)
fig(5,'circles',"The rule is $y'=-\\frac{x}{y}$. One square makes the difference.",[q_,r_],w=9.8,h=3.4)
