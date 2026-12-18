const XY=require('../xy.js');
module.exports = {
  id: 'u6l8_equal', iv: true, body: 300,
  consts: XY(200,"Y0+266",36,-4,4,0,6,{skipX:[-4,-3,-2,-1,1,2,3,4],skipY:[1,2,3,4,5,6]}),
  caps: [
    '$𝐚$: length $4$ at $45°$. $𝐛$: length $4$ at $135°$. Same length, $90°$ apart.',
    'Slide $𝐛$ to the tip of $𝐚$. The sum points straight up, exactly halfway between $45°$ and $135°$.',
    'The across parts cancel: $2√2 + (−2√2) = 0$. The up parts add: $2√2~+~2√2~=~4√2~≈~5.66$.',
    'Here $x = 0$, so $y/x$ is undefined and $tan⁻¹$ can’t help. Read it from the sketch: straight up, $θ = 90°$.',
  ],
  scene: `function apath(C,r,a0,a1){let d="";for(let i=0;i<=30;i++){const t=(a0+(a1-a0)*i/30)*Math.PI/180;d+=(i===0?"M ":" L ")+(C.at(0)+r*Math.cos(t)).toFixed(1)+" "+(C.at(1)-r*Math.sin(t)).toFixed(1)}return d}function rayp(C,r,a){const t=a*Math.PI/180;return[C.at(0)+r*Math.cos(t),C.at(1)-r*Math.sin(t)]}
function scene(p){const O=g(0,0);const r=2*Math.SQRT2;const e=ease(p);const P=g(r*e,r*e);const Bt=g(r*e-r,r*e+r);const S2=g(0,2*r);
return(<g>
{grid()}
{p>0?<g opacity={fade(p,1)}>{arr(O,S2,TX,4.5)}{mt(S2.at(0)+8,S2.at(1)+2,"(0, 4√2)",{size:15,bold:true,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{ln(g(0,0.25),g(r,0.25),BLUE,5)}{ln(g(r,r-0.25),g(0,r-0.25),BLUE,5,0.55)}{mt(g(r/2,0).at(0),g(r/2,0).at(1)+18,"+2√2",{size:14,bold:true,color:BLUE})}{mt(g(r/2,r-0.25).at(0),g(r/2,r-0.25).at(1)-8,"−2√2",{size:14,bold:true,color:BLUE})}</g>:null}
{arr(O,g(r,r),PURPLE,4.5)}{mt(g(r*0.5,r*0.5).at(0)+10,g(r*0.5,r*0.5).at(1)+8,"𝐚",{size:19,bold:true,color:PURPLE,anchor:"start"})}
{arr(P,Bt,GREEN,4.5)}{mt((P.at(0)+Bt.at(0))/2+(e>0.5?14:-10),(P.at(1)+Bt.at(1))/2+(e>0.5?-6:16),"𝐛",{size:19,bold:true,color:GREEN,anchor:e>0.5?"start":"end"})}
{p>2?<g opacity={fade(p,3)}><path d={apath(O,30,0,90)}fill="none"stroke={ORANGE}strokeWidth="2.5"/>{mt(rayp(O,40,125).at(0),rayp(O,40,125).at(1)+4,"90°",{size:15,bold:true,color:ORANGE,anchor:"end"})}</g>:null}
{mt(390,Y0+36,"𝐚 = (2√2, 2√2)",{size:19,color:PURPLE,anchor:"start"})}{mt(390,Y0+64,"𝐛 = (−2√2, 2√2)",{size:19,color:GREEN,anchor:"start"})}
{p>1?<g opacity={fade(p,2)}>{mt(390,Y0+108,"𝐚 + 𝐛 = (0, 4√2)",{size:20,bold:true,anchor:"start"})}{mt(390,Y0+136,"length √((4√2)²) = √(16 · 2) = 4√2",{size:16,anchor:"start"})}{mt(390,Y0+160,"square both factors: 4² · (√2)² = 32",{size:14,color:T2,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(390,Y0+204,"tan⁻¹(4√2 / 0): undefined",{size:18,color:RED,anchor:"start"})}{mt(390,Y0+232,"sketch: straight up, θ = 90°",{size:19,bold:true,color:ORANGE,anchor:"start"})}</g>:null}
</g>)}`,
};
