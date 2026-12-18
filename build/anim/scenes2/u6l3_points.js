const XY=require('../xy.js');
module.exports = {
  id: 'u6l3_points', iv: true, body: 300,
  consts: XY(240,"Y0+150",18,-12,3,-3,5,{step:2,skipX:[2,-2,-12],skipY:[-2]}),
  caps: [
    'Find the magnitude of $𝐰$, from $(−7,~3)$ to $(2,~−1)$. First the components, end minus start.',
    'Across: $2 − (−7) = 2 + 7 = 9$. Subtracting a negative adds. Count it: $7$ steps to $0$, then $2$ more.',
    'Trap: $2 − 7 = −5$ would mean $5$ to the *left*. But $(2,~−1)$ is to the right of $(−7,~3)$, so that cannot be right.',
    'Down: $−1 − 3 = −4$, so $4$ down.',
    'Now square, add, root: $‖𝐰‖ = √(81 + 16) = √97 ≈ 9.85$, just under $√100~=~10$.',
    'Start minus end gives $(−9,~4)$, the arrow back the other way. Its squares are the same $81$ and $16$, so its length is the same $√97$.',
  ],
  scene: `function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4),f5=fade(p,5);const qx=ease(p),qy=ease(p-2);
const S0=g(-7,3),E0=g(2,-1);const nx=-4/Math.hypot(9,4)*13,ny=9/Math.hypot(9,4)*13;
return(<g>
{grid()}
{p>0?<g opacity={f1}>{ln(S0,g(-7+9*qx,3),BLUE,7)}{p>0.8?mt(g(-2.5,3).at(0),g(-2.5,3).at(1)-12,"9",{size:17,bold:true,color:BLUE}):null}</g>:null}
{p>1?<g opacity={f2*(p>2?Math.max(0.25,1-(p-2)*1.5):1)}>{arr(S0,g(-12,3),GRAY,3,1,"6 4")}{mt(g(-9.5,3).at(0),g(-9.5,3).at(1)+22,"−5?",{size:16,bold:true,color:T2})}</g>:null}
{p>2?<g opacity={f3}>{ln(g(2,3),g(2,3-4*qy),RED,7)}{p>2.8?mt(g(2,1).at(0)+10,g(2,1).at(1)+6,"4",{size:17,bold:true,color:RED,anchor:"start"}):null}</g>:null}
{p>3?<g opacity={f4}>{arr(S0,E0,TX,4)}</g>:null}
{p>4?<g opacity={f5}>{arr([E0.at(0)+nx,E0.at(1)+ny],[S0.at(0)+nx,S0.at(1)+ny],PURPLE,3,1,"5 4")}</g>:null}
{dot(S0,TX,6)}{dot(E0,TX,6)}
{mt(S0.at(0)-4,S0.at(1)-12,"start (−7, 3)",{size:15,bold:true})}{mt(E0.at(0)-2,E0.at(1)+28,"end (2, −1)",{size:15,bold:true,anchor:"start"})}
{mt(372,Y0+36,"from (−7, 3) to (2, −1)",{size:19,anchor:"start"})}
{p>0?<g opacity={f1}>{mt(372,Y0+76,"Δ*x* = 2 − (−7) = 2 + 7 = 9",{size:19,bold:true,color:BLUE,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{mt(372,Y0+104,"not 2 − 7 = −5: bracket the −7",{size:15,color:T2,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(372,Y0+142,"Δ*y* = −1 − 3 = −4",{size:19,bold:true,color:RED,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{mt(372,Y0+184,"‖𝐰‖ = √(9² + (−4)²) = √97",{size:20,bold:true,anchor:"start"})}{mt(372,Y0+208,"≈ 9.85, just under √100 = 10",{size:15,color:T2,anchor:"start"})}</g>:null}
{p>4?<g opacity={f5}>{mt(372,Y0+248,"backwards: (−9, 4)",{size:18,bold:true,color:PURPLE,anchor:"start"})}{mt(372,Y0+272,"(−9)² + 4² = 97: same length",{size:15,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
