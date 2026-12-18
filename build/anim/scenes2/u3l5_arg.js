const PL=require('../plane.js'),ARC=require('../arc.js');
module.exports = {
  id: 'u3l5_arg', body: 340,
  caps: [
    'Find the argument of $−3 + 4$*i*: the angle from the positive real axis to its arrow, turning counterclockwise. The point is up and to the left.',
    'A calculator gives $tan⁻¹(4/(−3)) ≈ −53.1°$. A minus angle turns clockwise, so this arrow (orange) points down and to the right: the wrong quadrant.',
    'Why? The ratio can’t tell $4/(−3)$ from $(−4)/3$: both are $−4/3$. So it picks $3~−~4$*i*, on the right half. tan⁻¹ only answers on the right half of the plane.',
    'The fix: add $180°$. Half a turn more (green) flips the arrow to the opposite direction, right onto $−3 + 4$*i*.',
    'So the argument is $−53.1° + 180° = 126.9°$, counterclockwise from the positive real axis.',
  ],
  consts: PL(195,'Y0+165',30,-5,5,-5,5,{skipX:[-3,3],skipY:[4,-4]})+ARC,
  scene: `function scene(p){const X=400;const u1=seg(p,1),u3=seg(p,3);const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const W=-53.13*DG,T=126.87*DG;const cur=p>2?W+Math.PI*u3:W*u1;return(<g>{grid()}
{p>3?wd(1.4,0,T,PURPLE,0.22*f4):null}
{p>0&&p<=3.001?<g>{wd(1.1,0,W*u1,ORANGE,0.2)}</g>:null}
{p>2?<g opacity={1-0.6*f4}>{arcL(1.9,W,cur,GREEN,3)}</g>:null}
{arr(g(0,0),g(-3,4),PURPLE,4)}{dot(g(-3,4),PURPLE,7)}{mt(g(-3,4).at(0)-10,g(-3,4).at(1)-8,"−3 + 4*i*",{size:17,color:PURPLE,anchor:"end"})}
{p>0?arr(g(0,0),pa(5,cur),p>2&&u3>0.98?PURPLE:ORANGE,3.5,p>3?0:1):null}
{p>0&&p<=3.001?mt(pa(2.8,W/2).at(0),pa(2.8,W/2).at(1)+6,"−53.1°",{size:15,color:ORANGE,anchor:"start",op:f1*(1-f4)}):null}
{p>1?<g opacity={f2*(1-0.6*f3)}>{dot(g(3,-4),T2,6)}{mt(g(3,-4).at(0)+10,g(3,-4).at(1)+18,"3 − 4*i*",{size:16,color:T2,anchor:"start"})}</g>:null}
{p>2?mt(pa(2.3,1.2).at(0)+8,pa(2.3,1.2).at(1)-4,"+180°",{size:16,bold:true,color:GREEN,anchor:"start",op:f3*(1-f4)}):null}
{p>3?mt(pa(2.4,T/2).at(0)+4,pa(2.4,T/2).at(1)-4,"126.9°",{size:16,bold:true,color:PURPLE,anchor:"start",op:f4}):null}
{p>0?mt(X,Y0+40,"tan⁻¹(4/(−3)) ≈ −53.1°",{size:19,color:ORANGE,anchor:"start",op:f1}):null}
{p>1?<g opacity={f2}>{mt(X,Y0+85,"4/(−3) = (−4)/3 = −4/3",{size:18,anchor:"start"})}{mt(X,Y0+111,"tan⁻¹ answers on the right half",{size:17,color:T2,anchor:"start"})}</g>:null}
{p>2?mt(X,Y0+160,"real part < 0: add 180°",{size:19,color:GREEN,anchor:"start",op:f3}):null}
{p>3?mt(X,Y0+205,"−53.1° + 180° = 126.9°",{size:21,bold:true,color:PURPLE,anchor:"start",op:f4}):null}</g>)}`,
};
