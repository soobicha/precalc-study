const XY=require('../xy.js');
module.exports = {
  id: 'u6l5_htt', iv: true, body: 300,
  consts: XY(60,"Y0+190",36,-1,6,-2,4,{skipX:[-1,1,2,3,4,5,6],skipY:[-2,-1,1,2,3,4]}),
  caps: [
    'Add $𝐚 = (3,~−1)$ and $𝐛 = (2,~3)$. Start with both drawn from the origin.',
    'Slide $𝐛$, without turning it, so its tail sits on the head of $𝐚$.',
    'The sum goes from the first tail to the last head: $𝐚 + 𝐛 = (5,~2)$.',
    'Count the trip: across $3 + 2 = 5$, up $−1 + 3 = 2$. That is just adding matching components.',
    'Other order: $𝐛$ first, then $𝐚$ (dashed). Same end point, so $𝐚~+~𝐛~=~𝐛~+~𝐚$, and the two routes outline a parallelogram.',
  ],
  scene: `function scene(p){const f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const sl=ease(p),gr=ease(p-1);
const O=g(0,0),A=g(3,-1);const bs=[3*sl,-1*sl];const B0=g(bs.at(0),bs.at(1)),B1=g(bs.at(0)+2,bs.at(1)+3);const E=g(5*gr+0*(1-gr),2*gr);
return(<g>
{grid()}
{p>3?<g opacity={f4}>{arr(O,g(2,3),GREEN,3,0.8,"6 4")}{arr(g(2,3),g(5,2),BLUE,3,0.8,"6 4")}{poly([g(0,0),g(3,-1),g(5,2),g(2,3)],GRAY,0.08)}</g>:null}
{arr(O,A,BLUE,4.5)}{mt(g(1.3,-1).at(0),g(1.3,-1).at(1)+22,"𝐚 = (3, −1)",{size:15,bold:true,color:BLUE})}
{arr(B0,B1,GREEN,4.5)}{mt(g(bs.at(0)+1,bs.at(1)+1.5).at(0)+12,g(bs.at(0)+1,bs.at(1)+1.5).at(1)+4,"𝐛",{size:17,bold:true,color:GREEN,anchor:"start"})}
{p>1?<g opacity={f2}>{arr(O,E,TX,4.5)}{p>1.8?mt(g(2.5,1).at(0)-12,g(2.5,1).at(1)-8,"𝐚 + 𝐛",{size:17,bold:true,anchor:"end"}):null}</g>:null}
{dot(O,TX,4)}
{mt(370,Y0+40,"𝐚 = (3, −1),   𝐛 = (2, 3)",{size:19,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{mt(370,Y0+80,"tail of 𝐛 on head of 𝐚",{size:16,color:T2,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{mt(370,Y0+124,"𝐚 + 𝐛 = (5, 2)",{size:22,bold:true,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(370,Y0+168,"across:  3 + 2 = 5",{size:18,anchor:"start"})}{mt(370,Y0+196,"up:  −1 + 3 = 2",{size:18,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{mt(370,Y0+244,"𝐛 + 𝐚 = (2 + 3, 3 + (−1)) = (5, 2)",{size:18,bold:true,anchor:"start"})}{mt(370,Y0+270,"same corner: order does not matter",{size:15,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
