const XY=require('../xy.js');
module.exports = {
  id: 'u6l6_blind', iv: true, body: 300,
  consts: XY(170,"Y0+150",36,-4,4,-4,4,{skipX:[-4,-3,-2,-1,1,2,3,4],skipY:[-4,-3,-2,-1,1,2,3,4]}),
  caps: [
    '$(2,~3)$ and $(−2,~−3)$ point in exactly opposite directions.',
    'Same ratio: $3/2 = 1.5$ and $(−3)/(−2) = 1.5$. So the calculator gives $tan⁻¹(1.5) ≈ 56.3°$ for both (orange).',
    'For $(2,~3)$ that is right: the orange ray lies along the arrow.',
    'For $(−2,~−3)$ it points the opposite way. The signs $(−,~−)$ say left and down: quadrant III.',
    'Turn the calculator’s answer around: $56.3° + 180° = 236.3°$. Now the ray lies along $(−2,~−3)$.',
  ],
  scene: `function apath(C,r,a0,a1){let d="";for(let i=0;i<=30;i++){const t=(a0+(a1-a0)*i/30)*Math.PI/180;d+=(i===0?"M ":" L ")+(C.at(0)+r*Math.cos(t)).toFixed(1)+" "+(C.at(1)-r*Math.sin(t)).toFixed(1)}return d}function rayp(C,r,a){const t=a*Math.PI/180;return[C.at(0)+r*Math.cos(t),C.at(1)-r*Math.sin(t)]}
function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const O=g(0,0);const a=56.31+180*ease(p-3);
return(<g>
{grid()}
{arr(O,g(2,3),TX,4.5)}{mt(g(2,3).at(0)+8,g(2,3).at(1)+4,"(2, 3)",{size:15,bold:true,anchor:"start"})}
{arr(O,g(-2,-3),PURPLE,4.5)}{mt(g(-2,-3).at(0)-8,g(-2,-3).at(1)+8,"(−2, −3)",{size:15,bold:true,color:PURPLE,anchor:"end"})}
{p>0?<g opacity={f1}>{ln(O,rayp(O,124,a),ORANGE,3,1,"8 5")}<path d={apath(O,30,0,a)}fill="none"stroke={ORANGE}strokeWidth="2"/>{mt(rayp(O,a>90?60:48,a/2).at(0)+(a>90?-4:4),rayp(O,a>90?60:48,a/2).at(1)+5,Math.round(a*10)/10+"°",{size:14,bold:true,color:ORANGE,anchor:a>90?"end":"start"})}</g>:null}
{mt(380,Y0+36,"(2, 3):  3/2 = 1.5",{size:19,anchor:"start"})}
{mt(380,Y0+66,"(−2, −3):  (−3)/(−2) = 1.5",{size:19,color:PURPLE,anchor:"start"})}
{p>0?<g opacity={f1}>{mt(380,Y0+108,"tan⁻¹(1.5) ≈ 56.3° for both",{size:19,bold:true,color:ORANGE,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{mt(380,Y0+150,"(2, 3): quadrant I, 56.3° ✓",{size:18,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(380,Y0+186,"(−2, −3): quadrant III, not 56.3°",{size:18,color:RED,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{mt(380,Y0+230,"56.3° + 180° = 236.3°",{size:22,bold:true,color:PURPLE,anchor:"start"})}{mt(380,Y0+256,"sketch first, then fix the calculator",{size:15,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
