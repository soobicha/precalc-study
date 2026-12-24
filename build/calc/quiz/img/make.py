"""python3 calc/quiz/img/make.py: the two pictures of the Calculus 3 quizzes"""
import os
import numpy as np, matplotlib
matplotlib.use('Agg'); import matplotlib.pyplot as plt
H=os.path.dirname(os.path.abspath(__file__)); plt.rcParams.update({'font.family':'DejaVu Sans','font.size':15})
AR=dict(arrowstyle='-|>',lw=3,mutation_scale=20,shrinkA=0,shrinkB=0)
X,Y=np.meshgrid(np.linspace(-1,6,300),np.linspace(-.6,4.2,300)); f=lambda x,y:5-np.sqrt((x-4)**2+1.6*(y-1.8)**2)
F,A=plt.subplots(figsize=(7,4.8)); c=A.contour(X,Y,f(X,Y),levels=[1,2,3,4],colors='#33414d',linewidths=2); A.clabel(c,fmt='%d',fontsize=15,manual=[(3.2,2.3),(3.1,3.2),(2.1,3.3),(.6,3.3)])
p=np.array([1.35,.9]); p[0]=4-np.sqrt(9-1.6*.9**2); g=np.array([-(p[0]-4)/3,-1.6*(p[1]-1.8)/3]); g/=np.hypot(*g); n=np.array([-g[1],g[0]]); d=(g+1.1*n)/np.hypot(1,1.1)
for v,col,t in((g,'#c0392b','a'),(-n,'#1f5fa8','b'),(-g,'#2e7d32','c'),(d,'#d9730d','d')):
    q=p+1.05*v; A.annotate('',q,p,arrowprops=dict(color=col,**AR)); A.text(*(p+1.27*v),t,color=col,ha='center',va='center',fontsize=18,style='italic',weight='bold')
A.plot(*p,'o',color='#222',ms=9,zorder=5); A.text(p[0]-.32,p[1]+.05,'P',fontsize=17,ha='right',va='center'); A.set_aspect('equal'); A.set(xlim=(-.6,6),ylim=(-.6,4.2),xlabel='x',ylabel='y'); F.tight_layout(); F.savefig(H+'/q-contour.png',dpi=130); plt.close()
F,Ax=plt.subplots(2,2,figsize=(7,7)); g=np.linspace(-1,1,6); X,Y=np.meshgrid(g,g)
for a,t,(U,V) in zip(Ax.flat,'ABCD',((X,Y),(-X,-Y),(Y,-X),(0*X+.75,0*X+.35))):
    a.quiver(X,Y,U,V,angles='xy',scale_units='xy',scale=4.2,width=.011,color='#1f5fa8',pivot='mid'); a.plot(0,0,'o',color='#c0392b',ms=8); a.set_title(t,fontsize=19,weight='bold'); a.set(xlim=(-1.3,1.3),ylim=(-1.3,1.3),xticks=[],yticks=[]); a.set_aspect('equal')
F.tight_layout(); F.savefig(H+'/q-fields.png',dpi=120)
