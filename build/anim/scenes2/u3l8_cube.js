const PL=require('../plane.js'),ARC=require('../arc.js');
module.exports = {
  id: 'u3l8_cube', body: 290,
  caps: [
    'Solve *z*³~$= 1$. A solution must have length $1$ (because $1³ = 1$), so it sits on the unit circle. Cubing a point triples its angle.',
    'The number $1$ works: its angle is $0°$, and tripled it is still $0°$.',
    'Try angle $120°$. Tripled: $360°$, one full turn (green), which lands back on $1$. So $−1/2 + (√3/2)$*i* is a cube root of $1$.',
    'Try angle $240°$. Tripled: $720°$, two full turns, again landing on $1$. A third cube root: $−1/2 − (√3/2)$*i*.',
    'So *z*³~$= 1$ has three solutions, $120°$ apart, at the corners of an equilateral triangle. A fourth try, $360°$, is just $1$ again.',
  ],
  consts: PL(200,'Y0+140',95,-1,1,-1,1,{skipX:[1,-1],skipY:[1,-1]})+ARC,
  scene: `function scene(p){const X=400;const u2=seg(p,2),u3=seg(p,3);const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const sp=(a0,a1,r0,r1)=>{const n=Math.max(2,Math.ceil(Math.abs(a1-a0)/0.05));let d="M "+pa(r0,a0).join(" ");for(let i=1;i<=n;i++){const s=i/n;d+=" L "+pa(r0+(r1-r0)*s,a0+(a1-a0)*s).join(" ")}return d};const A=120*DG,B=240*DG;const R2=[Math.cos(A),Math.sin(A)],R3=[Math.cos(B),Math.sin(B)];return(<g>{grid()}{arcL(1,0,2*Math.PI,AX,1.5)}
{p>3?poly([g(1,0),g(R2.at(0),R2.at(1)),g(R3.at(0),R3.at(1))],PURPLE,0.12*f4,PURPLE):null}
{p>1&&p<=3.001?<g opacity={1-f3*0.7}>{u2>0.01?<path d={sp(A,A+2*A*u2,0.35,0.5)}fill="none"stroke={GREEN}strokeWidth="2.5"/>:null}{ln(g(0,0),pa(1,A+2*A*u2),GREEN,2,0.8)}</g>:null}
{p>2&&p<=4.001?<g opacity={1-f4}>{u3>0.01?<path d={sp(B,B+2*B*u3,0.3,0.75)}fill="none"stroke={GREEN}strokeWidth="2.5"/>:null}{ln(g(0,0),pa(1,B+2*B*u3),GREEN,2,0.8)}</g>:null}
{p>0?<g opacity={f1}>{dot(g(1,0),PURPLE,7)}{mt(g(1,0).at(0)+10,g(1,0).at(1)-10,"1",{size:18,bold:true,color:PURPLE,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{dot(g(R2.at(0),R2.at(1)),PURPLE,7)}{mt(g(R2.at(0),R2.at(1)).at(0)-10,g(R2.at(0),R2.at(1)).at(1)-8,"120°",{size:16,color:PURPLE,anchor:"end"})}</g>:null}
{p>2?<g opacity={f3}>{dot(g(R3.at(0),R3.at(1)),PURPLE,7)}{mt(g(R3.at(0),R3.at(1)).at(0)-10,g(R3.at(0),R3.at(1)).at(1)+20,"240°",{size:16,color:PURPLE,anchor:"end"})}</g>:null}
{mt(X,Y0+30,"cubing triples the angle:",{size:18,anchor:"start"})}
{p>0?mt(X,Y0+65,"0° × 3 = 0°",{size:18,color:PURPLE,anchor:"start",op:f1}):null}
{p>1?mt(X,Y0+98,"120° × 3 = 360°: one full turn",{size:18,color:PURPLE,anchor:"start",op:f2}):null}
{p>2?mt(X,Y0+131,"240° × 3 = 720°: two full turns",{size:18,color:PURPLE,anchor:"start",op:f3}):null}
{p>3?<g opacity={f4}>{mt(X,Y0+180,"three roots, 120° apart",{size:19,bold:true,color:PURPLE,anchor:"start"})}{mt(X,Y0+208,"1,  −1/2 ± (√3/2)*i*",{size:18,color:PURPLE,anchor:"start"})}</g>:null}</g>)}`,
};
