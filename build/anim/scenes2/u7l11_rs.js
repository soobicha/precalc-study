module.exports = {
  id: 'u7l11_rs', iv: true, body: 300,
  consts: `const S=40,PY=Y0+150,PX1=190,PX2=570;
function mul(A,B){return [A.at(0)*B.at(0)+A.at(1)*B.at(2),A.at(0)*B.at(1)+A.at(1)*B.at(3),A.at(2)*B.at(0)+A.at(3)*B.at(2),A.at(2)*B.at(1)+A.at(3)*B.at(3)]}
function rot(u){const t=Math.PI/2*u;return [Math.cos(t),-Math.sin(t),Math.sin(t),Math.cos(t)]}
function str(u){return [1+u,0,0,1]}
function P(cx,x,y){return [cx+S*x,PY-S*y]}
function Q(cx,m,x,y){return P(cx,m.at(0)*x+m.at(1)*y,m.at(2)*x+m.at(3)*y)}
function ar(A,B,c){const dx=B.at(0)-A.at(0),dy=B.at(1)-A.at(1),L=Math.hypot(dx,dy);if(3>L){return null}const ux=dx/L,uy=dy/L;const E=[B.at(0)-ux*12,B.at(1)-uy*12];return <g>{ln(A,E,c,4.5)}<polygon points={[B.at(0),B.at(1),E.at(0)-uy*6,E.at(1)+ux*6,E.at(0)+uy*6,E.at(1)-ux*6].join(" ")} fill={c}/></g>}
function panel(cx,m){const k=[-2,-1,0,1,2];return <g>
{k.map(i=><g key={"g"+i}>{ln(P(cx,i,-2.3),P(cx,i,2.3),"var(--cds-chart-grid)",1)}{ln(P(cx,-2.3,i),P(cx,2.3,i),"var(--cds-chart-grid)",1)}</g>)}
{ln(P(cx,-2.5,0),P(cx,2.5,0),AX,1.3)}{ln(P(cx,0,-2.5),P(cx,0,2.5),AX,1.3)}
{poly([Q(cx,m,0,0),Q(cx,m,1,0),Q(cx,m,1,1),Q(cx,m,0,1)],GRAY,0.28,GRAY)}
{ar(P(cx,0,0),Q(cx,m,1,0),BLUE)}{ar(P(cx,0,0),Q(cx,m,0,1),RED)}
</g>}`,
  caps: [
    '$S$ stretches sideways by 2; $R$ turns a quarter turn counterclockwise. Left: $RS$ ($S$ first). Right: $SR$ ($R$ first).',
    'First move. Left: stretch, so blue doubles to $(2,~0)$. Right: turn, so blue points up and red points left.',
    'Second move. Left: turn the wide rectangle, so it stands up. Right: stretch sideways, so red doubles to $(−2,~0)$.',
    'Tall versus wide: $RS ≠ SR$. Their columns: $RS$ sends blue to $(0,~2)$; $SR$ sends blue to $(0,~1)$.',
  ],
  scene: `function scene(p){const u1=ease(p),u2=ease(p-1);
const L=mul(rot(u2),str(u1));const Rm=mul(str(u2),rot(u1));return(<g>
{mt(PX1,Y0+18,"stretch, then turn: *RS*",{size:17,bold:true})}{mt(PX2,Y0+18,"turn, then stretch: *SR*",{size:17,bold:true})}
{panel(PX1,L)}{panel(PX2,Rm)}
{p>2?<g opacity={fade(p,3)}>{mt(PX1,PY+S*2.5+34,"tall: 1 wide, 2 high",{size:16})}{mt(PX2,PY+S*2.5+34,"wide: 2 wide, 1 high",{size:16})}{mt(380,PY+8,"≠",{size:40,bold:true,color:RED})}</g>:null}
</g>)}`,
};
