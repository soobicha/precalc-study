module.exports = {
  id: 'u4l7_lcd', iv: true, body: 280,
  caps: [
    'Add $2/((x − 2)(x + 1)) + 3/((x + 1)(x + 3))$. Make a column for every factor that appears in a bottom.',
    'Tick what each bottom already has. Both have $(x + 1)$. The first is missing $(x + 3)$; the second is missing $(x − 2)$.',
    'The LCD takes every column once: $(x − 2)(x + 1)(x + 3)$. The shared $(x + 1)$ is used once, not twice.',
    'Multiply each top by what its own bottom is missing: the $2$ becomes $2(x~+~3)$ and the $3$ becomes $3(x~−~2)$.',
    'Add the new tops: $2x + 6 + 3x − 6 = 5x$. Answer: $5x/((x~−~2)(x~+~1)(x~+~3))$.',
  ],
  scene: `function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);
const CX=[260,380,500],CW=104,cols=["(*x* − 2)","(*x* + 1)","(*x* + 3)"];const RY=[Y0+72,Y0+118,Y0+172];
const has=[[1,1,0],[0,1,1],[1,1,1]];const lab=["first bottom","second bottom","LCD"];const tops=["top 2","top 3",""];
function cell(r,c){const h=has.at(r).at(c)===1;const x=CX.at(c)-CW/2,y=RY.at(r)-22;
if(r===2){return<g key={"c"+r+c}opacity={f2}><rect x={x}y={y}width={CW}height="34"rx="5"fill={GREEN}opacity="0.18"stroke={GREEN}/>{mt(CX.at(c),y+23,cols.at(c),{size:17,bold:true,color:GREEN})}</g>}
return<g key={"c"+r+c}><rect x={x}y={y}width={CW}height="34"rx="5"fill="none"stroke="var(--cds-chart-grid)"/>
{h?<g opacity={f1}>{mt(CX.at(c),y+23,cols.at(c),{size:17,color:BLUE})}</g>:<g opacity={f1}>{mt(CX.at(c),y+23,"missing",{size:15,bold:true,color:RED})}</g>}</g>}
return(<g>
{cols.map((s,c)=><g key={"h"+c}>{mt(CX.at(c),Y0+26,s,{size:17,color:T2})}</g>)}
{lab.map((s,r)=><g key={"l"+r}opacity={r===2?f2:1}>{mt(40,RY.at(r)+1,s,{size:17,bold:r===2,color:r===2?GREEN:TX,anchor:"start"})}{r===2?null:mt(40,RY.at(r)+19,r===0?"(*x* − 2)(*x* + 1)":"(*x* + 1)(*x* + 3)",{size:14,color:T2,anchor:"start"})}</g>)}
{[0,1,2].map(r=>[0,1,2].map(c=>cell(r,c)))}
{p>2?<g opacity={f3}>{mt(566,RY.at(0)+1,"2 becomes 2(*x* + 3)",{size:16,bold:true,color:ORANGE,anchor:"start"})}{mt(566,RY.at(1)+1,"3 becomes 3(*x* − 2)",{size:16,bold:true,color:ORANGE,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{mt(40,Y0+228,"tops:  2(*x* + 3) + 3(*x* − 2) = 2*x* + 6 + 3*x* − 6 = 5*x*",{size:18,anchor:"start"})}
{mt(40,Y0+262,"sum = 5*x* / ((*x* − 2)(*x* + 1)(*x* + 3))",{size:19,bold:true,color:BLUE,anchor:"start"})}</g>:null}
</g>)}`,
};
