module.exports = {
  id: 'u7l8_order', iv: true, body: 300,
  consts: `const S=40,PY=Y0+160,PX1=190,PX2=570;
function mul(A,B){return [A.at(0)*B.at(0)+A.at(1)*B.at(2),A.at(0)*B.at(1)+A.at(1)*B.at(3),A.at(2)*B.at(0)+A.at(3)*B.at(2),A.at(2)*B.at(1)+A.at(3)*B.at(3)]}
function rot(u){const t=Math.PI/2*u;return [Math.cos(t),-Math.sin(t),Math.sin(t),Math.cos(t)]}
function flip(u){return [1,0,0,1-2*u]}
function P(cx,x,y){return [cx+S*x,PY-S*y]}
function Q(cx,m,x,y){return P(cx,m.at(0)*x+m.at(1)*y,m.at(2)*x+m.at(3)*y)}
const FP=[[0.25,0.2],[0.25,1.7],[1.1,1.7]],FQ=[[0.25,1.0],[0.85,1.0]];
function ar(A,B,c){const dx=B.at(0)-A.at(0),dy=B.at(1)-A.at(1),L=Math.hypot(dx,dy);if(3>L){return null}const ux=dx/L,uy=dy/L;const E=[B.at(0)-ux*12,B.at(1)-uy*12];return <g>{ln(A,E,c,4.5)}<polygon points={[B.at(0),B.at(1),E.at(0)-uy*6,E.at(1)+ux*6,E.at(0)+uy*6,E.at(1)-ux*6].join(" ")} fill={c}/></g>}
function panel(cx,m){const k=[-2,-1,0,1,2];return <g>
{k.map(i=><g key={"g"+i}>{ln(P(cx,i,-2.3),P(cx,i,2.3),"var(--cds-chart-grid)",1)}{ln(P(cx,-2.3,i),P(cx,2.3,i),"var(--cds-chart-grid)",1)}</g>)}
{ln(P(cx,-2.5,0),P(cx,2.5,0),AX,1.3)}{ln(P(cx,0,-2.5),P(cx,0,2.5),AX,1.3)}
<polyline points={FP.map(q=>Q(cx,m,q.at(0),q.at(1)).join(",")).join(" ")} fill="none" stroke={GRAY} strokeWidth="5" strokeLinecap="round"/>
{ln(Q(cx,m,0.25,1.0),Q(cx,m,0.85,1.0),GRAY,5)}
{ar(P(cx,0,0),Q(cx,m,1,0),BLUE)}{ar(P(cx,0,0),Q(cx,m,0,1),RED)}
</g>}`,
  caps: [
    '$R$ turns a quarter turn counterclockwise; $X$ flips over the $x$-axis. Left: $R$ first. Right: $X$ first.',
    'First step. Left: rotate. Right: reflect.',
    'Second step. Left: reflect. Right: rotate.',
    'Different endings, so $X∘R ≠ R∘X$. The order of the steps matters, just as for functions.',
  ],
  scene: `function scene(p){const u1=ease(p),u2=ease(p-1);
const L=mul(flip(u2),rot(u1));const Rm=mul(rot(u2),flip(u1));return(<g>
{mt(PX1,Y0+18,"rotate, then reflect: *X*∘*R*",{size:17,bold:true})}{mt(PX2,Y0+18,"reflect, then rotate: *R*∘*X*",{size:17,bold:true})}
{panel(PX1,L)}{panel(PX2,Rm)}
{p>2?<g opacity={fade(p,3)}>{mt(PX1,PY+S*2.5+30,"blue (0, −1), red (−1, 0)",{size:16})}{mt(PX2,PY+S*2.5+30,"blue (0, 1), red (1, 0)",{size:16})}{mt(380,PY+8,"≠",{size:40,bold:true,color:RED})}</g>:null}
</g>)}`,
};
