const PL=require('../plane.js'),ARC=require('../arc.js');
module.exports = {
  id: 'u3l6_est', body: 270,
  caps: [
    'Plot $√17$(cos~$346°$~$+$~*i*~sin~$346°$). Estimate first: which way does $346°$ point, and how far out do we go?',
    'Turn $346°$ counterclockwise: almost a full turn. It stops $14°$ short of $360°$, just below the positive real axis.',
    'Go out $√17$. Since $4² = 16$, $√17$ is a little more than $4$. Estimate: somewhere near $4 −$~*i*.',
    'Compute: *a*~$= √17 cos 346° ≈ 4.123 × 0.970 ≈ 4.00$ (blue) and *b*~$= √17 sin 346° ≈ 4.123 × (−0.242) ≈ −1.00$ (red).',
    'So the point is $4 −$~*i*, which matches the estimate.',
  ],
  consts: PL(80,'Y0+120',50,-1,5,-2,2,{skipX:[1,4],skipY:[-1]})+ARC,
  scene: `function scene(p){const X=440;const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3);const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const A=346*DG,R=Math.sqrt(17),th=A*u1,L=lerp(1.1,R,u2),a=R*Math.cos(A),b=R*Math.sin(A);const b3=Math.min(1,2*u3),r3=Math.max(0,2*u3-1);return(<g>{grid()}
{p>0?<g>{wd(0.5,0,th,PURPLE,0.18)}{arr(g(0,0),pa(p>1?L:1.1,th),PURPLE,3.5)}</g>:null}
{p>0?mt(pa(0.7,135*DG).at(0)-2,pa(0.7,135*DG).at(1),"346°",{size:15,bold:true,color:PURPLE,anchor:"end",op:f1}):null}
{p>0&&u1>0.95?<g opacity={f1}>{arcL(2.5,A,2*Math.PI,GREEN,2.5)}{mt(pa(2.5,8*DG).at(0)+2,pa(2.5,8*DG).at(1),"14°",{size:14,bold:true,color:GREEN,anchor:"start"})}</g>:null}
{p>1&&u2>0.98?dot(g(a,b),PURPLE,7):null}
{p>1?mt(X,Y0+40,"√17 ≈ 4.12 (4² = 16)",{size:18,anchor:"start",op:f2}):null}{p>1?mt(X,Y0+70,"estimate: near 4 − *i*",{size:18,color:T2,anchor:"start",op:f2}):null}
{p>2?<g>{ln(g(0,0),g(a*b3,0),BLUE,5)}{r3>0?ln(g(a,0),g(a,b*r3),RED,5):null}</g>:null}
{p>2?<g opacity={f3}>{mt(X,Y0+120,"*a* = √17 cos 346° ≈ 4.00",{size:18,color:BLUE,anchor:"start"})}{mt(X,Y0+150,"*b* = √17 sin 346° ≈ −1.00",{size:18,color:RED,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{mt(g(a,b).at(0)+12,g(a,b).at(1)+22,"4 − *i*",{size:18,bold:true,color:PURPLE,anchor:"start"})}{mt(X,Y0+200,"point: 4 − *i*",{size:21,bold:true,color:PURPLE,anchor:"start"})}</g>:null}</g>)}`,
};
