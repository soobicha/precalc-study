const MAT=require('../mat.js');
module.exports = {
  id: 'u7l4_undef', iv: true, body: 300,
  consts: MAT+`const AX0=130,BX0=470,MY=Y0+40,CW=76,CH=56;const AV=[[1,0],[3,5],[0,1]],BV=[[5,7],[-1,0]];`,
  caps: [
    'Can these be added? $A$ is $3 × 2$ and $B$ is $2 × 2$. Check the dimensions first.',
    'Lay $B$ over $A$, position by position. The first two rows find partners.',
    'Row~3 of $A$ has no partners in $B$: there is nothing in those positions to add.',
    'So $A + B$ is undefined. Only matrices with exactly the same dimensions can be added or subtracted.',
  ],
  scene: `function scene(p){const e=ease(p);const bx=lerp(BX0,AX0,e);
return(<g>
{brk(AX0,MY,CW*2,CH*3)}{cells(AX0,MY,AV,CW,CH,22)}
{mt(AX0+CW,MY+CH*3+34,"*A*: 3 × 2",{size:18})}
<g opacity={1-0.65*e}>{brk(BX0,MY,CW*2,CH*2)}{cells(BX0,MY,BV,CW,CH,22)}{mt(BX0+CW,MY+CH*2+34,"*B*: 2 × 2",{size:18})}</g>
{p>0?<g opacity={fade(p,1)}>{[0,1].map(i=><g key={"o"+i}>{[0,1].map(j=><rect key={"q"+j} x={bx+CW*j+5} y={MY+CH*i+5} width={CW-10} height={CH-10} rx="5" fill={GREEN} fillOpacity="0.12" stroke={GREEN} strokeWidth="2" strokeDasharray="5 4"/>)}</g>)}</g>:null}
{e>0.95?<g>{BV.map((row,i)=><g key={"pl"+i}>{row.map((v,j)=><g key={"pe"+j}>{mt(AX0+CW*j+CW-8,MY+CH*i+18,(0>v?"+(":"+")+String(v).replace("-","−")+(0>v?")":""),{size:12,bold:true,color:GREEN,anchor:"end"})}</g>)}</g>)}</g>:null}
{p>1?<g opacity={fade(p,2)}>{[0,1].map(j=><g key={"m"+j}><rect x={AX0+CW*j+5} y={MY+CH*2+5} width={CW-10} height={CH-10} rx="5" fill={RED} fillOpacity="0.1" stroke={RED} strokeWidth="2" strokeDasharray="5 4"/>{mt(AX0+CW*j+CW-8,MY+CH*2+18,"+ ?",{size:14,bold:true,color:RED,anchor:"end"})}</g>)}{mt(AX0+CW*2+30,MY+CH*2+CH/2+6,"no partners",{size:17,bold:true,color:RED,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(440,MY+CH*3+14,"*A* + *B* is undefined",{size:24,bold:true,color:RED,anchor:"start"})}{mt(440,MY+CH*3+42,"dimensions must match exactly",{size:16,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
