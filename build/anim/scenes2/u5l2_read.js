const XY=require('../xy.js');
module.exports = {
  id: 'u5l2_read', iv: true, body: 286,
  consts: XY(644,"Y0+176",34,-6,2,-2,4,{skipX:[-5,-2,1],skipY:[3,-1,1]}),
  caps: [
    'Read $(y − 1)²/4 + (x + 2)²/9 = 1$. The *y* term comes first this time. That is fine: what matters is which number sits under which variable.',
    'Center: $x + 2 = 0$ at *x*~$= −2$, and $y − 1 = 0$ at *y*~$= 1$. The center is $(−2, 1)$.',
    'Under the *x*-bracket is $9$, so the horizontal radius is $√9 = 3$ (not $9$, and not half of $9$). Count $3$ left and right: $(1, 1)$ and $(−5, 1)$.',
    'Under the *y*-bracket is $4$, so the vertical radius is $√4 = 2$. Trap: the $4$ comes first but belongs to *y*. Count $2$ up and down: $(−2,~3)$ and $(−2,~−1)$.',
    'Draw a smooth oval through the four points. Since $3$ is bigger than $2$, the ellipse is wider than tall.',
  ],
  scene: `function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3);const C=g(-2,1);const q=ease(p-3);
return(<g>
{grid()}
{p>3?<ellipse cx={C.at(0)}cy={C.at(1)}rx={3*S}ry={2*S}fill={BLUE}fillOpacity={0.07*q}stroke={PURPLE}strokeWidth="3"pathLength="100"strokeDasharray={(q*100).toFixed(2)+" 100"}/>:null}
{p>1?<g opacity={f2}>{ln(C,g(1,1),BLUE,4)}{ln(C,g(-5,1),BLUE,4)}{dot(g(1,1),BLUE,6)}{dot(g(-5,1),BLUE,6)}{mt(g(1,1).at(0)+8,g(1,1).at(1)-10,"(1, 1)",{size:15,color:BLUE,anchor:"start"})}{mt(g(-5,1).at(0)-8,g(-5,1).at(1)-10,"(−5, 1)",{size:15,color:BLUE,anchor:"end"})}</g>:null}
{p>2?<g opacity={f3}>{ln(C,g(-2,3),RED,4)}{ln(C,g(-2,-1),RED,4)}{dot(g(-2,3),RED,6)}{dot(g(-2,-1),RED,6)}{mt(g(-2,3).at(0)+10,g(-2,3).at(1)-8,"(−2, 3)",{size:15,color:RED,anchor:"start"})}{mt(g(-2,-1).at(0)+10,g(-2,-1).at(1)+18,"(−2, −1)",{size:15,color:RED,anchor:"start"})}</g>:null}
{p>0?<g opacity={f1}>{dot(C,GREEN,6.5)}</g>:null}
{mt(30,Y0+40,"(*y* − 1)²/4 + (*x* + 2)²/9 = 1",{size:22,anchor:"start"})}
{p>0?<g opacity={f1}>{mt(30,Y0+92,"center  (−2, 1)",{size:19,bold:true,color:GREEN,anchor:"start"})}{mt(30,Y0+118,"*x* + 2 = 0 at *x* = −2,   *y* − 1 = 0 at *y* = 1",{size:16,color:T2,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{mt(30,Y0+166,"under *x*:  9,   √9 = 3  across",{size:19,bold:true,color:BLUE,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(30,Y0+210,"under *y*:  4,   √4 = 2  up and down",{size:19,bold:true,color:RED,anchor:"start"})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(30,Y0+258,"3 > 2:  wider than tall",{size:19,bold:true,color:PURPLE,anchor:"start"})}</g>:null}
</g>)}`,
};
