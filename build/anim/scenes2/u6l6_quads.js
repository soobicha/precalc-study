const XY=require('../xy.js');
module.exports = {
  id: 'u6l6_quads', iv: true, body: 300,
  consts: XY(170,"Y0+150",18,-7,7,-7,7,{skipX:[-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7],skipY:[-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7]}),
  caps: [
    '$(−5,~6)$: signs $(−,~+)$, so left and up, quadrant II. Expect an angle between $90°$ and $180°$.',
    'Calculator: $tan⁻¹(6/(−5)) = tan⁻¹(−1.2) ≈ −50.2°$. That points down and right: the wrong way.',
    'Add $180°$ to turn it around: $−50.2° + 180° = 129.8°$. Quadrant II, as expected.',
    '$(−2,~−4)$: quadrant III. The ratio $(−4)/(−2) = 2$ gives $63.4°$, up and right. The two minus signs hid the problem.',
    'Add $180°$: $63.4° + 180° = 243.4°$. Quadrant III, as expected.',
    '$(4,~−6)$: quadrant IV. The calculator’s $−56.3°$ points the right way, but clockwise. Add a full turn: $−56.3° + 360° = 303.7°$.',
    'Trap: adding $180°$ here gives $123.7°$, which points up and left. In quadrant IV you add $360°$, not $180°$.',
  ],
  scene: `function apath(C,r,a0,a1){let d="";for(let i=0;i<=30;i++){const t=(a0+(a1-a0)*i/30)*Math.PI/180;d+=(i===0?"M ":" L ")+(C.at(0)+r*Math.cos(t)).toFixed(1)+" "+(C.at(1)-r*Math.sin(t)).toFixed(1)}return d}function rayp(C,r,a){const t=a*Math.PI/180;return[C.at(0)+r*Math.cos(t),C.at(1)-r*Math.sin(t)]}
function scene(p){const O=g(0,0);const cs=p>4?2:p>2?1:0;
const V=cs===2?[4,-6]:cs===1?[-2,-4]:[-5,6];const calc=cs===2?-56.31:cs===1?63.43:-50.19;
const fin=cs===2?303.69:cs===1?243.43:129.81;const fin2=cs===2?-56.31:fin;
const fi=cs===2?fade(p,5):cs===1?fade(p,3):1;
const rot=cs===1?ease(p-3):cs===0?ease(p-1):0;const a=calc+180*rot;
const showRay=cs===0?p>0:true;const rf=cs===0?fade(p,1):fi;
const done=cs===0?p>1.98:cs===1?p>3.98:p>4.98;
const Q=cs===2?"IV":cs===1?"III":"II";
return(<g>
{grid()}
<g opacity={fi}>
{arr(O,g(V.at(0),V.at(1)),TX,4.5)}
{mt(g(V.at(0),V.at(1)).at(0)+(V.at(0)>0?12:-12),g(V.at(0),V.at(1)).at(1)+4,"("+String(V.at(0)).replace("-","−")+", "+String(V.at(1)).replace("-","−")+")",{size:15,bold:true,anchor:V.at(0)>0?"start":"end"})}
{showRay?<g opacity={rf}>{ln(O,rayp(O,128,a),ORANGE,3,1,"8 5")}<path d={apath(O,26,0,a)}fill="none"stroke={ORANGE}strokeWidth="2"/></g>:null}
{cs===2&&p>4.3?<g opacity={fade(p,5)}><path d={apath(O,40,0,303.69*ease((p-4.3)/0.7))}fill="none"stroke={TX}strokeWidth="2"/></g>:null}
{cs===2&&p>5?<g opacity={fade(p,6)}>{ln(O,rayp(O,128,123.69),GRAY,3,1,"4 4")}{mt(rayp(O,140,123.69).at(0),rayp(O,140,123.69).at(1)-4,"123.7° ✗",{size:15,bold:true,color:RED,anchor:"middle"})}</g>:null}
</g>
<g opacity={fi}>
{mt(380,Y0+36,"("+String(V.at(0)).replace("-","−")+", "+String(V.at(1)).replace("-","−")+"):  quadrant "+Q,{size:20,anchor:"start"})}
{mt(380,Y0+86,"calculator:  "+String(Math.round(calc*10)/10).replace("-","−")+"°",{size:19,color:ORANGE,anchor:"start"})}
{done?mt(380,Y0+136,cs===2?"+ 360°  gives  303.7°":"+ 180°  gives  "+Math.round(fin*10)/10+"°",{size:22,bold:true,anchor:"start"}):null}
{done?mt(380,Y0+166,"lands in quadrant "+Q+" ✓",{size:16,color:T2,anchor:"start"}):null}
{cs===2&&p>5?<g opacity={fade(p,6)}>{mt(380,Y0+214,"+ 180° gives 123.7°: quadrant II ✗",{size:17,bold:true,color:RED,anchor:"start"})}</g>:null}
</g>
{mt(380,Y0+266,"II, III: add 180°     IV: add 360°",{size:15,color:T2,anchor:"start"})}
</g>)}`,
};
