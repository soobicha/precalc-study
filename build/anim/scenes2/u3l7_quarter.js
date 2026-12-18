const PL=require('../plane.js'),ARC=require('../arc.js');
module.exports = {
  id: 'u3l7_quarter', body: 300,
  caps: [
    'Start with *z*~$= 3 +$~*i*. Watch what multiplying by *i* does to the point.',
    '*i*$(3 +$~*i*$) = 3$*i*~$+$~*i*²~$= −1 + 3$*i*. The point turned a quarter turn ($90°$) counterclockwise. Same distance from $0$.',
    'Times *i* again: *i*$(−1 + 3$*i*$) = −$*i*~$+ 3$*i*²~$= −3 −$~*i*. Two quarter turns make a half turn, which is the same as times $−1$.',
    'Again: *i*$(−3 −$~*i*$) = −3$*i*~$−$~*i*²~$= 1 − 3$*i*. Three quarter turns ($270°$).',
    'Once more: *i*$(1 − 3$*i*$) =$~*i*~$− 3$*i*²~$= 3 +$~*i*. Four quarter turns make a full turn, back to the start, because *i*⁴~$= 1$.',
  ],
  consts: PL(180,'Y0+150',32,-4,4,-4,4,{skipX:[-3,1,3],skipY:[-3,-1,1,3]})+ARC,
  scene: `function scene(p){const X=390;const R=Math.sqrt(10),A0=Math.atan2(1,3);const k=Math.min(4,Math.max(0,p));const m=Math.floor(k-0.0001);const u=k<=0?0:seg(k,m+1);const ang=A0+(Math.max(0,m)+(k<=0?0:u))*Math.PI/2;const pts=[[3,1,"3 + *i*",12,-8,"start"],[-1,3,"−1 + 3*i*",-12,-8,"end"],[-3,-1,"−3 − *i*",-12,20,"end"],[1,-3,"1 − 3*i*",12,16,"start"]];const lines=["*i*(3 + *i*) = −1 + 3*i*","*i*(−1 + 3*i*) = −3 − *i*","*i*(−3 − *i*) = 1 − 3*i*","*i*(1 − 3*i*) = 3 + *i*"];return(<g>{grid()}{arcL(R,0,2*Math.PI,T2,1.2,"3 5")}
{p>0?arcL(R-0.45,A0,ang,GREEN,3):null}
{pts.map((q,j)=>p>j-0.02?<g key={"p"+j}>{dot(g(q.at(0),q.at(1)),j===0?BLUE:T2,j===0?6:5,j===0?1:0.8)}{mt(g(q.at(0),q.at(1)).at(0)+q.at(3),g(q.at(0),q.at(1)).at(1)+q.at(4),q.at(2),{size:16,color:j===0?BLUE:T2,anchor:q.at(5)})}</g>:null)}
{ln(g(0,0),pa(R,ang),PURPLE,3)}{dot(pa(R,ang),PURPLE,7)}
{lines.map((t,j)=>p>j?<g key={"l"+j}>{mt(X,Y0+40+j*38,t,{size:19,anchor:"start",op:fade(p,j+1)})}{mt(X+250,Y0+40+j*38,(j+1)*90+"°",{size:17,color:GREEN,anchor:"start",op:fade(p,j+1)})}</g>:null)}
{p>3?mt(X,Y0+210,"four quarter turns: *i*⁴ = 1",{size:19,bold:true,color:PURPLE,anchor:"start",op:fade(p,4)}):null}</g>)}`,
};
