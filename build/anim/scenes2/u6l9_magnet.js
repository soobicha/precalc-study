module.exports = {
  id: 'u6l9_magnet', iv: true, body: 300,
  consts: `const OX=96,OYm=Y0+236,K=44;const g=(a,b)=>[OX+K*a,OYm-K*b];
const arr=(A,B,c,w,op,d)=>{const dx=B.at(0)-A.at(0),dy=B.at(1)-A.at(1),L=Math.hypot(dx,dy);if(3>L){return null}const ux=dx/L,uy=dy/L,h=Math.min(13,L*0.6);const E=[B.at(0)-ux*h,B.at(1)-uy*h];return<g opacity={op===undefined?1:op}>{ln(A,E,c,w||3,1,d)}<polygon points={[B.at(0),B.at(1),E.at(0)-uy*6,E.at(1)+ux*6,E.at(0)+uy*6,E.at(1)-ux*6].join(" ")}fill={c}/></g>};`,
  caps: [
    'Two magnets pull a ball: $5$ N along the bottom, and $3$ N at $100°$ from that pull.',
    'Slide the $3$ N arrow so its tail sits on the head of the $5$ N arrow. The combined pull runs from the ball to its tip.',
    'The corner of this triangle at the head of the $5$ N arrow is $180° − 100° = 80°$, not $100°$.',
    'Law of cosines with $80°$: $√(34 − 30~cos~80°) ≈ 5.37$, so about $5.4$ N, at about $33°$ from the $5$ N pull.',
    'Trap: $100°$ in the formula gives $≈ 6.26$, the other diagonal (dashed red). Too long: the pulls partly oppose.',
  ],
  scene: `function apath(C,r,a0,a1){let d="";for(let i=0;i<=30;i++){const t=(a0+(a1-a0)*i/30)*Math.PI/180;d+=(i===0?"M ":" L ")+(C.at(0)+r*Math.cos(t)).toFixed(1)+" "+(C.at(1)-r*Math.sin(t)).toFixed(1)}return d}function rayp(C,r,a){const t=a*Math.PI/180;return[C.at(0)+r*Math.cos(t),C.at(1)-r*Math.sin(t)]}
function scene(p){const O=g(0,0);const fx=3*Math.cos(100*Math.PI/180),fy=3*Math.sin(100*Math.PI/180);const F1=g(5,0),F2=g(fx,fy),S2=g(5+fx,fy);const e=ease(p);const P=g(5*e,0),Q=g(5*e+fx,fy);
return(<g>
{ln(g(-1.2,0),g(6.2,0),AX,1)}
{p>0?<g opacity={fade(p,1)}>{ln(F2,S2,GRAY,1.5,1,"5 5")}</g>:null}
{p>3?<g opacity={fade(p,4)}>{ln(F2,F1,RED,3,1,"8 5")}{mt(F2.at(0)-10,F2.at(1)-8,"6.26 ✗",{size:15,bold:true,color:RED,anchor:"end"})}</g>:null}
{p>0?<g opacity={fade(p,1)}>{arr(O,S2,TX,4.5)}</g>:null}
{arr(O,F1,PURPLE,4.5)}{mt(g(2.5,0).at(0),g(2.5,0).at(1)+22,"5 N",{size:16,bold:true,color:PURPLE})}
{arr(O,F2,GREEN,3,0.35)}
{arr(P,Q,GREEN,4.5)}{mt((P.at(0)+Q.at(0))/2+(e>0.5?12:-12),(P.at(1)+Q.at(1))/2+4,"3 N",{size:16,bold:true,color:GREEN,anchor:e>0.5?"start":"end"})}
<path d={apath(O,22,0,100)}fill="none"stroke={T2}strokeWidth="1.5"/>{0.05>p?mt(rayp(O,36,50).at(0),rayp(O,36,50).at(1)+5,"100°",{size:14,color:T2}):null}
{p>1?<g opacity={fade(p,2)}><path d={apath(F1,26,100,180)}fill="none"stroke={ORANGE}strokeWidth="2.5"/>{mt(F1.at(0)+12,F1.at(1)-8,"80°",{size:15,bold:true,color:ORANGE,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)}><path d={apath(O,56,0,33.4)}fill="none"stroke={TX}strokeWidth="1.5"/>{mt(rayp(O,70,14).at(0),rayp(O,70,14).at(1)+5,"33°",{size:14,anchor:"start"})}{mt(S2.at(0)+8,S2.at(1)-6,"5.4 N",{size:16,bold:true,anchor:"start"})}</g>:null}
{dot(O,TX,6)}
{mt(420,Y0+36,"angle between the pulls: 100°",{size:17,anchor:"start"})}
{p>1?<g opacity={fade(p,2)}>{mt(420,Y0+70,"inside the triangle: 80°",{size:18,bold:true,color:ORANGE,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(420,Y0+110,"5² + 3² − 2·5·3 cos 80°",{size:17,anchor:"start"})}{mt(420,Y0+136,"≈ 34 − 5.21 = 28.79",{size:17,anchor:"start"})}{mt(420,Y0+164,"√28.79 ≈ 5.37 N",{size:19,bold:true,anchor:"start"})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(420,Y0+206,"with 100°: √(34 + 5.21) ≈ 6.26",{size:17,color:RED,anchor:"start"})}{mt(420,Y0+232,"that is the other diagonal",{size:14,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
