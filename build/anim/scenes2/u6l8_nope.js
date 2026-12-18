const XY=require('../xy.js');
module.exports = {
  id: 'u6l8_nope', iv: true, body: 300,
  consts: XY(200,"Y0+262",26,-6,6,0,9,{skipX:[-6,-5,-4,-3,-2,-1,1,2,3,4,5,6],skipY:[1,2,3,4,5,6,7,8,9]}),
  caps: [
    '$𝐚$: length $6$ at $30°$. $𝐛$: length $4$ at $90°$. What is $𝐚 + 𝐛$?',
    'Shortcut guess: add the lengths, $6 + 4 = 10$, and add the angles, $30°~+~90°~=~120°$ (gray).',
    'The real way: slide $𝐛$ so its tail sits on the tip of $𝐚$. The sum runs from the start of $𝐚$ to the tip of $𝐛$.',
    'Real sum $≈ (5.20,~7)$: length $≈ 8.72$, not $10$; direction $≈ 53.41°$, between $30°$ and $90°$, nowhere near $120°$.',
  ],
  scene: `function apath(C,r,a0,a1){let d="";for(let i=0;i<=30;i++){const t=(a0+(a1-a0)*i/30)*Math.PI/180;d+=(i===0?"M ":" L ")+(C.at(0)+r*Math.cos(t)).toFixed(1)+" "+(C.at(1)-r*Math.sin(t)).toFixed(1)}return d}function rayp(C,r,a){const t=a*Math.PI/180;return[C.at(0)+r*Math.cos(t),C.at(1)-r*Math.sin(t)]}
function scene(p){const O=g(0,0);const ax=5.1962,ay=3;const e=ease(p-1);const P=g(ax*e,ay*e);const Bt=g(ax*e,ay*e+4);const S2=g(ax,7);const W=g(10*Math.cos(120*Math.PI/180),10*Math.sin(120*Math.PI/180));
return(<g>
{grid()}
{p>0?<g opacity={fade(p,1)}>{arr(O,W,GRAY,3.5,1,"7 5")}{mt(W.at(0)+10,W.at(1)+4,"10 at 120° ✗",{size:15,bold:true,color:RED,anchor:"start"})}<path d={apath(O,22,0,120)}fill="none"stroke={GRAY}strokeWidth="1.5"/></g>:null}
{p>1?<g opacity={fade(p,2)}>{arr(O,S2,TX,4.5)}{mt(S2.at(0),S2.at(1)-12,"(5.20, 7)",{size:15,bold:true})}</g>:null}
{arr(O,g(ax,ay),PURPLE,4.5)}{mt(g(ax*0.55,ay*0.55).at(0)+6,g(ax*0.55,ay*0.55).at(1)+18,"𝐚",{size:19,bold:true,color:PURPLE,anchor:"start"})}
{arr(P,Bt,GREEN,4.5)}{mt(P.at(0)+10,(P.at(1)+Bt.at(1))/2+5,"𝐛",{size:19,bold:true,color:GREEN,anchor:"start"})}
{mt(390,Y0+36,"𝐚 = 6 at 30°,   𝐛 = 4 at 90°",{size:19,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{mt(390,Y0+78,"guess: 10 at 120°",{size:19,color:RED,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(390,Y0+118,"𝐚 ≈ (5.20, 3),  𝐛 = (0, 4)",{size:18,anchor:"start"})}{mt(390,Y0+146,"𝐚 + 𝐛 ≈ (5.20, 7)",{size:19,bold:true,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(390,Y0+190,"length √(5.20² + 7²) ≈ 8.72",{size:18,anchor:"start"})}{mt(390,Y0+218,"direction tan⁻¹(7 / 5.20) ≈ 53.41°",{size:18,anchor:"start"})}{mt(390,Y0+254,"convert, add, convert back",{size:15,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
