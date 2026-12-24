from numpy import *
def L3(t,f,z,k=.8):
    s=S3((-1.5,1.5),(-1.5,1.5),z,t,ticks=False,box=False,view=(-58,26)).surf(f,n=30,al=.85); s.face3([(i*k,j*k,f(0,0)) for i,j in((-1,-1),(1,-1),(1,1),(-1,1))],fc=O,ec=O,lw=1.4,al=.45).pt(0,0,f(0,0),None,c=R,lift=10); return s
fig(1,'three','The gradient is $(0,0)$ at all three points.',[L3('peak',lambda x,y:2-x*x-y*y,(-2.5,2.3)),L3('valley',lambda x,y:x*x+y*y,(-.3,4.5)),L3('saddle',lambda x,y:x*x-y*y,(-2.4,2.4))],w=12,h=4,ws=.02)
def S_(t,f,z): return S3((-1,1),(-1,1),z,t,ticks=False,box=False,view=(-58,28)).surf(f,n=28,al=.85)
r=sqrt(1/6.)
fig(2,'count','Red: gradient $(0,0)$.',[S_('none',lambda x,y:-(x+y)/2,(-1.1,1.1)),S_('one',lambda x,y:x*x-y*y,(-1.1,1.1)).pt(0,0,0,None,c=R,lift=9),S_('two',lambda x,y:2*x**3-x+y*y/2,(-1.1,1.6)).pt(r,0,2*r**3-r,None,c=R,lift=9).pt(-r,0,-2*r**3+r,None,c=R,lift=9),S_('infinitely many',lambda x,y:x*x,(-.2,1.3)).cur(lambda t:(0,t,0),-1,1,R,4,lift=9)],cols=4,w=14,h=3.7,ws=.02)
def Q_(p): return S3((-1.3,1.3),(-1.3,1.3),(-3.4,7),'$p=%d$'%p,ticks=False,box=False,view=(-20,28)).surf(lambda x,y:x*x+y*y+p*x*y,n=30,al=.88).cur(lambda t:(t,0,t*t),-1.3,1.3,K,1.8,lift=5).cur(lambda t:(0,t,t*t),-1.3,1.3,K,1.8,lift=5).cur(lambda t:(t,-t,(2-p)*t*t),-1.3,1.3,R,3.2,lift=6)
fig(3,'mixed','Black: along the axes it always goes up. Red: along the diagonal the mixed term can win.',[Q_(0),Q_(2),Q_(4)],w=12,h=4,ws=.02)
