const XY=require('../xy.js');
module.exports = {
  id: 'u6l7_below', iv: true, body: 300,
  consts: XY(200,"Y0+150",16,-9,9,-9,9,{skipX:[-9,-8,-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8,9],skipY:[-9,-8,-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8,9]}),
  caps: [
    'Magnitude $8$, pointing $25°$ below the negative *x*-axis. That $25°$ is not a direction angle.',
    'Measure from the positive *x*-axis, counterclockwise: $180°$ gets you to the negative *x*-axis.',
    'Then $25°$ more, down to the arrow: $θ = 180° + 25° = 205°$.',
    '$(8~cos 205°,~8~sin 205°) ≈ (−7.25,~−3.38)$. Left and down, quadrant III: both signs come out on their own.',
    'Trap: $(8~cos 25°,~8~sin 25°) ≈ (7.25,~3.38)$ points up and right, the exact opposite way.',
  ],
  scene: `function apath(C,r,a0,a1){let d="";for(let i=0;i<=30;i++){const t=(a0+(a1-a0)*i/30)*Math.PI/180;d+=(i===0?"M ":" L ")+(C.at(0)+r*Math.cos(t)).toFixed(1)+" "+(C.at(1)-r*Math.sin(t)).toFixed(1)}return d}function rayp(C,r,a){const t=a*Math.PI/180;return[C.at(0)+r*Math.cos(t),C.at(1)-r*Math.sin(t)]}
function scene(p){const O=g(0,0);const a=180*ease(p)+25*ease(p-1);const t=205*Math.PI/180;const vx=8*Math.cos(t),vy=8*Math.sin(t);const T=g(vx,vy),F=g(vx,0);const W=g(-vx,-vy);
return(<g>
{grid()}
{p>2?<g opacity={fade(p,3)}>{ln(O,F,BLUE,7)}{ln(F,T,RED,7)}{mt((O.at(0)+F.at(0))/2,O.at(1)-12,"−7.25",{size:15,bold:true,color:BLUE})}{mt(F.at(0)-8,g(0,vy/2).at(1)+5,"−3.38",{size:15,bold:true,color:RED,anchor:"end"})}</g>:null}
{arr(O,T,TX,4.5)}{mt(T.at(0),T.at(1)+24,p>2.5?"(−7.25, −3.38)":"length 8",{size:15,bold:true})}
<path d={apath(O,54,180,205)}fill="none"stroke={TX}strokeWidth="1.5"/>{mt(rayp(O,70,192).at(0),rayp(O,70,192).at(1)+5,"25°",{size:14,anchor:"middle"})}
{p>0&&4>p?<g opacity={fade(p,1)}>{ln(O,rayp(O,150,a),ORANGE,3,1,"8 5")}<path d={apath(O,30,0,a)}fill="none"stroke={ORANGE}strokeWidth="2"/></g>:null}
{p>3?<g opacity={fade(p,4)}>{arr(O,W,GRAY,3.5,1,"7 5")}{mt(W.at(0),W.at(1)-14,"(7.25, 3.38) ✗",{size:15,bold:true,color:RED})}</g>:null}
{mt(390,Y0+36,"below the negative *x*-axis by 25°",{size:18,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{mt(390,Y0+74,"turn 180°",{size:19,color:ORANGE,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(390,Y0+104,"then 25° more:  θ = 205°",{size:19,bold:true,color:ORANGE,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(390,Y0+148,"8 cos 205° ≈ −7.25",{size:19,color:BLUE,anchor:"start"})}{mt(390,Y0+176,"8 sin 205° ≈ −3.38",{size:19,color:RED,anchor:"start"})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(390,Y0+222,"8 cos 25°, 8 sin 25°: wrong way",{size:17,bold:true,color:RED,anchor:"start"})}{mt(390,Y0+248,"25° is the reference angle, not θ",{size:14,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
