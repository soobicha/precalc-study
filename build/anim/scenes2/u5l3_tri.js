const XY=require('../xy.js');
module.exports = {
  id: 'u5l3_tri', iv: true, body: 282,
  consts: XY(230,"Y0+140",30,-6,6,-4,4,{step:2,skipX:[-4,-2,2,4],skipY:[2]}),
  caps: [
    'Where are the foci of $x²/25 + y²/9 = 1$? The major radius is $5$ (across) and the minor radius is $3$. Stand at the top, the co-vertex $(0,~3)$.',
    'The top is exactly halfway between the two foci, so its two distances to them are equal. They add to $10$, so each one is $5$, the major radius.',
    'That gives a right triangle: one leg is $f$, from the center to a focus; the other leg is $3$, up to the top; the hypotenuse is $5$.',
    'Pythagoras: $f ² + 3² = 5²$, so $f ² = 25 − 9 = 16$ and $f = 4$. The foci are $(−4,~0)$ and $(4,~0)$.',
    'Trap: $√25 − √9 = 5 − 3 = 2$ is wrong. A square root does not split across a minus. Subtract first, then take the root: $√16 = 4$.',
  ],
  scene: `function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const O=g(0,0),T=g(0,3),F1=g(-4,0),F2=g(4,0);
return(<g>
{grid()}
<ellipse cx={O.at(0)}cy={O.at(1)}rx={5*S}ry={3*S}fill="none"stroke={PURPLE}strokeWidth="3"/>
{p>1?<g opacity={f2}>{poly([O,F2,T],GREEN,0.12)}</g>:null}
{p>0?<g opacity={f1}>{ln(T,F1,RED,3,1,p>1?"7 5":"none")}{ln(T,F2,RED,3.5)}{mt(g(-2.3,1.8).at(0),g(-2.3,1.8).at(1),"5",{size:18,bold:true,color:RED,anchor:"end"})}{mt(g(2.3,1.8).at(0),g(2.3,1.8).at(1),"5",{size:18,bold:true,color:RED,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{ln(O,F2,BLUE,4.5)}{ln(O,T,GREEN,4.5)}{mt(g(2,0).at(0),g(2,0).at(1)+22,"*f*",{size:20,bold:true,color:BLUE})}{mt(g(-0.25,1.5).at(0),g(-0.25,1.5).at(1)+6,"3",{size:18,bold:true,color:GREEN,anchor:"end"})}</g>:null}
{p>2?<g opacity={f3}>{dot(F1,BLUE,6.5)}{dot(F2,BLUE,6.5)}</g>:<g>{dot(F1,GRAY,5)}{dot(F2,GRAY,5)}{mt(F1.at(0),F1.at(1)+22,"?",{size:16,color:T2})}{mt(F2.at(0)+12,F2.at(1)+22,"?",{size:16,color:T2})}</g>}
{dot(T,TX,6)}{mt(T.at(0)+10,T.at(1)-10,"(0, 3)",{size:15,anchor:"start"})}
{p>1?<g opacity={f2}>{mt(450,Y0+50,"*f* ² + 3² = 5²",{size:22,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(450,Y0+92,"*f* ² = 25 − 9 = 16",{size:22,anchor:"start"})}{mt(450,Y0+134,"*f* = √16 = 4",{size:22,bold:true,color:BLUE,anchor:"start"})}{mt(450,Y0+170,"foci (−4, 0) and (4, 0)",{size:18,color:BLUE,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}><rect x="440"y={Y0+194}width="300"height="66"rx="6"fill={RED}opacity="0.08"/>{mt(452,Y0+220,"not  √25 − √9 = 5 − 3 = 2",{size:18,bold:true,color:RED,anchor:"start"})}{mt(452,Y0+248,"subtract first, then take the root",{size:16,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
