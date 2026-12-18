const MAT=require('../mat.js');
module.exports = {
  id: 'u7l4_flip', iv: true, body: 300,
  consts: MAT+`const CX=40,DX=270,RX=500,MY=Y0+50,CW=86,CH=74;const CV=[[3,-1],[4,0]],DV=[[-2,5],[4,-6]],FV=[[2,-5],[-4,6]],RV=[[5,-6],[0,6]];
function sg(v){return String(v).replace("-","−")}`,
  caps: [
    'Another route: subtracting is adding the opposite, $A − B = A + (−1)B$.',
    'Flip every sign of the second matrix and turn the minus into a plus.',
    'Now every position is plain addition. Row~1: $3 + 2 = 5$ and $−1 + (−5) = −6$.',
    'Row~2: $4 + (−4) = 0$ and $0 + 6 = 6$. The same answer as subtracting directly.',
  ],
  scene: `function scene(p){const e=ease(p);
return(<g>
{brk(CX,MY,CW*2,CH*2)}{cells(CX,MY,CV,CW,CH,24)}
<g opacity={1-e}>{mt(DX-36,MY+CH+10,"−",{size:32})}</g><g opacity={e}>{mt(DX-36,MY+CH+10,"+",{size:32,color:ORANGE,bold:true})}</g>
{brk(DX,MY,CW*2,CH*2)}
<g opacity={1-e}>{cells(DX,MY,DV,CW,CH,24)}</g>
<g opacity={e}>{FV.map((row,i)=><g key={"f"+i}>{row.map((v,j)=><g key={"e"+j}>{mt(DX+CW*j+CW/2,MY+CH*i+CH/2+8,sg(v),{size:24,bold:true,color:ORANGE})}</g>)}</g>)}</g>
{p>0?<g opacity={fade(p,1)}>{mt(DX+CW,MY+CH*2+34,"(−1)·second matrix",{size:15,color:ORANGE})}</g>:null}
{mt(RX-36,MY+CH+10,"=",{size:30})}
{brk(RX,MY,CW*2,CH*2)}
{RV.map((row,i)=><g key={"r"+i} opacity={fade(p,i+2)}>{p>i+1?row.map((v,j)=><g key={"e"+j}>{mt(RX+CW*j+CW/2,MY+CH*i+CH/2+8,sg(v),{size:24,bold:true})}</g>):null}</g>)}
{p>2?<g opacity={fade(p,3)}>{mt(380,MY+CH*2+74,"same as 3 − (−2) = 5, −1 − 5 = −6, 4 − 4 = 0, 0 − (−6) = 6",{size:16,color:GREEN})}</g>:null}
</g>)}`,
};
