const MAT=require('../mat.js');
module.exports = {
  id: 'u7l1_shapes', iv: true, body: 300,
  consts: MAT+`const LS=[[1,6],[2,3],[3,2],[6,1]];const PT=44,CX=210,CY=Y0+158;`,
  caps: [
    'Six entries in one row: a $1 × 6$ matrix (a row matrix).',
    'The same six entries in $2$ rows of $3$: a $2 × 3$ matrix, short and wide.',
    'Now $3$ rows of $2$: a $3 × 2$ matrix. Still six entries, but tall and narrow.',
    'Six rows of $1$: a $6 × 1$ matrix (a column matrix).',
    'Rows $×$ columns gives six every time. So the number of entries does not tell you the shape; the two dimensions, rows first, do.',
  ],
  scene: `function scene(p){const a=p>=3?3:Math.max(0,Math.floor(p));const u=p>=3?0:ease(p-a);const A=LS.at(a),B=LS.at(Math.min(3,a+1));
const rA=A.at(0),cA=A.at(1),rB=B.at(0),cB=B.at(1);const w=lerp(cA,cB,u)*PT,h=lerp(rA,rB,u)*PT;
return(<g>
{brk(CX-w/2-8,CY-h/2-6,w+16,h+12)}
{[0,1,2,3,4,5].map(k=>{const x=lerp(CX+(k%cA-(cA-1)/2)*PT,CX+(k%cB-(cB-1)/2)*PT,u),y=lerp(CY+(Math.floor(k/cA)-(rA-1)/2)*PT,CY+(Math.floor(k/cB)-(rB-1)/2)*PT,u);return <g key={"t"+k}><rect x={x-19} y={y-19} width="38" height="38" rx="6" fill="var(--cds-chart-reference-tint)" stroke={AX} strokeWidth="1"/>{mt(x,y+7,String(k+1),{size:19})}</g>})}
{mt(430,Y0+40,"rows × columns",{size:17,color:T2,anchor:"start"})}
{mt(430,Y0+74,"1 × 6 = 6",{size:20,anchor:"start",bold:1>p})}
{p>0?<g opacity={fade(p,1)}>{mt(430,Y0+108,"2 × 3 = 6",{size:20,anchor:"start",bold:p>0.5&&1.5>p,color:p>3.5?ORANGE:TX})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(430,Y0+142,"3 × 2 = 6",{size:20,anchor:"start",bold:p>1.5&&2.5>p,color:p>3.5?ORANGE:TX})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(430,Y0+176,"6 × 1 = 6",{size:20,anchor:"start",bold:p>2.5&&3.5>p})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(430,Y0+222,"same count, four shapes",{size:17,bold:true,anchor:"start"})}{mt(430,Y0+250,"2 × 3 and 3 × 2 are different",{size:17,color:ORANGE,anchor:"start"})}</g>:null}
</g>)}`,
};
