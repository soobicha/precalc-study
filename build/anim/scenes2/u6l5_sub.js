const XY=require('../xy.js');
module.exports = {
  id: 'u6l5_sub', iv: true, body: 300,
  consts: XY(62,"Y0+150",28,-1,6,-5,4,{skipX:[-1,1,2,3,4,5,6],skipY:[-5,-4,-3,-2,-1,1,2,3,4]}),
  caps: [
    'Find $𝐚 − 𝐛$ for $𝐚 = (3,~−1)$ and $𝐛 = (2,~3)$. Subtracting $𝐛$ means adding its opposite, $−𝐛$.',
    'Turn $𝐛$ around: $−𝐛 = (−2,~−3)$. Same length, opposite direction, every sign switched.',
    'Slide $−𝐛$ so its tail sits on the head of $𝐚$.',
    'From the first tail to the last head: $𝐚 − 𝐛 = (3 − 2,~−1 − 3) = (1,~−4)$. Careful: $−1 − 3 = −4$, not $2$.',
    'Shortcut: with $𝐚$ and $𝐛$ both from the origin, $𝐚 − 𝐛$ runs from the head of $𝐛$ to the head of $𝐚$. Same arrow, $(1,~−4)$.',
  ],
  scene: `function scene(p){const f1=fade(p,1),f3=fade(p,3),f4=fade(p,4);const t0=Math.atan2(3,2);const th=t0-Math.PI*ease(p);const L=Math.hypot(2,3);
const bx=L*Math.cos(th),by=L*Math.sin(th);const sl=ease(p-1);const S0=[3*sl,-1*sl];const gr=ease(p-2);
const O=g(0,0),A=g(3,-1);const dim=p>3?Math.max(0.3,1-(p-3)*1.4):1;
return(<g>
{grid()}
{p>3?<g opacity={f4}>{arr(O,g(2,3),GREEN,3.5)}{mt(g(2,3).at(0)+8,g(2,3).at(1)+4,"𝐛 (2, 3)",{size:15,bold:true,color:GREEN,anchor:"start"})}{arr(g(2,3),A,PURPLE,4,1,"7 4")}{mt(g(2.5,1).at(0)+12,g(2.5,1).at(1),"𝐚 − 𝐛",{size:16,bold:true,color:PURPLE,anchor:"start"})}</g>:null}
<g opacity={dim}>
{arr(g(S0.at(0),S0.at(1)),g(S0.at(0)+bx,S0.at(1)+by),GREEN,4.5)}
{mt(g(S0.at(0)+bx/2,S0.at(1)+by/2).at(0)-12,g(S0.at(0)+bx/2,S0.at(1)+by/2).at(1)+4,p>0.5?"−𝐛":"𝐛",{size:17,bold:true,color:GREEN,anchor:"end"})}
{p>2?<g opacity={f3}>{arr(O,g(1*gr,-4*gr),TX,4.5)}</g>:null}
</g>
{arr(O,A,BLUE,4.5)}{mt(A.at(0)+8,A.at(1)+4,"𝐚",{size:17,bold:true,color:BLUE,anchor:"start"})}
{p>2.8?mt(g(1,-4).at(0)+10,g(1,-4).at(1)+18,"(1, −4)",{size:15,bold:true,anchor:"start"}):null}
{dot(O,TX,4)}
{mt(340,Y0+36,"𝐚 − 𝐛 = 𝐚 + (−𝐛)",{size:20,anchor:"start"})}
{p>0?<g opacity={f1}>{mt(340,Y0+80,"−𝐛 = (−2, −3)",{size:19,color:GREEN,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(340,Y0+124,"(3, −1) + (−2, −3)",{size:19,anchor:"start"})}{mt(340,Y0+154,"= (3 − 2, −1 − 3) = (1, −4)",{size:20,bold:true,anchor:"start"})}{mt(340,Y0+180,"−1 − 3 = −4: down 1, then down 3 more",{size:15,color:T2,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{mt(340,Y0+226,"shortcut: head of 𝐛 to head of 𝐚",{size:18,bold:true,color:PURPLE,anchor:"start"})}{mt(340,Y0+252,"(3, −1) − (2, 3) = (1, −4) again",{size:15,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
