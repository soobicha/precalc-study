const XY=require('../xy.js');
module.exports = {
  id: 'u7l7_grid', iv: true, body: 300,
  consts: XY(210,"Y0+210",34,-5,6,-2,5,{})+`
function T(t,x,y){return [(1+t)*x-t*y, t*x+y]}
function G(t,x,y){const q=T(t,x,y);return g(q.at(0),q.at(1))}
const XS=[-1,0,1,2,3],YS=[-1,0,1];`,
  caps: [
    'Before: blue arrow $(1,~0)$, red arrow $(0,~1)$. $P = (3,~1)$ is 3 blue steps, then 1 red step.',
    'Apply $A$. Blue lands on column~1, $(2,~1)$. Red lands on column~2, $(−1,~1)$. The grid moves with them.',
    'Same recipe, now along the new arrows: 3 blue steps and 1 red step give $3(2,~1) + 1(−1,~1) = (5,~4)$.',
    'A negative coordinate: $(−1,~2)$ lands on $−1(2,~1) + 2(−1,~1) = (−2 − 2,~−1 + 2) = (−4,~1)$.',
  ],
  scene: `function scene(p){const t=ease(p);const O=g(0,0);return(<g>
{ln(g(-5.4,0),g(6.4,0),AX,1.2)}{ln(g(0,-2.4),g(0,5.4),AX,1.2)}
{XS.map(i=><g key={"v"+i}>{ln(G(t,i,-1),G(t,i,1),"var(--cds-chart-grid)",1.6)}</g>)}
{YS.map(j=><g key={"h"+j}>{ln(G(t,-1,j),G(t,3,j),"var(--cds-chart-grid)",1.6)}</g>)}
{[0,1,2].map(k=><g key={"s"+k}>{arr(G(t,k,0),G(t,k+1,0),BLUE,2.5,0.55,"6 4")}</g>)}
{arr(G(t,3,0),G(t,3,1),RED,2.5,0.55,"6 4")}
{arr(O,G(t,1,0),BLUE,5)}{arr(O,G(t,0,1),RED,5)}
{dot(G(t,3,1),TX,5)}
{mt(G(t,3,1).at(0)+10,G(t,3,1).at(1)-10,2>p?(p>0.5?"*P′*":"*P* (3, 1)"):"*P′* (5, 4)",{size:16,bold:true,anchor:"start"})}
{p>2?<g opacity={fade(p,3)}>{arr(O,G(1,-1,0),BLUE,2.5,0.9,"6 4")}{arr(G(1,-1,0),G(1,-1,1),RED,2.5,0.9,"6 4")}{arr(G(1,-1,1),G(1,-1,2),RED,2.5,0.9,"6 4")}{dot(G(1,-1,2),PURPLE,5)}{mt(G(1,-1,2).at(0),G(1,-1,2).at(1)-12,"(−4, 1)",{size:15,bold:true,color:PURPLE})}</g>:null}
{dot(O,TX,4)}
<g>{mt(470,Y0+40,"*A* =",{size:20,anchor:"start"})}
{mt(540,Y0+30,"2",{size:19,color:BLUE})}{mt(540,Y0+56,"1",{size:19,color:BLUE})}{mt(580,Y0+30,"−1",{size:19,color:RED})}{mt(580,Y0+56,"1",{size:19,color:RED})}
{ln([522,Y0+12],[522,Y0+64],TX,2)}{ln([522,Y0+12],[528,Y0+12],TX,2)}{ln([522,Y0+64],[528,Y0+64],TX,2)}{ln([600,Y0+12],[600,Y0+64],TX,2)}{ln([600,Y0+12],[594,Y0+12],TX,2)}{ln([600,Y0+64],[594,Y0+64],TX,2)}</g>
{p>0?<g opacity={fade(p,1)}>{mt(470,Y0+104,"(1, 0) lands on (2, 1)",{size:16,color:BLUE,anchor:"start"})}{mt(470,Y0+130,"(0, 1) lands on (−1, 1)",{size:16,color:RED,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(470,Y0+176,"3 blue + 1 red",{size:16,anchor:"start"})}{mt(470,Y0+200,"= (5, 4)",{size:18,bold:true,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(470,Y0+246,"−1 blue + 2 red",{size:16,color:PURPLE,anchor:"start"})}{mt(470,Y0+270,"the −1 reaches both entries",{size:15,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
