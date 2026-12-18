const XY=require('../xy.js');
module.exports = {
  id: 'u6l4_reach', iv: true, body: 300,
  consts: XY(135,"Y0+188",15,-7,4,-6,11,{skipX:[-7,-6,-5,-4,-3,-2,-1,1,2,3,4],skipY:[-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8,9,10,11]}),
  caps: [
    'Compute $−2(3,~−5)$. The $−2$ must reach *both* components.',
    'First component: $(−2) · 3 = −6$. Different signs give a negative.',
    'Trap: stopping here gives $(−6,~−5)$. That arrow is not on the same line as $(3,~−5)$, so it cannot be a multiple of it.',
    'Second component: $(−2) · (−5) = +10$. Same signs give a positive.',
    'So $−2(3,~−5) = (−6,~10)$: on the same line as $(3,~−5)$, turned around, twice as long.',
  ],
  scene: `function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const O=g(0,0),V=g(3,-5),W=g(-6,-5),R=g(-6,10);const gr=ease(p-3);
return(<g>
{grid()}
{ln(g(3.3,-5.5),g(-6.2,10.33),GRAY,1.2,1,"4 5")}
{arr(O,V,TX,4)}{mt(V.at(0)+10,V.at(1)+4,"(3, −5)",{size:15,bold:true,anchor:"start"})}
{p>1?<g opacity={f2*(p>2?Math.max(0.2,1-(p-2)*1.6):1)}>{arr(O,W,GRAY,3,1,"6 4")}{mt(W.at(0)+6,W.at(1)+20,"(−6, −5)?",{size:15,bold:true,color:T2,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{arr(O,g(-6*gr,10*gr),PURPLE,4.5)}{p>3.8?mt(R.at(0)+14,R.at(1)+6,"(−6, 10)",{size:15,bold:true,color:PURPLE,anchor:"start"}):null}</g>:null}
{mt(330,Y0+40,"−2 · (3, −5)",{size:22,anchor:"start"})}
{p>0?<g opacity={f1}>{mt(330,Y0+90,"first:  (−2) · 3 = −6",{size:20,bold:true,color:BLUE,anchor:"start"})}{mt(330,Y0+114,"different signs: negative",{size:15,color:T2,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}><rect x="322"y={Y0+130}width="410"height="34"rx="6"fill={RED}opacity="0.08"/>{mt(332,Y0+153,"stop here: (−6, −5)?  not on the line",{size:16,color:RED,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(330,Y0+200,"second:  (−2) · (−5) = +10",{size:20,bold:true,color:RED,anchor:"start"})}{mt(330,Y0+224,"same signs: positive",{size:15,color:T2,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{mt(330,Y0+270,"−2 · (3, −5) = (−6, 10)",{size:22,bold:true,color:PURPLE,anchor:"start"})}</g>:null}
</g>)}`,
};
