// XY(OX,OY,S,x0,x1,y0,y1,opt): real xy-plane helpers; opt.step tick-label step (g, arr, grid) as a consts string
module.exports=(OX,OY,S,x0,x1,y0,y1,opt)=>{const o=opt||{};const st=o.step||1;const sx=JSON.stringify(o.skipX||[]),sy=JSON.stringify(o.skipY||[]);return `const LST=${st};const SKX=${sx},SKY=${sy};const OX=${OX},OY=${OY},S=${S},X0=${x0},X1=${x1},Y0g=${y0},Y1g=${y1};const g=(a,b)=>[OX+S*a,OY-S*b];
const arr=(A,B,c,w,op,d)=>{const dx=B.at(0)-A.at(0),dy=B.at(1)-A.at(1),L=Math.hypot(dx,dy);if(L<3){return null}const ux=dx/L,uy=dy/L,h=Math.min(13,L*0.6);const E=[B.at(0)-ux*h,B.at(1)-uy*h];return(<g opacity={op===undefined?1:op}>{ln(A,E,c,w||3,1,d)}<polygon points={[B.at(0),B.at(1),E.at(0)-uy*6,E.at(1)+ux*6,E.at(0)+uy*6,E.at(1)-ux*6].join(" ")}fill={c}/></g>)};
const ks=(a,b)=>{const r=[];for(let k=a;k<=b;k++){r.push(k)}return r};
const grid=()=>(<g>{ks(X0,X1).map(k=><g key={"v"+k}>{ln(g(k,Y0g-0.4),g(k,Y1g+0.4),"var(--cds-chart-grid)",1)}</g>)}{ks(Y0g,Y1g).map(k=><g key={"h"+k}>{ln(g(X0-0.4,k),g(X1+0.4,k),"var(--cds-chart-grid)",1)}</g>)}
{ln(g(X0-0.5,0),g(X1+0.5,0),AX,1.4)}{ln(g(0,Y0g-0.5),g(0,Y1g+0.5),AX,1.4)}
{ks(X0,X1).filter(k=>k!==0&&!SKX.includes(k)&&k%LST===0).map(k=><g key={"x"+k}>{mt(g(k,0).at(0),g(k,0).at(1)+16,String(k).replace("-","−"),{size:12,color:T2})}</g>)}
{ks(Y0g,Y1g).filter(k=>k!==0&&!SKY.includes(k)&&k%LST===0).map(k=><g key={"y"+k}>{mt(g(0,k).at(0)-6,g(0,k).at(1)+4,String(k).replace("-","−"),{size:12,color:T2,anchor:"end"})}</g>)}
{mt(g(X1+0.5,0).at(0)+4,g(X1+0.5,0).at(1)+5,"*x*",{size:15,color:T2,anchor:"start"})}{mt(g(0,Y1g+0.5).at(0)+6,g(0,Y1g+0.5).at(1)+4,"*y*",{size:15,color:T2,anchor:"start"})}</g>);`};
