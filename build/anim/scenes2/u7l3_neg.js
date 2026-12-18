const MAT=require('../mat.js');
module.exports = {
  id: 'u7l3_neg', iv: true, body: 300,
  consts: MAT+`const AX0=120,RX0=420,MY=Y0+50,CW=90,CH=76;const AV=[[4,-1],[0,3]];const RV=[[-8,2],[0,-6]];
const WK=[["(−2) · 4","(−2) · (−1)"],["(−2) · 0","(−2) · 3"]];const NOTE=["","different signs: negative","negative × negative = positive","anything × 0 = 0 (not −0)","different signs: negative"];
function nc(v){if(v>0){return GREEN}if(0>v){return RED}return TX}`,
  caps: [
    'Multiply $−2$ into every entry. Set up the answer grid first: same shape, $2~×~2$.',
    'Row~1, column~1: $(−2) · 4 = −8$. Different signs give a negative.',
    'Row~1, column~2: $(−2) · (−1) = +2$. Negative times negative is positive: the classic slip.',
    'Row~2, column~1: $(−2) · 0 = 0$. Just $0$, not $−0$.',
    'Row~2, column~2: $(−2) · 3 = −6$. Every entry was multiplied, and the shape stayed $2 × 2$.',
  ],
  scene: `function scene(p){const cur=p>0.5?Math.min(4,Math.round(p)):0;const ci=cur-1;const r=ci>=0?Math.floor(ci/2):-1,c=ci>=0?ci%2:-1;
return(<g>
{mt(AX0-20,MY+CH+10,"−2",{size:30,anchor:"end",color:ORANGE,bold:true})}
{r>=0?band(AX0+CW*c+6,MY+CH*r+6,CW-12,CH-12,ORANGE,0.2):null}
{brk(AX0,MY,CW*2,CH*2)}{cells(AX0,MY,AV,CW,CH,24)}
{mt(AX0+CW,MY+CH*2+36,"*A*",{size:20})}
{mt(RX0-40,MY+CH+10,"=",{size:30})}
{r>=0?band(RX0+CW*c+6,MY+CH*r+6,CW-12,CH-12,ORANGE,0.2):null}
{brk(RX0,MY,CW*2,CH*2)}
{mt(RX0+CW,MY+CH*2+36,"−2*A*",{size:20})}
{[0,1].map(i=><g key={"r"+i}>{[0,1].map(j=>{const m=i*2+j+1;return <g key={"c"+j} opacity={fade(p,m)}>{p>m-1?<g>{mt(RX0+CW*j+CW/2,MY+CH*i+24,WK.at(i).at(j),{size:13,color:T2})}{mt(RX0+CW*j+CW/2,MY+CH*i+56,(RV.at(i).at(j)>0?"+":"")+String(RV.at(i).at(j)).replace("-","−"),{size:24,bold:m===2,color:nc(RV.at(i).at(j))})}</g>:null}</g>})}</g>)}
{cur>0?mt(380,MY+CH*2+82,NOTE.at(cur),{size:18,color:cur===2?GREEN:T2,bold:cur===2}):null}
</g>)}`,
};
