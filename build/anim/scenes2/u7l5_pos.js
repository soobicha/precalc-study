const MAT=require('../mat.js');
module.exports = {
  id: 'u7l5_pos', iv: true, body: 310,
  consts: MAT+`const LX=20,AXx=110,BXx=290,RX=470,M1=Y0+14,M2=Y0+150,CW=60,RW=90,CH=56;
const AV=[[3,7],[2,4]],BV=[[5,2],[8,1]];
function stepOf(i,j){if(i===0){return j+1}return 3}
function line(y,P,Q,lab,p){const cur=p>0.5?Math.min(4,Math.round(p)):0;return <g>
{mt(LX+40,y+CH+8,lab,{size:20,color:T2})}
{[0,1].map(i=><g key={"b"+i}>{[0,1].map(j=>{const m=stepOf(i,j);return cur===m?<g key={"k"+j}>{band(AXx+CW*j+4,y+CH*i+4,CW-8,CH-8,ORANGE,0.2)}{band(BXx+CW*j+4,y+CH*i+4,CW-8,CH-8,ORANGE,0.2)}{band(RX+RW*j+4,y+CH*i+4,RW-8,CH-8,ORANGE,0.2)}</g>:<g key={"k"+j}/>})}</g>)}
{brk(AXx,y,CW*2,CH*2)}{cells(AXx,y,P,CW,CH,22)}
{mt(BXx-30,y+CH+8,"+",{size:28})}
{brk(BXx,y,CW*2,CH*2)}{cells(BXx,y,Q,CW,CH,22)}
{mt(RX-30,y+CH+8,"=",{size:28})}
{brk(RX,y,RW*2,CH*2)}
{[0,1].map(i=><g key={"r"+i}>{[0,1].map(j=>{const m=stepOf(i,j);const a=P.at(i).at(j),b=Q.at(i).at(j);return <g key={"c"+j}>
{mt(RX+RW*j+RW/2,y+CH*i+(p>m-1?20:CH/2+7),a+" + "+b,{size:p>m-1?14:19,color:T2})}
{p>m-1?<g opacity={fade(p,m)}>{mt(RX+RW*j+RW/2,y+CH*i+46,String(a+b),{size:22,bold:true})}</g>:null}
</g>})}</g>)}
</g>}`,
  caps: [
    'Is $A + B = B + A$? Top line: add in one order. Bottom line: add in the other order.',
    'Row~1, column~1: $3 + 5 = 8$ and $5 + 3 = 8$. Same number, because order does not matter for numbers.',
    'Row~1, column~2: $7 + 2 = 9$ and $2 + 7 = 9$.',
    'Row~2: $2 + 8 = 10 = 8 + 2$ and $4 + 1 = 5 = 1 + 4$.',
    'Every position matches, so $A + B = B + A$. A matrix rule is just the number rule, used in every position.',
  ],
  scene: `function scene(p){return(<g>
{line(M1,AV,BV,"*A* + *B*",p)}
{line(M2,BV,AV,"*B* + *A*",p)}
{p>3?<g opacity={fade(p,4)}>{mt(380,M2+CH*2+36,"same matrix: *A* + *B* = *B* + *A*",{size:20,bold:true,color:GREEN})}</g>:null}
</g>)}`,
};
