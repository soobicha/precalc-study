const MAT=require('../mat.js');
module.exports = {
  id: 'u7l10_order', iv: true, body: 300,
  consts: MAT+`const BXp=40,AXp=196,RXp=380,CXp=600,MY=Y0+30,CW=52,CH=46;
const BV=[[1,5],[-2,0]],AV=[[3,-1],[2,4]],RV=[[13,19],[-6,2]],ABV=[[5,15],[-6,10]];
function sg(v){return String(v).replace("-","−")}`,
  caps: [
    'Same two matrices, other order: $BA$, with $B$ on the left. Now the rows come from $B$ and the columns from $A$.',
    'Row 1 of $B$ is $(1,~5)$: with column 1 of $A$, $1 · 3 + 5 · 2 = 13$; with column~2, $1(−1) + 5 · 4 = 19$.',
    'Row 2 of $B$ is $(−2,~0)$: $(−2) · 3 + 0 · 2 = −6$, and $(−2)(−1) + 0 · 4 = +2$. Negative times negative is positive.',
    'Compare with $AB$: only one entry agrees. $AB ≠ BA$, so never swap the order of a matrix product.',
  ],
  scene: `function scene(p){const k=Math.ceil(p-0.001);const ri=k===2?1:0;return(<g>
{p>0&&3>p?<g>{band(BXp+4,MY+CH*ri+4,CW*2-8,CH-8,BLUE,0.16)}{band(AXp+4,MY+4,CW*2-8,CH*2-8,RED,0.10)}{band(RXp+4,MY+CH*ri+4,CW*2-8,CH-8,PURPLE,0.14)}</g>:null}
{brk(BXp,MY,CW*2,CH*2)}{cells(BXp,MY,BV,CW,CH,21)}{mt(BXp+CW,MY+CH*2+28,"*B* (left)",{size:16})}
{brk(AXp,MY,CW*2,CH*2)}{cells(AXp,MY,AV,CW,CH,21)}{mt(AXp+CW,MY+CH*2+28,"*A* (right)",{size:16})}
{mt(344,MY+CH+8,"=",{size:24})}
{brk(RXp,MY,CW*2,CH*2)}{mt(RXp+CW,MY+CH*2+28,"*BA*",{size:17,bold:true})}
{RV.map((row,i)=><g key={"r"+i}>{row.map((v,j)=><g key={"c"+j}>{p>i?<g opacity={fade(p,i+1)}>{mt(RXp+CW*j+CW/2,MY+CH*i+CH/2+8,sg(v),{size:21,bold:true,color:p>2.5?(i===1&&j===0?GREEN:RED):PURPLE})}</g>:null}</g>)}</g>)}
<g opacity={p>2?0.45+0.55*fade(p,3):0.45}>{brk(CXp,MY,CW*2,CH*2)}{ABV.map((row,i)=><g key={"q"+i}>{row.map((v,j)=><g key={"d"+j}>{mt(CXp+CW*j+CW/2,MY+CH*i+CH/2+8,sg(v),{size:21,color:p>2.5?(i===1&&j===0?GREEN:RED):TX})}</g>)}</g>)}{mt(CXp+CW,MY+CH*2+28,"*AB* (Step 6)",{size:16})}</g>
{p>2?<g opacity={fade(p,3)}>{mt((RXp+CW*2+CXp)/2,MY+CH+8,"≠",{size:30,bold:true,color:RED})}</g>:null}
{p>0&&1.5>p?<g opacity={fade(p,1)}>{mt(40,Y0+220,"(1, 5) · (3, 2) = 3 + 10 = 13",{size:17,anchor:"start"})}{mt(40,Y0+252,"(1, 5) · (−1, 4) = −1 + 20 = 19",{size:17,anchor:"start"})}</g>:null}
{p>1.5&&2.5>p?<g opacity={fade(p,2)}>{mt(40,Y0+220,"(−2, 0) · (3, 2) = −6 + 0 = −6",{size:17,anchor:"start"})}{mt(40,Y0+252,"(−2, 0) · (−1, 4) = +2 + 0 = 2",{size:17,anchor:"start"})}{mt(330,Y0+252,"(−2)(−1) = +2",{size:16,anchor:"start",bold:true,color:GREEN})}</g>:null}
{p>2.5?<g opacity={fade(p-0.5,3)}>{mt(40,Y0+220,"green: the one entry that agrees (−6)",{size:16,anchor:"start",color:GREEN})}{mt(40,Y0+252,"red: three entries that differ",{size:16,anchor:"start",color:RED})}</g>:null}
</g>)}`,
};
