const XY=require('../xy.js');
module.exports = {
  id: 'u6l8_three', iv: true, body: 300,
  consts: XY(200,"Y0+130",26,-6,6,-4,4,{skipX:[-6,-5,-4,-3,-2,-1,1,2,3,4,5,6],skipY:[-4,-3,-2,-1,1,2,3,4]}),
  caps: [
    '$𝐚$: length $4$ at $170°$. $𝐛$: length $3$ at $240°$. Both drawn from the origin.',
    'Move 1, convert: $𝐚 ≈ (−3.94,~0.69)$ and $𝐛 ≈ (−1.50,~−2.60)$. Signs: quadrant II and quadrant III.',
    'Move 2, add: slide $𝐛$ to the tip of $𝐚$, then add matching parts: $(−3.94~+~(−1.50),~0.69~+~(−2.60))~≈~(−5.44,~−1.90)$.',
    'Move 3, length: $√((−5.44)² + (−1.90)²) ≈ 5.76$. The squares wipe out the minus signs.',
    'Direction: $tan⁻¹((−1.90)/(−5.44)) ≈ 19.29°$ points the opposite way (gray): two negatives make a positive.',
    'The sum is in quadrant III, so add $180°$: $θ ≈ 199.29°$. It sits between $170°$ and $240°$, nearer the longer $𝐚$.',
  ],
  scene: `function apath(C,r,a0,a1){let d="";for(let i=0;i<=30;i++){const t=(a0+(a1-a0)*i/30)*Math.PI/180;d+=(i===0?"M ":" L ")+(C.at(0)+r*Math.cos(t)).toFixed(1)+" "+(C.at(1)-r*Math.sin(t)).toFixed(1)}return d}function rayp(C,r,a){const t=a*Math.PI/180;return[C.at(0)+r*Math.cos(t),C.at(1)-r*Math.sin(t)]}
function scene(p){const O=g(0,0);const ax=-3.9392,ay=0.6946,bx=-1.5,by=-2.5981,sx=ax+bx,sy=ay+by;const e=ease(p-1);const P=g(ax*e,ay*e);const Bt=g(ax*e+bx,ay*e+by);const S2=g(sx,sy);const W=g(-sx,-sy);
return(<g>
{grid()}
{p>3?<g opacity={fade(p,4)}>{arr(O,W,GRAY,3.5,1,"7 5")}{mt(W.at(0),W.at(1)-14,"19.29° ✗",{size:15,bold:true,color:RED})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{ln(O,g(sx,0),BLUE,6)}{ln(g(sx,0),S2,RED,6)}</g>:null}
{p>1?<g opacity={fade(p,2)}>{arr(O,S2,TX,4.5)}{mt(S2.at(0)+4,S2.at(1)+24,"(−5.44, −1.90)",{size:15,bold:true})}</g>:null}
{arr(O,g(ax,ay),PURPLE,4.5)}{mt(g(ax*0.5,ay*0.5).at(0),g(ax*0.5,ay*0.5).at(1)-12,"𝐚",{size:19,bold:true,color:PURPLE})}
{arr(P,Bt,GREEN,4.5)}{mt((P.at(0)+Bt.at(0))/2+(e>0.5?14:-14),(P.at(1)+Bt.at(1))/2+2,"𝐛",{size:19,bold:true,color:GREEN,anchor:e>0.5?"start":"end"})}
{p>4?<g opacity={fade(p,5)}><path d={apath(O,22,0,199.29)}fill="none"stroke={ORANGE}strokeWidth="2.5"/>{mt(rayp(O,30,-40).at(0),rayp(O,30,-40).at(1)+8,"θ ≈ 199.29°",{size:15,bold:true,color:ORANGE,anchor:"start"})}</g>:null}
{p>0?<g opacity={fade(p,1)}>{mt(390,Y0+30,"𝐚 ≈ (−3.9392, 0.6946)",{size:18,color:PURPLE,anchor:"start"})}{mt(390,Y0+56,"𝐛 ≈ (−1.5000, −2.5981)",{size:18,color:GREEN,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(390,Y0+94,"𝐚 + 𝐛 ≈ (−5.4392, −1.9035)",{size:18,bold:true,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(390,Y0+134,"length ≈ 5.76   (not 4 + 3 = 7)",{size:18,anchor:"start"})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(390,Y0+174,"tan⁻¹(0.3500) ≈ 19.29°",{size:18,color:RED,anchor:"start"})}</g>:null}
{p>4?<g opacity={fade(p,5)}>{mt(390,Y0+214,"19.29° + 180° = 199.29°",{size:21,bold:true,color:ORANGE,anchor:"start"})}{mt(390,Y0+242,"keep 4 decimals until the end",{size:14,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
