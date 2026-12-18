const MAT=require('../mat.js');
module.exports = {
  id: 'u7l2_payoff', iv: true, body: 300,
  consts: MAT+`const MX=200,MY=Y0+66,MW=82,MH=54;const PV=[[0,-4,3],[3,0,-2],[-1,3,0]];const ST=[[0,1,2],[2,0,3],[3,2,0]];const SH=["rock","paper","scissors"];const AV=["−1/3","1/3","2/3"];
function ecol(v){if(v>0){return GREEN}if(0>v){return RED}return TX}`,
  caps: [
    'Rule: rows are Ana’s shape, columns are Ben’s, and an entry is Ana’s points. Same shape is a tie, so the diagonal is~$0$.',
    'Ana rock, Ben paper: paper wins, and Ben gets $4$. The matrix records Ana’s points, so the entry is $−4$, not~$4$.',
    'Every win for Ana is worth $3$: rock beats scissors, paper beats rock, scissors beats paper.',
    'Ben’s other wins: scissors over paper ($−2$) and rock over scissors ($−1$). The points go with Ben’s winning shape.',
    'If Ben picks at random, each row’s average is Ana’s expected points: rock~$−1/3$, paper~$1/3$, scissors~$2/3$.',
  ],
  scene: `function scene(p){const W=MW*3,Hh=MH*3;
return(<g>
{p>3?<g opacity={fade(p,4)}>{band(MX+4,MY+MH*2+4,W+110,MH-8,GREEN,0.18)}</g>:null}
{mt(MX+W/2,MY-40,"Ben plays",{size:15,color:T2})}{mt(MX-14,MY-14,"Ana plays",{size:15,color:T2,anchor:"end"})}
{SH.map((s,k)=><g key={"l"+k}>{mt(MX-14,MY+MH*k+MH/2+6,s,{size:16,anchor:"end"})}{mt(MX+MW*k+MW/2,MY-14,s,{size:16})}</g>)}
{brk(MX,MY,W,Hh)}
{PV.map((row,i)=><g key={"r"+i}>{row.map((v,j)=>{const st=ST.at(i).at(j);return <g key={"c"+j} opacity={st===0?1:fade(p,st)}>{st===0||p>st-1?mt(MX+MW*j+MW/2,MY+MH*i+MH/2+7,(v>0?"+":"")+String(v).replace("-","−"),{size:22,color:ecol(v),bold:st===1}):null}</g>})}</g>)}
{p>0?<g opacity={fade(p,1)*(1-fade(p,2))}>{mt(MX-60,MY+Hh+44,"Ben wins 4 points, so Ana’s entry is −4",{size:17,color:RED,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)*(1-fade(p,3))}>{mt(MX-60,MY+Hh+44,"Ana wins: +3 every time",{size:17,color:GREEN,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)*(1-fade(p,4))}>{mt(MX-60,MY+Hh+44,"Ben’s rock wins 1, Ben’s scissors win 2",{size:17,color:RED,anchor:"start"})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(MX+W+56,MY-14,"average",{size:15,color:T2})}{AV.map((a,k)=><g key={"a"+k}>{mt(MX+W+56,MY+MH*k+MH/2+7,a,{size:20,bold:k===2})}</g>)}{mt(MX-60,MY+Hh+44,"scissors: (−1 + 3 + 0) / 3 = 2/3, the best row",{size:17,bold:true,anchor:"start"})}</g>:null}
</g>)}`,
};
