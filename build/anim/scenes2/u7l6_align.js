const MAT=require('../mat.js');
module.exports = {
  id: 'u7l6_align', iv: true, body: 300,
  consts: MAT+`const LX=18,NX=104,WX=290,RX=476,MY=Y0+44,CW=60,RW=66,CH=50;
const NV=[[6,4],[9,2],[3,8]],WV=[[3,2],[1,5],[4,0]];const RL=["green","black","herbal"];
function sg(v){return String(v)}`,
  caps: [
    "North's stock $N$ has columns small, large. West sent its stock with the columns the other way round.",
    'Both are 3 × 2, so a sum could be computed. But it would add large boxes to small boxes: meaningless.',
    'Reorder first: swap West’s two columns so the labels match $N$ exactly.',
    'Now add: $N + W$. Herbal, large: $8 + 4 = 12$ large boxes in the two stores.',
  ],
  scene: `function scene(p){const s=p>1?ease(p-1):0;const wl=WX+CW*s,wr=WX+CW*(1-s);return(<g>
{RL.map((r,i)=><g key={"l"+i}>{mt(LX,MY+CH*i+CH/2+6,r,{size:15,color:BLUE,anchor:"start"})}</g>)}
{mt(NX+CW/2,MY-10,"small",{size:13,color:RED})}{mt(NX+CW*1.5,MY-10,"large",{size:13,color:RED})}
{brk(NX,MY,CW*2,CH*3)}{cells(NX,MY,NV,CW,CH,21)}{mt(NX+CW,MY+CH*3+28,"*N*",{size:20})}
{mt(WX-24,MY+CH*1.5+8,"+",{size:28})}
{p>0&&1.5>p?<g opacity={fade(p,1)*(p>1?1-ease((p-1)*2):1)}>{band(NX+4,MY+4,CW-8,CH*3-8,RED,0.12)}{band(WX+4,MY+4,CW-8,CH*3-8,RED,0.12)}{mt(380,MY+CH*3+66,"small + large? This column mixes two kinds of box.",{size:17,bold:true,color:RED})}</g>:null}
{mt(wl+CW/2,MY-10,"large",{size:13,color:ORANGE,bold:true})}{mt(wr+CW/2,MY-10,"small",{size:13,color:RED})}
{brk(WX,MY,CW*2,CH*3)}
{WV.map((row,i)=><g key={"w"+i}><g>{mt(wl+CW/2,MY+CH*i+CH/2+7,sg(row.at(0)),{size:21,color:ORANGE})}</g><g>{mt(wr+CW/2,MY+CH*i+CH/2+7,sg(row.at(1)),{size:21})}</g></g>)}
{mt(WX+CW,MY+CH*3+28,p>1.5?"*W* (reordered)":"West as sent",{size:18})}
{p>2?<g opacity={fade(p,3)}>{mt(RX-20,MY+CH*1.5+8,"=",{size:28})}{mt(RX+RW/2,MY-10,"small",{size:13,color:RED})}{mt(RX+RW*1.5,MY-10,"large",{size:13,color:RED})}{brk(RX,MY,RW*2,CH*3)}
{NV.map((row,i)=><g key={"q"+i}>{row.map((a,j)=>{const b=WV.at(i).at(1-j);return <g key={"e"+j}>{mt(RX+RW*j+RW/2,MY+CH*i+16,a+" + "+b,{size:12,color:T2})}{mt(RX+RW*j+RW/2,MY+CH*i+40,String(a+b),{size:21,bold:true})}</g>})}</g>)}
{mt(RX+RW,MY+CH*3+28,"*N* + *W*",{size:20})}{band(RX+RW+4,MY+CH*2+4,RW-8,CH-8,GREEN,0.15)}</g>:null}
</g>)}`,
};
