const PL=require('../plane.js'),ARC=require('../arc.js');
const sk=[];for(let k=-10;k<=15;k++){if(k%5!==0)sk.push(k)}const skx=sk.concat([10]),sky=sk.concat([-5]);
module.exports = {
  id: 'u3l8_spiral', body: 300,
  caps: [
    '*z*~$= −1 + √3$*i* has length $2$ and angle $120°$. Each power multiplies by *z* once more: length times $2$, angle plus $120°$.',
    '*z*²: length $2 · 2 = 4$, angle $120° + 120° = 240°$. So *z*²~$= −2 − 2√3$*i*.',
    '*z*³: length $8$, angle $360°$, a full turn. It lands on the positive real axis: *z*³~$= 8$.',
    '*z*⁴: length $16$, angle $480°$, which points the same way as $480° − 360° = 120°$. So *z*⁴~$= −8 + 8√3$*i*.',
    'The powers spiral outward: each one twice as far out and $120°$ further round. Shortcut: *z*ⁿ has length $2$ⁿ and angle *n*~$· 120°$.',
  ],
  consts: PL(150,'Y0+200',11,-10,10,-5,15,{skipX:skx,skipY:sky})+ARC,
  scene: `function scene(p){const X=340;const T=Math.min(3,Math.max(0,p));const m=Math.floor(T-0.0001);const t=T<=0?0:Math.max(0,m)+seg(T,m+1);const spt=s=>pa(Math.pow(2,1+s),(120+120*s)*DG);let d="M "+spt(0).join(" ");const n=Math.ceil(t/0.04);for(let i=1;i<=n;i++){d+=" L "+spt(t*i/n).join(" ")}const P=spt(t);const S3=Math.sqrt(3);const pts=[[-1,S3,"*z*",-11,3,"end"],[-2,-2*S3,"*z*²",-8,14,"end"],[8,0,"*z*³",8,20,"start"],[-8,8*S3,"*z*⁴",-10,4,"end"]];const rows=["*z*: length 2, angle 120°","*z*²: length 4, angle 240°","*z*³: length 8, angle 360°","*z*⁴: length 16, angle 480° → 120°"];return(<g>{grid()}
{t>0.01?<path d={d}fill="none"stroke={GREEN}strokeWidth="2"strokeDasharray="5 4"/>:null}
{pts.map((q,j)=>t>j-0.02?<g key={"p"+j}>{dot(g(q.at(0),q.at(1)),PURPLE,6)}{mt(g(q.at(0),q.at(1)).at(0)+q.at(3),g(q.at(0),q.at(1)).at(1)+q.at(4),q.at(2),{size:16,bold:true,color:PURPLE,anchor:q.at(5)})}</g>:null)}
{ln(g(0,0),P,PURPLE,2.5)}{dot(P,PURPLE,7)}
{rows.map((r,j)=>p>j-0.02?mt(X,Y0+40+j*34,r,{size:18,anchor:"start",op:j===0?1:fade(p,j)}):null)}
{p>3?<g opacity={fade(p,4)}>{mt(X,Y0+200,"*z*ⁿ: length 2ⁿ, angle *n* · 120°",{size:19,bold:true,color:PURPLE,anchor:"start"})}</g>:null}</g>)}`,
};
