const MAT=require('../mat.js');
module.exports = {
  id: 'u7l12_pack', iv: true, body: 300,
  consts: MAT+`const E1=Y0+76,E2=Y0+126,MX=300,MY=Y0+46,CW=56,CH=50,XV=440,BV=560;
const FL=[["1",60,E1,0,0,true],["2",112,E1,0,1,false],["3",50,E2,1,0,false],["−1",128,E2,1,1,true]];
function cx(j){return MX+CW*j+CW/2}function cy(i){return MY+CH*i+CH/2+8}`,
  caps: [
    'The system from Step 1. Each equation will become one row; each variable owns one column.',
    'The coefficients fly into $A$. Two are hidden: $x$ means $1x$, and $−y$ means $−1y$. That $−1$ is easy to write as 1.',
    'The unknowns stack into the vector $(x,~y)$ and the right-hand sides into $(7,~7)$.',
    'Check by multiplying out: row 1 gives $1x + 2y$, row 2 gives $3x~+~(−1)y~=~3x~−~y$. The same system, nothing more.',
  ],
  scene: `function scene(p){const u=ease(p),w=ease(p-1);return(<g>
<g>{mt(60,E1,"*x*",{size:24})}{mt(90,E1,"+",{size:22})}{mt(112,E1,"2",{size:24,color:p>0?T2:TX})}{mt(126,E1,"*y*",{size:24})}{mt(158,E1,"=",{size:22})}{mt(186,E1,"7",{size:24})}</g>
<g>{mt(50,E2,"3",{size:24,color:p>0?T2:TX})}{mt(64,E2,"*x*",{size:24})}{mt(94,E2,"−",{size:22})}{mt(130,E2,"*y*",{size:24})}{mt(158,E2,"=",{size:22})}{mt(186,E2,"7",{size:24})}</g>
{brk(MX,MY,CW*2,CH*2)}{mt(MX+CW,MY+CH*2+26,"*A*: coefficients",{size:15,color:T2})}
{mt(cx(0),MY-10,"*x*",{size:15,color:BLUE})}{mt(cx(1),MY-10,"*y*",{size:15,color:RED})}
{p>0?<g>{FL.map((f,k)=><g key={"f"+k}>{f.at(5)?<rect x={lerp(f.at(1),cx(f.at(4)),u)-20} y={lerp(f.at(2),cy(f.at(3)),u)-24} width="40" height="32" rx="5" fill="none" stroke={RED} strokeWidth="1.5" strokeDasharray="4 3" opacity={fade(p,1)}/>:null}{mt(lerp(f.at(1)+(f.at(5)?0:0),cx(f.at(4)),u),lerp(f.at(2)-(f.at(5)?30*(1-u):0),cy(f.at(3)),u),f.at(0),{size:22,bold:true,color:f.at(5)?RED:TX,op:f.at(5)?fade(p,1):1})}</g>)}</g>:null}
{p>1?<g opacity={fade(p,2)}>{brk(XV,MY,CW,CH*2)}{mt(XV+CW/2,cy(0),"*x*",{size:22})}{mt(XV+CW/2,cy(1),"*y*",{size:22})}{mt(XV+CW/2,MY+CH*2+26,"unknowns",{size:15,color:T2})}
{mt(XV+CW+32,MY+CH+8,"=",{size:24})}{brk(BV,MY,CW,CH*2)}{mt(BV+CW/2,cy(0),"7",{size:22,bold:true})}{mt(BV+CW/2,cy(1),"7",{size:22,bold:true})}{mt(BV+CW/2,MY+CH*2+26,"constants",{size:15,color:T2})}</g>:null}
{p>0.6&&2.5>p?<g opacity={fade(p-0.6,1)}>{mt(40,Y0+226,"hidden coefficients:  *x* means 1*x*,  −*y* means −1*y*",{size:16,anchor:"start",color:RED})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(40,Y0+226,"row 1:  1 · x + 2 · y = x + 2y",{size:17,anchor:"start"})}{mt(40,Y0+256,"row 2:  3 · x + (−1) · y = 3x − y",{size:17,anchor:"start"})}{mt(330,Y0+256,"same system",{size:18,anchor:"start",bold:true,color:GREEN})}</g>:null}
</g>)}`,
};
