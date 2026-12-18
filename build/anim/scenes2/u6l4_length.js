const XY=require('../xy.js');
module.exports = {
  id: 'u6l4_length', iv: true, body: 300,
  consts: XY(118,"Y0+124",26,-3,2,-5,3,{skipX:[-3,-2,-1,1,2],skipY:[-5,-4,-3,-2,-1,1,2,3]}),
  caps: [
    '$𝐰 = (1,~2)$ has length $√(1 + 4) = √5$.',
    '$−2𝐰 = (−2,~−4)$. Square and add: $(−2)² + (−4)² = 4 + 16 = 20$.',
    'Pull out the square of the scalar: $20 = 4 · 5$, so $√20 = √4 · √5 = 2√5$.',
    'So $−2𝐰$ is exactly $2$ copies of $√5$ long. The size of the scalar, $|−2| = 2$, stretched it; the sign turned it.',
    'Trap: $‖−2𝐰‖ = −2√5$ is impossible. A length is never negative: $‖k𝐰‖~=~|k|~·~‖𝐰‖$.',
  ],
  scene: `function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const O=g(0,0);const gr=ease(p);const U=52*Math.sqrt(5);const bx=300,by=Y0+214;const sl=ease(p-2);
return(<g>
{grid()}
{p>0?<g opacity={f1}>{arr(O,g(-2*gr,-4*gr),RED,5)}{p>0.8?mt(g(-2,-4).at(0)-8,g(-2,-4).at(1)+4,"−2𝐰",{size:17,bold:true,color:RED,anchor:"end"}):null}</g>:null}
{arr(O,g(1,2),BLUE,5)}{mt(g(1,2).at(0)+8,g(1,2).at(1)+4,"𝐰",{size:17,bold:true,color:BLUE,anchor:"start"})}
{mt(300,Y0+34,"‖𝐰‖ = √(1² + 2²) = √5",{size:19,color:BLUE,anchor:"start"})}
{p>0?<g opacity={f1}>{mt(300,Y0+72,"‖−2𝐰‖ = √((−2)² + (−4)²) = √20",{size:19,color:RED,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{mt(300,Y0+110,"√20 = √(4 · 5) = √4 · √5 = 2√5",{size:19,bold:true,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{ln([bx,by-30],[bx+2*U,by-30],RED,8)}{mt(bx+2*U+10,by-25,"2√5",{size:16,bold:true,color:RED,anchor:"start"})}
{ln([bx,by+4],[bx+U-3,by+4],BLUE,8)}{ln([bx+U+3,by+4],[bx+2*U,by+4],BLUE,8,sl)}
{mt(bx+U/2,by+28,"√5",{size:15,color:BLUE})}{p>2.6?mt(bx+1.5*U,by+28,"√5",{size:15,color:BLUE}):null}</g>:null}
{p>3?<g opacity={f4}><rect x="292"y={Y0+254}width="440"height="40"rx="6"fill={RED}opacity="0.08"/>{mt(302,Y0+280,"−2√5?  no: ‖*k*𝐰‖ = |*k*| · ‖𝐰‖ = 2√5",{size:17,bold:true,color:RED,anchor:"start"})}</g>:null}
</g>)}`,
};
