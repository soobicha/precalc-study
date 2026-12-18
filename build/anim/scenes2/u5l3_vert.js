const XY=require('../xy.js');
module.exports = {
  id: 'u5l3_vert', iv: true, body: 312,
  consts: XY(662,"Y0+208",24,-8,2,-4,8,{step:2,skipX:[-6,-4,-2],skipY:[2,6,4,-2]}),
  caps: [
    'Find the foci of $(x~+~3)²/16 + (y~−~2)²/25 = 1$. Center first: the brackets are zero at *x*~$= −3$ and *y*~$= 2$, so the center is $(−3,~2)$.',
    'The bigger number, $25$, is under *y*, so the ellipse is long up and down: major radius $√25 = 5$ (vertical), minor radius $√16 = 4$.',
    'Focal length: $f ² = 25 − 16 = 9$, so $f = 3$. Bigger number minus smaller number, then the square root.',
    'The foci sit on the major axis, so move $3$ up and $3$ down, changing only *y*: $(−3,~5)$ and $(−3,~−1)$.',
    'The common slip is moving sideways, to $(0,~2)$ and $(−6,~2)$. Those points are on the short axis. Decide first which way the ellipse is long.',
  ],
  scene: `function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const C=g(-3,2);const q=ease(p-2);
return(<g>
{grid()}
<ellipse cx={C.at(0)}cy={C.at(1)}rx={4*S}ry={5*S}fill={BLUE}fillOpacity="0.05"stroke={PURPLE}strokeWidth="3"/>
{dot(C,GREEN,6)}
{p>0?<g opacity={f1}>{ln(C,g(-3,7),RED,4)}{ln(C,g(1,2),BLUE,4)}{mt(g(-3,4.5).at(0)-8,g(-3,4.5).at(1),"5",{size:17,bold:true,color:RED,anchor:"end"})}{mt(g(-1,2).at(0),g(-1,2).at(1)-8,"4",{size:17,bold:true,color:BLUE})}</g>:null}
{p>2?<g opacity={f3}>{dot(g(-3,2+3*q),ORANGE,7)}{dot(g(-3,2-3*q),ORANGE,7)}{mt(g(-3,5).at(0)+12,g(-3,5).at(1)+5,"(−3, 5)",{size:15,bold:true,color:ORANGE,anchor:"start"})}{mt(g(-3,-1).at(0)-12,g(-3,-1).at(1)+5,"(−3, −1)",{size:15,bold:true,color:ORANGE,anchor:"end"})}</g>:null}
{p>3?<g opacity={f4}>{[g(0,2),g(-6,2)].map((A,i)=><g key={i}>{ln([A.at(0)-7,A.at(1)-7],[A.at(0)+7,A.at(1)+7],RED,3)}{ln([A.at(0)-7,A.at(1)+7],[A.at(0)+7,A.at(1)-7],RED,3)}</g>)}</g>:null}
{mt(30,Y0+40,"(*x* + 3)²/16 + (*y* − 2)²/25 = 1",{size:21,anchor:"start"})}
{mt(30,Y0+86,"center (−3, 2)",{size:19,bold:true,color:GREEN,anchor:"start"})}
{p>0?<g opacity={f1}>{mt(30,Y0+126,"25 under *y*: long up and down",{size:18,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{mt(30,Y0+170,"*f* ² = 25 − 16 = 9,   *f* = 3",{size:20,bold:true,color:ORANGE,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(30,Y0+212,"foci: change *y* only",{size:18,color:ORANGE,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{mt(30,Y0+256,"not sideways: (0, 2) and (−6, 2)",{size:18,bold:true,color:RED,anchor:"start"})}</g>:null}
</g>)}`,
};
