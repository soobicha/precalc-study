from numpy import *
def H_(t,f,z,zz): 
    s=S3((-1.5,1.5),(-1.5,1.5),z,t,ticks=False,box=False,view=(-58,28)).surf(f,n=30,al=.75); s.cur(lambda a:(.75*cos(a),.75*sin(a),f(.75*cos(a),.75*sin(a))),0,2*pi,O,3.4,lift=9).pt(0,0,f(0,0),None,c=R,lift=10); return s
fig(1,'hills','Positive, negative, zero. The orange ring shows the neighbors.',[H_('$\\Delta f>0$',lambda x,y:x*x+y*y,(0,4.5),0),H_('$\\Delta f<0$',lambda x,y:-x*x-y*y,(-4.5,0),0),H_('$\\Delta f=0$',lambda x,y:x*x-y*y,(-2.3,2.3),0)],w=12,h=4,ws=.02)
f=lambda x,y:1.6*exp(-((x+1.5)**2+y*y))-1.6*exp(-((x-1.5)**2+y*y)); g=lambda x,y:(-2*(x+1.5)*1.6*exp(-((x+1.5)**2+y*y))+2*(x-1.5)*1.6*exp(-((x-1.5)**2+y*y)),-2*y*f(x,y))
A=lambda t:P((-3.2,3.2),(-2.1,2.1),t,eq=True,axes=False)
fig(2,'field','Hill on the left, valley on the right.',[cmap(A('contour lines'),f,[-1.4,-1,-.6,-.25,-.05,.05,.25,.6,1,1.4],lab=False).txt(-1.5,0,'hill',fs=14).txt(1.5,0,'valley',fs=14),vfield(A('gradient'),g,n=13,c=B).pt(-1.5,0,None,c=R).pt(1.5,0,None,c=R)],w=10,h=3.8)
fig(3,'harmonic','Curving up in one direction, down in the other.',[S3((-2,2),(-2,2),(-4,4),'$x^2-y^2$',ticks=False,view=(-58,28)).surf(lambda x,y:x*x-y*y,n=34),S3((-1.5,1.5),(-pi,2*pi),(-4.5,4.5),'$e^x\\,\\cos y$',ticks=False,view=(-120,28)).surf(lambda x,y:exp(x)*cos(y),n=44)],w=10,h=4.6)
def gr_(m,t):
    p=P((0,3),(-.5,3.1),t,axes=False,eq=True)
    for i in range(3):
        for j in range(3):
            v=5 if (i,j)!=(1,1) else m; on=(i==1)or(j==1); p.rect(i,j,1,1,fc=O if (i,j)==(1,1) and m>5 else ('#eaf1f8' if on else '#f5f5f5'),ec='white',lw=2).txt(i+.5,j+.5,str(v),c=K if on else '#a5adb5',fs=18)
    return p.txt(1.5,-.3,'$20-4\\cdot%d=%d$'%(m,20-4*m),fs=17)
fig(4,'pixels','Sum of the four neighbors minus 4 times the center.',[gr_(5,None),gr_(9,None)],w=7,h=3.8)
