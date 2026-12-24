X=lambda t:2*t; Y=lambda t:4*t-t*t
a=P((-.4,9),(-.5,5),step=2,ystep=1).par(X,Y,0,4,B,3).arr((0,0),(2,3),R,3).arr((0,0),(6,3),O,3).txt(.55,1.95,'$\\mathbf{r}(1)$',c=R,fs=17).txt(3.9,1.4,'$\\mathbf{r}(3)$',c=O,fs=17).pt(2,3,'$(2,3)$',c=K,dx=-6,dy=9,ha='right').pt(6,3,'$(6,3)$',c=K,dx=8,dy=6)
fig(1,'arrows','Every arrow starts at the origin. The tips draw the path.',[a],w=6.8,h=3.9)
b=P((1.2,5.4),(2.3,5.6),step=1,ystep=1).par(X,Y,.6,2.6,B,3).arr((2,3),(4,4),D,2.6).arr((2,3),(4,4.5),O,2.6).arr((2,3),(4,5),R,3.4).pt(2,3,'$\\mathbf{r}(1)$',c=K,dx=8,dy=-20,fs=16).pt(3,3.75,None,c=O).pt(4,4,None,c=D).txt(4.12,3.45,'$h=1$: $(2,1)$',c=D,ha='left',fs=14).txt(4.12,4.5,'$h=0.5$: $(2,1.5)$',c=O,ha='left',fs=14).txt(4.12,5.08,'limit: $(2,2)$',c=R,ha='left',fs=14)
fig(2,'secant','Change divided by $h$. For small $h$ the arrow becomes the tangent.',[b],w=6.6,h=4.5)
c=P((-.4,9),(-.9,5.6),step=2,ystep=1).par(X,Y,0,4,B,3)
for t in(1,2,3): c.arr((X(t),Y(t)),(X(t)+1.3,Y(t)+.65*(4-2*t)),G,3).arr((X(t),Y(t)),(X(t),Y(t)-1.3),R,3).pt(X(t),Y(t),None,c=K)
c.txt(3.25,5,"$\\mathbf{r}'$",c=G,fs=18).txt(1.65,2.2,"$\\mathbf{r}''$",c=R,fs=18)
fig(3,'second',"The velocity turns, the acceleration $(0,-2)$ stays the same.",[c],w=6.8,h=4)
