const MAT=require('../mat.js');
module.exports = {
  id: 'u7l2_routes', iv: true, body: 300,
  consts: MAT+`const C1=[80,Y0+236],C2=[320,Y0+236],C3=[200,Y0+52],R=24,MX=490,MY=Y0+64,MW=68,MH=54;
const AR=[[C1,C2,0,false,[1]],[C1,C2,-58,false,[1]],[C2,C1,-58,false,[2]],[C1,C3,34,false,[1]],[C1,C3,-34,true,[1,3]],[C2,C3,0,true,[2,3]]];
const RV=[[0,2,2],[1,1,1],[1,1,0]];
function head(P,dx,dy,c){const L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;const E=[P.at(0)-ux*12,P.at(1)-uy*12];return <polygon points={[P.at(0),P.at(1),E.at(0)-uy*5.5,E.at(1)+ux*5.5,E.at(0)+uy*5.5,E.at(1)-ux*5.5].join(" ")} fill={c}/>}
function cv(A,B,k,two,c,w){const dx=B.at(0)-A.at(0),dy=B.at(1)-A.at(1),L=Math.hypot(dx,dy);const M=[(A.at(0)+B.at(0))/2-dy/L*k,(A.at(1)+B.at(1))/2+dx/L*k];
const ax=M.at(0)-A.at(0),ay=M.at(1)-A.at(1),la=Math.hypot(ax,ay),bx=M.at(0)-B.at(0),by=M.at(1)-B.at(1),lb=Math.hypot(bx,by);
const P=[A.at(0)+ax/la*R,A.at(1)+ay/la*R],Q=[B.at(0)+bx/lb*R,B.at(1)+by/lb*R];
return <g><path d={"M "+P.join(" ")+" Q "+M.join(" ")+" "+Q.join(" ")} fill="none" stroke={c} strokeWidth={w}/>{head(Q,Q.at(0)-M.at(0),Q.at(1)-M.at(1),c)}{two?head(P,P.at(0)-M.at(0),P.at(1)-M.at(1),c):null}</g>}`,
  caps: [
    'Rule: rows are starting cities, columns are ending cities, and an entry counts direct routes (single arrows).',
    'Row~1, leaving city~1: none to city~1, two to city~2, and two to city~3 (the one-way arrow and the two-headed one).',
    'Row~2, leaving city~2: one back to city~1, the loop to itself, and the two-headed arrow to city~3.',
    'Row~3, leaving city~3: only the two-headed arrows leave it, one to city~1 and one to city~2. No loop, so~$0$.',
    'Check: $7$ arrows, $2$ of them two-headed, make $7 + 2 = 9$ routes, and the entries add to $9$.',
  ],
  scene: `function scene(p){const cr=p>0.5&&3.5>p?Math.round(p):0;
return(<g>
{AR.map((a,i)=>{const lit=a.at(4).includes(cr);return <g key={"a"+i}>{cv(a.at(0),a.at(1),a.at(2),a.at(3),lit?BLUE:GRAY,lit?3.5:2)}</g>})}
<path d={"M "+(C2.at(0)+20)+" "+(C2.at(1)-14)+" C "+(C2.at(0)+84)+" "+(C2.at(1)-56)+" "+(C2.at(0)+84)+" "+(C2.at(1)+56)+" "+(C2.at(0)+21)+" "+(C2.at(1)+13)} fill="none" stroke={cr===2?BLUE:GRAY} strokeWidth={cr===2?3.5:2}/>
{head([C2.at(0)+21,C2.at(1)+13],-63,-43,cr===2?BLUE:GRAY)}
{[C1,C2,C3].map((C,i)=><g key={"n"+i}><circle cx={C.at(0)} cy={C.at(1)} r={R} fill="var(--cds-chart-reference-tint)" stroke={cr===i+1?BLUE:TX} strokeWidth={cr===i+1?3:1.5}/>{mt(C.at(0),C.at(1)+7,String(i+1),{size:20,bold:true})}</g>)}
{[1,2,3].map(k=><g key={"rl"+k}>{mt(MX-10,MY+MH*(k-1)+MH/2+6,"from "+k,{size:15,color:BLUE,anchor:"end"})}{mt(MX+MW*(k-1)+MW/2,MY-12,"to "+k,{size:15,color:RED})}</g>)}
{cr>0?band(MX+4,MY+MH*(cr-1)+4,MW*3-8,MH-8,BLUE,0.18):null}
{brk(MX,MY,MW*3,MH*3)}
{RV.map((row,i)=><g key={"v"+i} opacity={fade(p,i+1)}>{p>i?row.map((v,j)=><g key={"e"+j}>{mt(MX+MW*j+MW/2,MY+MH*i+MH/2+7,String(v),{size:22})}</g>):null}</g>)}
{p>3?<g opacity={fade(p,4)}>{mt(MX-60,MY+MH*3+34,"arrows: 7 + 2 two-headed = 9",{size:16,anchor:"start"})}{mt(MX-60,MY+MH*3+60,"entries: 0+2+2+1+1+1+1+1+0 = 9",{size:16,bold:true,anchor:"start"})}</g>:null}
</g>)}`,
};
