const MAT=require('../mat.js');
module.exports = {
  id: 'u7l8_comp', iv: true, body: 300,
  consts: MAT+`const BX=40,AX2=240,RX=520,MY=Y0+30,CW=52,CH=46;const BV=[[1,-2],[4,1]],AV=[[2,0],[1,3]],RV=[[0,-6],[9,3]];
function sg(v){return String(v).replace("-","−")}`,
  caps: [
    '$B∘A$ means $A$ first, then $B$. Build it one column at a time: apply $B$ to each column of $A$.',
    'Column 1 of $A$ is $(2,~1)$. $B$ sends it to $2(1,~4) + 1(−2,~1) = (0,~9)$.',
    'Column 2 of $A$ is $(0,~3)$. $B$ sends it to $0(1,~4) + 3(−2,~1) = (−6,~3)$.',
    'Check with $(1,~1)$. Two steps: $A$ gives $(2,~4)$, then $B$ gives $(−6,~12)$. One step: $(0,~9) + (−6,~3) = (−6,~12)$.',
  ],
  scene: `function scene(p){const c1=p>0.5&&2>p,c2=p>1.5&&3>p;return(<g>
{c1?<g>{band(AX2+4,MY+4,CW-8,CH*2-8,RED,0.15)}{band(RX+4,MY+4,CW-8,CH*2-8,RED,0.15)}</g>:null}
{c2?<g>{band(AX2+CW+4,MY+4,CW-8,CH*2-8,GRAY,0.25)}{band(RX+CW+4,MY+4,CW-8,CH*2-8,GRAY,0.25)}</g>:null}
{brk(BX,MY,CW*2,CH*2)}{cells(BX,MY,BV,CW,CH,20)}{mt(BX+CW,MY+CH*2+26,"*B* (second)",{size:16})}
{mt(BX+CW*2+50,MY+CH+6,"applied to",{size:15,color:T2})}
{brk(AX2,MY,CW*2,CH*2)}{cells(AX2,MY,AV,CW,CH,20)}{mt(AX2+CW,MY+CH*2+26,"*A* (first)",{size:16})}
{mt(AX2+CW*2+60,MY+CH+6,"gives",{size:15,color:T2})}
{brk(RX,MY,CW*2,CH*2)}
{p>0?<g opacity={fade(p,1)}>{mt(RX+CW/2,MY+CH/2+7,"0",{size:20,bold:true})}{mt(RX+CW/2,MY+CH*1.5+7,"9",{size:20,bold:true})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(RX+CW*1.5,MY+CH/2+7,"−6",{size:20,bold:true})}{mt(RX+CW*1.5,MY+CH*1.5+7,"3",{size:20,bold:true})}</g>:null}
{mt(RX+CW,MY+CH*2+26,"*B*∘*A*",{size:16})}
{p>0&&2.5>p?<g opacity={fade(p,1)}>{mt(40,Y0+200,"column 1:  2(1, 4) + 1(−2, 1) = (2 − 2, 8 + 1) = (0, 9)",{size:17,anchor:"start",color:RED})}</g>:null}
{p>1&&2.5>p?<g opacity={fade(p,2)}>{mt(40,Y0+236,"column 2:  0(1, 4) + 3(−2, 1) = (0 − 6, 0 + 3) = (−6, 3)",{size:17,anchor:"start"})}</g>:null}
{p>2.5?<g opacity={fade(p-0.5,3)}>{mt(40,Y0+190,"two steps:  (1, 1)  then  *A*: (2, 4)  then  *B*: 2(1, 4) + 4(−2, 1) = (−6, 12)",{size:16,anchor:"start"})}{mt(40,Y0+226,"one step:  *B*∘*A* sends (1, 1) to (0, 9) + (−6, 3) = (−6, 12)",{size:16,anchor:"start"})}{mt(40,Y0+266,"same point, so the matrix is right",{size:17,bold:true,color:GREEN,anchor:"start"})}</g>:null}
</g>)}`,
};
