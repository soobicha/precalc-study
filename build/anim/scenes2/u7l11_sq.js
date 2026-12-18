const MAT=require('../mat.js');
module.exports = {
  id: 'u7l11_sq', iv: true, body: 300,
  consts: MAT+`const GX=150,GY=Y0+40,GW=90,GH=50;
function sg(v){return String(v).replace("-","−")}
function mini(x,y,V,c,lab){return <g>{brk(x,y,76,64,c)}{V.map((row,i)=><g key={"r"+i}>{row.map((v,j)=><g key={"c"+j}>{mt(x+19+38*j,y+22+30*i,sg(v),{size:16,color:c})}</g>)}</g>)}{mt(x+38,y+86,lab,{size:15,color:c})}</g>}`,
  caps: [
    'Expand $(A + B)(A + B)$ with a grid. The row letter is the left factor, the column letter is the right factor.',
    'Top row, $A$ on the left: $A · A = A²$ and $A · B = AB$.',
    'Bottom row, $B$ on the left: $B · A = BA$ and $B · B = B²$. So $(A~+~B)²~=~A²~+~AB~+~BA~+~B²$.',
    'With $A$ and $B$ from Step 6, $AB$ and $BA$ are different, so $AB + BA$ is not $2AB$.',
    'The shortcut $A² + 2AB + B²$ gives the wrong matrix. The true square keeps $AB$ and $BA$ apart.',
  ],
  scene: `function scene(p){const show=4>p||p<3.5;return(<g>
<g opacity={p>2.5?Math.max(0.25,1-(p-2.5)*1.5):1}>
{mt(GX+GW/2,GY-12,"*A*",{size:18,bold:true})}{mt(GX+GW*1.5,GY-12,"*B*",{size:18,bold:true})}
{mt(GX-14,GY+GH/2+6,"*A*",{size:18,bold:true,anchor:"end"})}{mt(GX-14,GY+GH*1.5+6,"*B*",{size:18,bold:true,anchor:"end"})}
{[0,1].map(i=><g key={"g"+i}>{[0,1].map(j=><rect key={"q"+j} x={GX+GW*j} y={GY+GH*i} width={GW} height={GH} fill={i===j?GRAY:(i===0?BLUE:RED)} fillOpacity={p>i?0.14:0.04} stroke={AX} strokeWidth="1"/>)}</g>)}
{p>0?<g opacity={fade(p,1)}>{mt(GX+GW/2,GY+GH/2+7,"*A*²",{size:20})}{mt(GX+GW*1.5,GY+GH/2+7,"*AB*",{size:20,bold:true,color:BLUE})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(GX+GW/2,GY+GH*1.5+7,"*BA*",{size:20,bold:true,color:RED})}{mt(GX+GW*1.5,GY+GH*1.5+7,"*B*²",{size:20})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(GX+GW*2+30,GY+GH+7,"= *A*² + *AB* + *BA* + *B*²",{size:20,anchor:"start"})}</g>:null}
</g>
{p>2?<g opacity={fade(p,3)}>{mini(60,Y0+150,[[4,-2],[1,-1]],BLUE,"AB")}{mini(220,Y0+150,[[2,4],[1,1]],RED,"BA")}{mt(178,Y0+190,"≠",{size:28,bold:true,color:RED})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mini(420,Y0+150,[[11,6],[3,2]],GREEN,"(A + B)², true")}{mini(590,Y0+150,[[13,0],[3,0]],RED,"A² + 2AB + B²")}{mt(548,Y0+190,"≠",{size:28,bold:true,color:RED})}</g>:null}
</g>)}`,
};
