module.exports = {
  id: 'u8l7_tree', body: 300,
  consts: `const S0=[50,Y0+150],V1=[[180,Y0+75],[180,Y0+225]],LV=[[320,Y0+38],[320,Y0+112],[320,Y0+188],[320,Y0+262]],WX=566;
const PRD=["1/5 · 1/5 = 1/25","1/5 · 4/5 = 4/25","4/5 · 1/5 = 4/25","4/5 · 4/5 = 16/25"],XL=[2,1,1,0];
function bc(j,p){return p>1&&XL.at(j)===1?ORANGE:AX}
function lab(a,b,s,up){return mt((a.at(0)+b.at(0))/2-4,(a.at(1)+b.at(1))/2+(up?-8:18),s,{size:13,color:T2})}`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);return(<g>
{mt(180,Y0+14,"visit 1",{size:14,color:T2})}{mt(320,Y0+14,"visit 2",{size:14,color:T2})}
{ln(S0,V1.at(0),p>1?ORANGE:AX,2.5,1)}{ln(S0,V1.at(1),p>1?ORANGE:AX,2.5,1)}
{mt(96,Y0+98,"free 1/5",{size:13,color:T2})}{mt(92,Y0+212,"no 4/5",{size:13,color:T2})}
{LV.map((L,j)=><g key={"l"+j}>{ln(V1.at(j>1?1:0),L,bc(j,p),2.5,1)}{lab(V1.at(j>1?1:0),L,j%2?"no 4/5":"free 1/5",j%2===0)}{dot(L,TX,4)}</g>)}
{dot(S0,TX,5)}{dot(V1.at(0),TX,4)}{dot(V1.at(1),TX,4)}
{p>0?<g opacity={a1}>{LV.map((L,j)=><g key={"p"+j}>{mt(L.at(0)+14,L.at(1)+6,PRD.at(j),{size:16,anchor:"start",color:p>1&&XL.at(j)===1?ORANGE:TX})}</g>)}</g>:null}
{p>1?<g opacity={a2}>{LV.map((L,j)=><g key={"x"+j}>{mt(L.at(0)+170,L.at(1)+6,"X = "+XL.at(j),{size:16,anchor:"start",bold:true,color:XL.at(j)===1?ORANGE:T2})}</g>)}</g>:null}
{p>2?<g opacity={a3}>{mt(WX,Y0+60,"P(X = 0) = 16/25",{size:17,anchor:"start"})}{mt(WX,Y0+92,"P(X = 1) = 4/25 + 4/25",{size:17,anchor:"start",color:ORANGE})}{mt(WX+70,Y0+116,"= 8/25",{size:17,anchor:"start",bold:true,color:ORANGE})}{mt(WX,Y0+148,"P(X = 2) = 1/25",{size:17,anchor:"start"})}</g>:null}
{p>3?<g opacity={a4}>{mt(WX,Y0+200,"16 + 8 + 1 = 25",{size:17,anchor:"start",bold:true,color:GREEN})}{mt(WX,Y0+226,"total 25/25 = 1",{size:16,anchor:"start",color:GREEN})}{mt(WX,Y0+262,"one path only: 21/25",{size:15,anchor:"start",color:RED})}</g>:null}
</g>)}`,
  caps: [
    'Each visit gives a free dessert with chance $1/5$, independently. For two visits, draw every path through the tree.',
    'Multiply along each path. Free then free: $1/5~·~1/5~=~1/25$. No then no: $4/5~·~4/5~=~16/25$.',
    'Label each path by $X$, the number of free desserts. Two different paths give $X~=~1$: lucky on the first visit, or on the second.',
    'Add the paths with the same $X$: $P(X~=~1)~=~4/25~+~4/25~=~8/25$.',
    'Check: $16~+~8~+~1~=~25$, so the total is $1$. Counting only one $X~=~1$ path gives $21/25$, and the check catches it.',
  ],
};
