module.exports = {
  id: 'u1l5_shoes', body: 300,
  caps: [
    '$F(x)~=~3x~−~6$ does two steps: times $3$, then minus $6$. Watch $5$ go through it.',
    '$F(5)~=~3~·~5~−~6~=~15~−~6~=~9$.',
    'Guess $G(x)~=~x/3~+~6$, which undoes each step in the same order. $G(9)~=~3~+~6~=~9$, not $5$. In algebra, $F(G(x))~=~x~+~12$, not $x$.',
    'Undo the last step first, like taking off shoes before socks: plus $6$, then divide by $3$. Read the bottom row from right to left: $9$ gives $15$ gives $5$.',
    'So the inverse is $H(x)~=~(x~+~6)/3$. The $3$ divides both terms on top, so $H(x)~=~x/3~+~2$, not $x/3~+~6$.',
  ],
  consts: `const R1=Y0+45,R2=Y0+135,R3=Y0+225;const BXA=150,BXB=410;
function box(x,y,lab,c){return <g><rect x={x}y={y-25}width="110"height="50"rx="10"fill={c}fillOpacity="0.12"stroke={c}strokeWidth="2"/>{mt(x+55,y+8,lab,{size:22,bold:true,color:c})}</g>}
function tok(x,y,s,c){return <g><circle cx={x}cy={y}r="20"fill={c}/>{mt(x,y+5,s,{size:16,bold:true,color:"white"})}</g>}
function mv(u,a,b){return a+(b-a)*Math.min(1,Math.max(0,u))}
function wires(y){return <g>{ln([60,y],[BXA,y],AX,1.2)}{ln([BXA+110,y],[BXB,y],AX,1.2)}{ln([BXB+110,y],[600,y],AX,1.2)}</g>}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3);const x1=mv(u1,80,580),x2=mv(u2,80,580),x3=mv(u3,580,80);return(<g>
{wires(R1)}{box(BXA,R1,"× 3",BLUE)}{box(BXB,R1,"− 6",BLUE)}{mt(20,R1-34,"*F*",{size:17,anchor:"start",color:BLUE,bold:true})}
{tok(x1,R1,x1>BXB+55?"9":x1>BXA+55?"15":"5",x1>BXA+55?BLUE:AX)}
{p>1?<g opacity={fade(p,2)}>{wires(R2)}{box(BXA,R2,"÷ 3",ORANGE)}{box(BXB,R2,"+ 6",ORANGE)}{mt(20,R2-34,"guess *G*:  same order",{size:15,anchor:"start",color:ORANGE,bold:true})}
{tok(x2,R2,x2>BXB+55?"9":x2>BXA+55?"3":"9",ORANGE)}{u2>0.97?mt(690,R2+6,"not 5",{size:17,color:RED,bold:true}):null}</g>:null}
{p>2?<g opacity={fade(p,3)}>{wires(R3)}{box(BXA,R3,"÷ 3",GREEN)}{box(BXB,R3,"+ 6",GREEN)}{mt(20,R3-34,"*H*:  last step first, read right to left",{size:15,anchor:"start",color:GREEN,bold:true})}
{tok(x3,R3,BXA+55>x3?"5":BXB+55>x3?"15":"9",GREEN)}{u3>0.97?mt(30,R3+50,"back to 5",{size:17,color:GREEN,bold:true,anchor:"start"}):null}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(690,R3-4,"*H*(*x*) =",{size:17,color:GREEN,bold:true})}{mt(690,R3+22,"(*x* + 6)/3",{size:17,color:GREEN,bold:true})}{mt(690,R3+48,"= *x*/3 + 2",{size:17,color:GREEN,bold:true})}</g>:null}
</g>)}`,
};
