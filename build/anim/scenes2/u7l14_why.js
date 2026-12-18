const MAT=require('../mat.js');
module.exports = {
  id: 'u7l14_why', iv: true, body: 300,
  consts: MAT+`
const CW=56,CH=50,AY=Y0+40,AX1=40,AX2=190,AX3=360,AX4=580;
const RES=[["4","0"],["0","4"]],DONE=[[1,2],[2,3]];
const LN=[[1,"row 1 · column 1:  2 · 3 + 2 · (−1) = 6 − 2 = 4"],[2,"row 1 · column 2:  2 · (−2) + 2 · 2 = −4 + 4 = 0"],[2,"row 2 · column 1:  1 · 3 + 3 · (−1) = 3 − 3 = 0"],[3,"row 2 · column 2:  1 · (−2) + 3 · 2 = −2 + 6 = 4"]];`,
  caps: [
    '$A$ times its adjugate (swap 2 and 3, negate 2 and 1). Watch the product fill in.',
    'Row 1 times column 1: $2~·~3~+~2~·~(−1)~=~6~−~2~=~4$, which is the determinant.',
    'Row 1 times column 2 is $−4~+~4~=~0$, and row 2 times column 1 is $3~−~3~=~0$. The off-diagonal entries cancel.',
    'Row 2 times column 2: $1~·~(−2)~+~3~·~2~=~4$. So $A$ times the adjugate is $4I$.',
    'Divide by the determinant~4 and you get exactly~$I$. That is why the recipe works.',
  ],
  scene: `function scene(p){const ci=Math.min(4,Math.max(0,Math.ceil(p-0.001)));return(<g>
{ci===1?<g>{band(AX1+3,AY+3,CW*2-6,CH-6,ORANGE,0.18)}{band(AX2+3,AY+3,CW-6,CH*2-6,ORANGE,0.18)}</g>:null}
{ci===2?<g>{band(AX1+3,AY+3,CW*2-6,CH-6,ORANGE,0.18)}{band(AX2+CW+3,AY+3,CW-6,CH*2-6,ORANGE,0.18)}</g>:null}
{ci===3?<g>{band(AX1+3,AY+CH+3,CW*2-6,CH-6,ORANGE,0.18)}{band(AX2+CW+3,AY+3,CW-6,CH*2-6,ORANGE,0.18)}</g>:null}
{brk(AX1,AY,CW*2,CH*2)}{cells(AX1,AY,[[2,2],[1,3]],CW,CH,22)}{mt(AX1+CW,AY+CH*2+24,"*A*",{size:16,color:T2})}
{brk(AX2,AY,CW*2,CH*2)}{cells(AX2,AY,[[3,-2],[-1,2]],CW,CH,22)}{mt(AX2+CW,AY+CH*2+24,"adjugate",{size:16,color:T2})}
{mt(AX3-14,AY+CH+8,"=",{size:24})}{brk(AX3,AY,CW*2,CH*2)}
{RES.map((r,i)=><g key={"r"+i}>{r.map((v,j)=><g key={"c"+j}>{p>DONE.at(i).at(j)-1?<g opacity={fade(p,DONE.at(i).at(j))}>{mt(AX3+CW*j+CW/2,AY+CH*i+CH/2+8,v,{size:23,bold:true,color:i===j?BLUE:RED})}</g>:null}</g>)}</g>)}
{p>2?<g opacity={fade(p,3)}>{mt(AX3+CW,AY+CH*2+24,"= 4*I*",{size:17,bold:true,color:BLUE})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(AX4-30,AY+CH+8,"÷ 4",{size:20,anchor:"end"})}{mt(AX4-12,AY+CH+8,"=",{size:24,anchor:"end"})}{brk(AX4,AY,CW*2,CH*2,GREEN)}{cells(AX4,AY,[[1,0],[0,1]],CW,CH,23)}{mt(AX4+CW,AY+CH*2+24,"*I*",{size:17,bold:true,color:GREEN})}</g>:null}
{LN.map((l,j)=><g key={"l"+j}>{p>l.at(0)-1?<g opacity={fade(p,l.at(0))}>{mt(40,Y0+196+26*j,l.at(1),{size:16,anchor:"start",color:ci===l.at(0)?TX:T2})}</g>:null}</g>)}
</g>)}`,
};
