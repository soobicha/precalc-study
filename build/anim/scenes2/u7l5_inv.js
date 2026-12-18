const MAT=require('../mat.js');
module.exports = {
  id: 'u7l5_inv', iv: true, body: 300,
  consts: MAT+`const CX=40,DX=270,RX=500,MY=Y0+40,CW=86,CH=74;const AV=[[-2,8],[-3,1]],NV=[[2,-8],[3,-1]];
function sg(v){return String(v).replace("-","−")}function nc(v){if(v>0){return GREEN}if(0>v){return RED}return TX}
function pr(v){return 0>v?"("+sg(v)+")":sg(v)}`,
  caps: [
    'Start with $A$. Its opposite $−A$ comes from changing the sign of every entry.',
    'Negative entries turn positive: $−2$ becomes $2$ and $−3$ becomes $3$. Positive entries turn negative.',
    'Add $A + (−A)$ position by position. Each entry meets its own opposite, as in~$−2 + 2 = 0$.',
    'Every position gives 0, so $A + (−A) = O$, the zero matrix. It does the job the number 0 does.',
  ],
  scene: `function scene(p){return(<g>
{brk(CX,MY,CW*2,CH*2)}{AV.map((row,i)=><g key={"a"+i}>{row.map((v,j)=><g key={"e"+j}>{mt(CX+CW*j+CW/2,MY+CH*i+CH/2+8,sg(v),{size:24,color:nc(v)})}</g>)}</g>)}
{mt(CX+CW,MY+CH*2+34,"*A*",{size:20})}
{p>0?<g opacity={fade(p,1)}>
{brk(DX,MY,CW*2,CH*2)}{NV.map((row,i)=><g key={"n"+i}>{row.map((v,j)=><g key={"e"+j}>{mt(DX+CW*j+CW/2,MY+CH*i+CH/2+8,sg(v),{size:24,bold:true,color:nc(v)})}</g>)}</g>)}
{mt(DX+CW,MY+CH*2+34,"−*A*",{size:20})}
</g>:null}
{p>0&&2.5>p?<g opacity={fade(p,1)}>{mt(380,MY+CH*2+80,"the opposite of −2 is +2, not −2",{size:17,color:RED,bold:true})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(DX-36,MY+CH+10,"+",{size:30})}{mt(RX-36,MY+CH+10,"=",{size:30})}{brk(RX,MY,CW*2,CH*2)}
{AV.map((row,i)=><g key={"r"+i}>{row.map((v,j)=><g key={"e"+j}>{mt(RX+CW*j+CW/2,MY+CH*i+24,sg(v)+" + "+pr(NV.at(i).at(j)),{size:13,color:T2})}{mt(RX+CW*j+CW/2,MY+CH*i+56,"0",{size:24,bold:true})}</g>)}</g>)}
</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(RX+CW,MY+CH*2+34,"*O*, the zero matrix",{size:20,bold:true,color:GREEN})}{mt(380,MY+CH*2+80,"just like 7 + (−7) = 0 for numbers",{size:17,color:T2})}</g>:null}
</g>)}`,
};
