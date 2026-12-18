const XY=require('../xy.js');
module.exports = {
  id: 'u1l4_swap', body: 300,
  caps: [
    'The dashed line $y~=~x$ holds every point whose two coordinates are equal. Watch what swapping coordinates does to a point.',
    '$(1,~4)$ swaps to $(4,~1)$. The dotted path crosses $y~=~x$ at a right angle and is cut exactly in half: a mirror image.',
    'The same for $(−4,~2)$, which becomes $(2,~−4)$, and $(3,~−2)$, which becomes $(−2,~3)$. Each minus sign travels with its number.',
    'Trap: $(3,~−2)$ does not become $(3,~2)$. That flips a sign, which is a reflection across the $x$-axis. Swapping changes the order, never the signs.',
  ],
  consts: XY(160,"Y0+150",26,-5,5,-5,5,{step:5})+`
const PT=[[1,4],[-4,2],[3,-2]];
function sw(a,b,u){return [lerp(a,b,u),lerp(b,a,u)]}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2);const X=350;return(<g>{grid()}
{ln(g(-5.3,-5.3),g(5.3,5.3),PURPLE,2,1,"7 5")}{mt(g(5.4,5.4).at(0),g(5.4,5.4).at(1)-4,"*y* = *x*",{size:14,color:PURPLE,anchor:"start"})}
{[0,1,2].map(i=>{const P=PT.at(i);const u=i===0?u1:u2;const show=i===0?p>0:p>1;return <g key={"pt"+i}opacity={i===0&&p>2?0.25:1}>{dot(g(P.at(0),P.at(1)),BLUE,6)}
{show?<g>{ln(g(P.at(0),P.at(1)),g(sw(P.at(0),P.at(1),u).at(0),sw(P.at(0),P.at(1),u).at(1)),GRAY,1.6,1,"3 3")}<circle cx={g(sw(P.at(0),P.at(1),u).at(0),0).at(0)}cy={g(0,sw(P.at(0),P.at(1),u).at(1)).at(1)}r="6"fill="var(--cds-background, white)"stroke={RED}strokeWidth="2.5"/></g>:null}</g>})}
{p>0?<g opacity={fade(p,1)}>{mt(X,Y0+40,"(1, 4)  becomes  (4, 1)",{size:18,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(X,Y0+80,"(−4, 2)  becomes  (2, −4)",{size:18,anchor:"start"})}{mt(X,Y0+120,"(3, −2)  becomes  (−2, 3)",{size:18,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{ln(g(3,-1.75),g(3,1.75),ORANGE,2,1,"4 3")}{dot(g(3,2),ORANGE,6,0.9)}{ln([g(3,2).at(0)-9,g(3,2).at(1)-9],[g(3,2).at(0)+9,g(3,2).at(1)+9],ORANGE,2.5)}{ln([g(3,2).at(0)-9,g(3,2).at(1)+9],[g(3,2).at(0)+9,g(3,2).at(1)-9],ORANGE,2.5)}
{mt(X,Y0+180,"not  (3, 2):  that flips a sign",{size:18,anchor:"start",color:ORANGE,bold:true})}{mt(X,Y0+212,"swap the order, keep the signs",{size:17,anchor:"start",color:GREEN,bold:true})}</g>:null}
</g>)}`,
};
