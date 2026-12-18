const MAT=require('../mat.js');
module.exports = {
  id: 'u7l4_sub', iv: true, body: 300,
  consts: MAT+`const CX=40,DX=260,RX=490,MY=Y0+50,CW=78,RW=100,CH=74;const CV=[[3,-1],[4,0]],DV=[[-2,5],[4,-6]],RV=[[5,-6],[0,6]];
const WK=[["3 − (−2)","−1 − 5"],["4 − 4","0 − (−6)"]];const NOTE=["","minus a negative is plus","negative minus positive: more negative","equal entries give 0","minus a negative is plus"];
function nc(v){if(v>0){return GREEN}if(0>v){return RED}return TX}`,
  caps: [
    'Subtract position by position. Put each entry of the second matrix in parentheses.',
    'Row~1, column~1: $3 − (−2) = 3 + 2 = 5$. Minus a negative is plus.',
    'Row~1, column~2: $−1 − 5 = −6$. Taking away more pushes further below zero.',
    'Row~2, column~1: $4 − 4 = 0$.',
    'Row~2, column~2: $0 − (−6) = 6$. Recheck every place where a negative is subtracted.',
  ],
  scene: `function scene(p){const cur=p>0.5?Math.min(4,Math.round(p)):0;const ci=cur-1;const r=ci>=0?Math.floor(ci/2):-1,c=ci>=0?ci%2:-1;
return(<g>
{r>=0?<g>{band(CX+CW*c+6,MY+CH*r+6,CW-12,CH-12,ORANGE,0.2)}{band(DX+CW*c+6,MY+CH*r+6,CW-12,CH-12,ORANGE,0.2)}{band(RX+RW*c+6,MY+CH*r+6,RW-12,CH-12,ORANGE,0.2)}</g>:null}
{brk(CX,MY,CW*2,CH*2)}{cells(CX,MY,CV,CW,CH,24)}
{mt(DX-34,MY+CH+10,"−",{size:32})}
{brk(DX,MY,CW*2,CH*2)}{DV.map((row,i)=><g key={"d"+i}>{row.map((v,j)=><g key={"e"+j}>{mt(DX+CW*j+CW/2,MY+CH*i+CH/2+8,0>v?"("+String(v).replace("-","−")+")":String(v),{size:24})}</g>)}</g>)}
{mt(RX-34,MY+CH+10,"=",{size:30})}
{brk(RX,MY,RW*2,CH*2)}
{[0,1].map(i=><g key={"r"+i}>{[0,1].map(j=>{const m=i*2+j+1;return <g key={"c"+j} opacity={fade(p,m)}>{p>m-1?<g>{mt(RX+RW*j+RW/2,MY+CH*i+24,WK.at(i).at(j),{size:13,color:T2})}{mt(RX+RW*j+RW/2,MY+CH*i+56,String(RV.at(i).at(j)).replace("-","−"),{size:24,bold:true,color:nc(RV.at(i).at(j))})}</g>:null}</g>})}</g>)}
{cur>0?mt(380,MY+CH*2+60,NOTE.at(cur),{size:18,color:cur===1||cur===4?GREEN:T2,bold:cur===1||cur===4}):null}
</g>)}`,
};
