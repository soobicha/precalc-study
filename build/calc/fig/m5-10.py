from numpy import *
sp=lambda p,t:(sin(p)*cos(t),sin(p)*sin(t),cos(p)); s=S3((-1.9,1.9),(-1.9,1.9),(-1.8,1.8),None,box=False,view=(-62,24),scale=(1,1,.95)).psurf(sp,(0,pi),(0,2*pi),c='#9cc3e6',n=(20,44),al=.55)
for a,b,c,t in(((.3,-.2,-1.7),(.3,-.2,1.7),R,'I'),((-1.8,.25,.3),(1.8,.25,.3),B,'II'),((.25,-1.8,-.3),(.25,1.8,-.3),G,'III')): s.seg3(a,b,c,4.4,lift=.0).t3(*(1.12*x for x in b),t,c=c,fs=17)
fig(1,'types','Each stick enters once and leaves once: type I, II and III.',[s],w=5.8,h=5)
