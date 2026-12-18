const PL=require('../plane.js'),ARC=require('../arc.js');
module.exports = {
  id: 'u3l7_stages', body: 330,
  caps: [
    'Multiply *z*~$= 2 +$~*i* by $−3$*i*. Split the multiplier into three instructions: times $3$, times $−1$, times *i*.',
    'Times $3$: a stretch. $2 +$~*i* becomes $6 + 3$*i*: same direction, three times as far from $0$.',
    'Times $−1$: a half turn ($180°$). $6 + 3$*i* becomes $−6 − 3$*i*, on the opposite side of $0$.',
    'Times *i*: a quarter turn counterclockwise. *i*$(−6 − 3$*i*$) = −6$*i*~$− 3$*i*²~$= 3 − 6$*i*.',
    'Altogether: stretch by $3$ and turn $180° + 90° = 270°$. That is exactly the modulus ($3$) and the angle ($270°$) of $−3$*i* itself.',
  ],
  consts: PL(175,'Y0+160',20,-7,7,-7,7,{skipX:[-7,-5,-3,-2,-1,1,3,5,7],skipY:[-7,-5,-3,-2,-1,1,3,5,7]})+ARC,
  scene: `function scene(p){const X=380;const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3);const f4=fade(p,4);const A0=Math.atan2(1,2),r0=Math.sqrt(5);const r=r0*lerp(1,3,u1);const ang=A0+Math.PI*u2+Math.PI/2*u3;const P=pa(r,ang);return(<g>{grid()}
{dot(g(2,1),BLUE,6)}{mt(g(2,1).at(0)-6,g(2,1).at(1)-10,"*z*",{size:17,color:BLUE,anchor:"end"})}
{p>1?<g opacity={0.6}>{dot(g(6,3),T2,5)}{mt(g(6,3).at(0)-4,g(6,3).at(1)-10,"6 + 3*i*",{size:14,color:T2,anchor:"end"})}</g>:null}
{p>2?<g opacity={0.6}>{dot(g(-6,-3),T2,5)}{mt(g(-6,-3).at(0)+2,g(-6,-3).at(1)+20,"−6 − 3*i*",{size:14,color:T2})}</g>:null}
{p>1?arcL(1.1,A0,A0+Math.PI*u2,ORANGE,2.5):null}{p>2?arcL(2.2,A0+Math.PI,A0+Math.PI+Math.PI/2*u3,GREEN,2.5):null}
{ln(g(0,0),P,PURPLE,3)}{dot(P,PURPLE,7)}
{p>3?<g opacity={f4}>{mt(P.at(0)+10,P.at(1)+6,"3 − 6*i*",{size:17,bold:true,color:PURPLE,anchor:"start"})}</g>:null}
{p>0?mt(X,Y0+40,"× 3: stretch → 6 + 3*i*",{size:18,color:BLUE,anchor:"start",op:fade(p,1)}):null}
{p>1?mt(X,Y0+75,"× (−1): half turn → −6 − 3*i*",{size:18,color:ORANGE,anchor:"start",op:fade(p,2)}):null}
{p>2?mt(X,Y0+110,"× *i*: quarter turn → 3 − 6*i*",{size:18,color:GREEN,anchor:"start",op:fade(p,3)}):null}
{p>3?<g opacity={f4}>{mt(X,Y0+165,"total: stretch 3, turn 270°",{size:19,bold:true,color:PURPLE,anchor:"start"})}{mt(X,Y0+195,"−3*i*: modulus 3, angle 270°",{size:18,color:PURPLE,anchor:"start"})}</g>:null}</g>)}`,
};
