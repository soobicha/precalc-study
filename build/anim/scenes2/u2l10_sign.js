module.exports = {
  id: 'u2l10_sign', body: 330, circle: true,
  caps: [
    'Suppose cos~2*θ*~$= −1/2$ and $0 <$~*θ*~$< π$. Step~7, with *C*~$= −1/2$, gives sin²*θ*~$=$~$(1~−~$*C*$)/2~=~(1~+~1/2)/2~=~3/4$.',
    'Undoing the square gives two heights: sin~*θ*~$= +√3/2 ≈ 0.87$ or sin~*θ*~$= −√3/2$. Each height line crosses the circle twice: four candidate points.',
    'The condition $0 <$~*θ*~$< π$ is the top half of the circle (shaded), where the height is positive. The two points below are thrown out.',
    'So sin~*θ*~$= +√3/2$. Check: the kept points are at $π/3$ ($60°$) and $2π/3$ ($120°$). Doubled: $120°$ and $240°$, and both have cosine $−1/2$.',
  ],
  consts: `const CX=200,CY=Y0+180,R=120,T3=Math.PI/3,H3=R*Math.sqrt(3)/2;`,
  scene: `function scene(p){const X=420;const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3);const lo=1-0.75*f2;return(<g>
{p>1?<g opacity={f2}>{wedge(R,0,Math.PI,GREEN,0.12)}</g>:null}{axes(R*1.2)}
{p>0?<g opacity={f1}>{ln([CX-R*1.2,CY-H3],[CX+R*1.2,CY-H3],RED,1.5,0.8,"5 4")}{mt(CX-R*1.2-6,CY-H3+5,"+√3/2",{size:15,color:RED,anchor:"end"})}
<g opacity={lo}>{ln([CX-R*1.2,CY+H3],[CX+R*1.2,CY+H3],RED,1.5,0.8,"5 4")}{mt(CX-R*1.2-6,CY+H3+5,"−√3/2",{size:15,color:RED,anchor:"end"})}{ln([px(-T3),CY],P(-T3),RED,4)}{ln([px(-2*T3),CY],P(-2*T3),RED,4)}{dot(P(-T3),RED,6)}{dot(P(-2*T3),RED,6)}</g>
{ln([px(T3),CY],P(T3),RED,p>2?6:4)}{ln([px(2*T3),CY],P(2*T3),RED,p>2?6:4)}{dot(P(T3),RED,6)}{dot(P(2*T3),RED,6)}</g>:null}
{p>1?<g opacity={f2}>{mt(CX+R*1.2+6,CY+H3+5,"thrown out",{size:15,color:T2,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{ray(T3,GREEN,2.5,1,R)}{ray(2*T3,GREEN,2.5,1,R)}{mt(px(T3,R+14)+4,py(T3,R+14),"*π*/3",{size:15,color:GREEN,anchor:"start"})}{mt(px(2*T3,R+14)-4,py(2*T3,R+14),"2*π*/3",{size:15,color:GREEN,anchor:"end"})}</g>:null}
{mt(X,Y0+40,"sin²*θ* = 3/4",{size:17,anchor:"start"})}{mt(X,Y0+80,"sin *θ* = ±√3/2",{size:17,color:RED,anchor:"start",op:f1})}
{mt(X,Y0+130,"0 < *θ* < *π*: top half,",{size:17,anchor:"start",op:f2})}{mt(X+20,Y0+157,"so sin *θ* > 0",{size:17,anchor:"start",op:f2})}
{mt(X,Y0+215,"sin *θ* = √3/2 ≈ 0.87",{size:18,bold:true,color:RED,anchor:"start",op:f3})}</g>)}`,
};
