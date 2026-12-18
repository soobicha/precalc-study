const XY=require('../xy.js');
module.exports = {
  id: 'u6l9_hike', iv: true, body: 300,
  consts: XY(70,"Y0+282",13,0,16,0,20,{step:5}),
  caps: [
    'Day 1: $(7,~8)$, in km east and north. A displacement is an arrow from where the day started to where it ended.',
    'Day 2: $(6,~2)$, drawn from the tip of day 1, because day 2 starts where day 1 stopped.',
    'Day 3: $(2,~9)$. Add the parts: $(7 + 6 + 2,~8 + 2 + 9) = (15,~19)$.',
    'From camp: one straight arrow to $(15,~19)$. Length $√586 ≈ 24.2$ km, at~$tan⁻¹(19/15)~≈~52°$.',
    'Walked: $√113 + √40 + √85 ≈ 26.2$ km, more than $24.2$. “How far from camp” asks for the straight arrow.',
  ],
  scene: `function scene(p){const O=g(0,0);const A=g(7,8),B=g(13,10),C=g(15,19);const e1=ease(p),e2=ease(p-1);
return(<g>
{grid()}
{arr(O,A,PURPLE,4.5)}{mt(g(4.6,3).at(0),g(4.6,3).at(1)+4,"day 1",{size:14,bold:true,color:PURPLE,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{arr(A,[lerp(A.at(0),B.at(0),e1),lerp(A.at(1),B.at(1),e1)],GREEN,4.5)}{e1>0.9?mt(g(10,9).at(0)+4,g(10,9).at(1)+22,"day 2",{size:14,bold:true,color:GREEN}):null}</g>:null}
{p>1?<g opacity={fade(p,2)}>{arr(B,[lerp(B.at(0),C.at(0),e2),lerp(B.at(1),C.at(1),e2)],ORANGE,4.5)}{e2>0.9?mt(g(14,14.5).at(0)+10,g(14,14.5).at(1)+4,"day 3",{size:14,bold:true,color:ORANGE,anchor:"start"}):null}</g>:null}
{p>2?<g opacity={fade(p,3)}>{arr(O,C,TX,4.5)}{mt(g(6,10).at(0)-14,g(6,10).at(1),"24.2 km",{size:15,bold:true,anchor:"end"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(C.at(0),C.at(1)-10,"(15, 19)",{size:15,bold:true})}</g>:null}
{mt(350,Y0+36,"day 1:  (7, 8)",{size:19,color:PURPLE,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{mt(350,Y0+64,"day 2:  (6, 2)",{size:19,color:GREEN,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(350,Y0+92,"day 3:  (2, 9)",{size:19,color:ORANGE,anchor:"start"})}{mt(350,Y0+126,"total:  (15, 19)",{size:20,bold:true,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(350,Y0+166,"from camp: √(225 + 361) ≈ 24.2 km",{size:17,anchor:"start"})}{mt(350,Y0+192,"direction ≈ 52° (north of east)",{size:17,anchor:"start"})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(350,Y0+234,"walked: 10.63 + 6.32 + 9.22 ≈ 26.2 km",{size:17,color:RED,anchor:"start"})}{mt(350,Y0+260,"the sum is never longer than the legs",{size:14,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
