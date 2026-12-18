const MAT=require('../mat.js');
module.exports = {
  id: 'u7l6_order', iv: true, body: 290,
  consts: MAT+`const LX=18,NX=104,SX=274,RX=444,MY=Y0+44,CW=56,RW=76,CH=50;
const NV=[[6,4],[9,2],[3,8]],SV=[[5,7],[4,6],[10,3]];const RL=["green","black","herbal"],CL=["small","large"];
function sg(v){return String(v).replace("-","−")}function nc(v){if(v>0){return GREEN}if(0>v){return RED}return TX}
function heads(x,w){return <g>{CL.map((c,j)=><g key={"h"+j}>{mt(x+w*j+w/2,MY-10,c,{size:13,color:RED})}</g>)}</g>}
function mat3(x,V,op,bold){return <g opacity={op}>{V.map((row,i)=><g key={"r"+i}>{row.map((v,j)=><g key={"c"+j}>{mt(x+CW*j+CW/2,MY+CH*i+CH/2+7,sg(v),{size:21,bold:bold})}</g>)}</g>)}</g>}`,
  caps: [
    "North's stock $N$ and South's stock $S$. Rows are teas, columns are box sizes, entries are boxes.",
    'How many more does North have than South? That is $N − S$, with North first, entry by entry.',
    'Herbal, small: $3 − 10 = −7$. The minus sign means North has 7 fewer.',
    'Reverse the order and every sign flips: $S − N = −(N − S)$. Now herbal,~small is~$+7$: South has 7 more.',
  ],
  scene: `function scene(p){const f=p>2?ease(p-2):0;return(<g>
{RL.map((r,i)=><g key={"l"+i}>{mt(LX,MY+CH*i+CH/2+6,r,{size:15,color:BLUE,anchor:"start"})}</g>)}
{p>1.5?<g opacity={fade(p,2)}>{band(NX+4,MY+CH*2+4,CW-8,CH-8,ORANGE,0.22)}{band(SX+4,MY+CH*2+4,CW-8,CH-8,ORANGE,0.22)}{band(RX+4,MY+CH*2+4,RW-8,CH-8,ORANGE,0.22)}</g>:null}
{heads(NX,CW)}{brk(NX,MY,CW*2,CH*3)}{mat3(NX,NV,1-f,false)}{mat3(NX,SV,f,false)}
{mt(NX+CW,MY+CH*3+28,"*N*",{size:20,op:1-f})}{mt(NX+CW,MY+CH*3+28,"*S*",{size:20,op:f})}
{mt(SX-15,MY+CH*1.5+8,"−",{size:28})}
{heads(SX,CW)}{brk(SX,MY,CW*2,CH*3)}{mat3(SX,SV,1-f,false)}{mat3(SX,NV,f,false)}
{mt(SX+CW,MY+CH*3+28,"*S*",{size:20,op:1-f})}{mt(SX+CW,MY+CH*3+28,"*N*",{size:20,op:f})}
{p>0?<g opacity={fade(p,1)}>{mt(RX-15,MY+CH*1.5+8,"=",{size:28})}{heads(RX,RW)}{brk(RX,MY,RW*2,CH*3)}
{NV.map((row,i)=><g key={"q"+i}>{row.map((a,j)=>{const b=SV.at(i).at(j);return <g key={"e"+j}>
<g opacity={1-f}>{mt(RX+RW*j+RW/2,MY+CH*i+16,a+" − "+b,{size:12,color:T2})}{mt(RX+RW*j+RW/2,MY+CH*i+40,sg(a-b),{size:21,bold:true,color:nc(a-b)})}</g>
<g opacity={f}>{mt(RX+RW*j+RW/2,MY+CH*i+16,b+" − "+a,{size:12,color:T2})}{mt(RX+RW*j+RW/2,MY+CH*i+40,sg(b-a),{size:21,bold:true,color:nc(b-a)})}</g>
</g>})}</g>)}
{mt(RX+RW,MY+CH*3+28,"*N* − *S*",{size:20,op:1-f})}{mt(RX+RW,MY+CH*3+28,"*S* − *N*",{size:20,op:f})}</g>:null}
{p>1&&2.6>p?<g opacity={fade(p,2)}>{mt(380,MY+CH*3+70,"−7: North has 7 fewer small boxes of herbal tea",{size:18,bold:true,color:RED})}</g>:null}
{p>2.4?<g opacity={fade(p-0.4,3)}>{mt(380,MY+CH*3+70,"+7: South has 7 more. Same fact, read from the other side.",{size:18,bold:true,color:GREEN})}</g>:null}
</g>)}`,
};
