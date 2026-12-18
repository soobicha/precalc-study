module.exports = {
  id: 'u2l3_neg', body: 360, circle: true,
  caps: [
    'Find arcsin$(−√3/2)$. Rewrite it: sine of what angle is $−√3/2$? Sine is the height, so look for height $−√3/2~≈~−0.87$.',
    'Draw that height: a flat line below the center. Only the right half of the circle counts (arcsine’s half).',
    'The line meets the right half once, in quadrant IV. Drop the triangle: the red side is $√3/2$ long and the slanted side is $1$.',
    'A $30$-$60$-$90$ triangle. The long leg $√3/2$ sits across from the $60°$ angle, so the angle at the center is $60°$.',
    'You turned clockwise, below the *x*-axis, so the angle is negative: $−60°~=~−π/3$. Not $5π/3$: same spot, but outside the range.',
  ],
  consts: `const CX=230,CY=Y0+176,R=140,T=-Math.PI/3;`,
  scene: `function scene(p){const h=py(T);const g=seg(p,1);const X=450;const mid=(CY+h)/2;return(<g>{on(p,1)?wedge(R,-Math.PI/2,Math.PI/2,GREEN,0.12*fade(p,1)):null}{axes(R*1.2)}{quads()}
{on(p,1)?ln([CX-R*1.2,h],[CX-R*1.2+2.4*R*g,h],RED,2,1,"7 5"):null}
{on(p,2)?poly([[CX,CY],[px(T),CY],P(T)],GRAY,0.15*fade(p,2)):null}
{on(p,2)?ln([CX,CY],[px(T),CY],BLUE,4,fade(p,2)):null}
{on(p,2)?ln([px(T),CY],P(T),RED,7,fade(p,2)):null}
{on(p,2)?ray(T,TX,3,fade(p,2),R):null}
{on(p,2)?mt(CX+Math.sqrt(R*R-(mid-CY)*(mid-CY))+8,mid+6,"√3/2",{size:17,color:RED,anchor:"start",op:fade(p,2)}):null}
{on(p,2)?mt(px(T,R/2)-14,py(T,R/2)+14,"1",{size:18,op:fade(p,2)}):null}
{on(p,3)?wedge(40,T,0,GRAY,0.35*fade(p,3)):null}
{on(p,3)?mt(px(T/2,64),py(T/2,64)+6,"60°",{size:16,op:fade(p,3)}):null}
{on(p,4)?turn(46,0,T*seg(p,4),ORANGE):null}
{mt(X,Y0+40,"height = −√3/2",{anchor:"start",color:RED,op:fade(p,1)})}
{mt(X,Y0+72,"right half only",{anchor:"start",color:GREEN,op:fade(p,1)})}
{mt(X,Y0+120,"long leg √3/2, angle 60°",{anchor:"start",op:fade(p,3)})}
{mt(X,Y0+160,"clockwise: −60° = −*π*/3",{anchor:"start",color:ORANGE,op:fade(p,4)})}
{mt(X,Y0+215,"arcsin(−√3/2) = −*π*/3",{anchor:"start",size:22,bold:true,op:fade(p,4)})}</g>)}`,
};
