module.exports = {
  id: 'u1l3_reverse', body: 300,
  caps: [
    'The function $f$ sends $p$, $r$ and $t$ all to $4$. That is allowed: a function may let inputs share an output.',
    'Reverse every arrow of $f$. Now $4$ has three arrows leaving it, so $f^−1^(4)$ would be $p$, $r$ and $t$ at once. Not a function, so $f$ is not invertible.',
    'The function $g$ sends $p$, $q$, $r$, $s$, $t$ to five different outputs. Every output has exactly one arrow arriving.',
    'Reverse every arrow of $g$. Each output now has exactly one arrow leaving, so $g^−1^$ is a function: $g^−1^(−3)~=~p$, $g^−1^(8)~=~q$. $g$ is invertible.',
  ],
  consts: `const RY=[Y0+50,Y0+95,Y0+140,Y0+185,Y0+230];
function arw(A,B,c,op){const dx=B.at(0)-A.at(0),dy=B.at(1)-A.at(1),L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;const E=[B.at(0)-ux*11,B.at(1)-uy*11];return <g opacity={op}>{ln(A,E,c,2)}<polygon points={[B.at(0),B.at(1),E.at(0)-uy*5,E.at(1)+ux*5,E.at(0)+uy*5,E.at(1)-ux*5].join(" ")}fill={c}/></g>}
function oval(x,c){return <rect x={x-26}y={Y0+22}width="52"height="230"rx="26"fill="none"stroke={c}strokeWidth="1.5"/>}`,
  scene: `function scene(p){const ins=["*p*","*q*","*r*","*s*","*t*"];const fo=[1,0,1,2,1];const fv=["−1","4","7"];const fy=[Y0+70,Y0+140,Y0+210];const gv=["−3","8","0","2","5"];
const fL=70,fR=270,gL=450,gR=650;const r1=fade(p,1),r3=fade(p,3);return(<g>
{mt(170,Y0+14,"*f*",{size:20,bold:true,color:BLUE})}{mt(550,Y0+14,"*g*",{size:20,bold:true,color:BLUE})}
{oval(fL,AX)}{oval(fR,AX)}
{ins.map((s,i)=><g key={"fi"+i}>{mt(fL,RY.at(i)+6,s,{size:18})}</g>)}{fv.map((s,i)=><g key={"fo"+i}>{mt(fR,fy.at(i)+6,s,{size:18,bold:i===1,color:i===1&&p>0?RED:TX})}</g>)}
{ins.map((s,i)=><g key={"fa"+i}>{arw([fL+16,RY.at(i)],[fR-18,fy.at(fo.at(i))],BLUE,1-r1)}{p>0?arw([fR-18,fy.at(fo.at(i))],[fL+16,RY.at(i)],fo.at(i)===1?RED:GRAY,r1):null}</g>)}
{p>0?<g opacity={r1}>{mt(170,Y0+282,"*f*^−1^(4) = *p*, *r*, *t*?  not a function",{size:15,color:RED,bold:true})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{oval(gL,AX)}{oval(gR,AX)}
{ins.map((s,i)=><g key={"gi"+i}>{mt(gL,RY.at(i)+6,s,{size:18})}{mt(gR,RY.at(i)+6,gv.at(i),{size:18})}</g>)}
{[0,1,2,3,4].map(i=><g key={"ga"+i}>{arw([gL+16,RY.at(i)],[gR-18,RY.at([0,1,2,3,4].at(i))],BLUE,1-r3)}{p>2?arw([gR-18,RY.at(i)],[gL+16,RY.at(i)],GREEN,r3):null}</g>)}
{p>2?<g opacity={r3}>{mt(550,Y0+282,"*g*^−1^ is a function",{size:15,color:GREEN,bold:true})}</g>:null}</g>:null}
</g>)}`,
};
