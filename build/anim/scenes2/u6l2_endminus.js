const XY=require('../xy.js');
module.exports = {
  id: 'u6l2_endminus', iv: true, body: 300,
  consts: XY(170,"Y0+126",16,-9,6,-9,6,{step:2,skipX:[-2],skipY:[-2,4]}),
  caps: [
    'Find the components of the vector from $A = (4,~4)$ to $B = (−7,~−8)$. Each component is *end minus start*.',
    'Across: $−7 − 4 = −11$. Negative, so $11$ to the left. Count it: $4$ steps to $0$, then $7$ more.',
    'Down: $−8 − 4 = −12$. Negative, so $12$ down: $4$ steps to $0$, then $8$ more.',
    'So the vector from $A$ to $B$ is $(−11,~−12)$: $11$ left and $12$ down, the same trip as the two dashed moves.',
    'Trap: start minus end gives $(11,~12)$. That is the vector from $B$ back to $A$: same length, opposite direction.',
  ],
  scene: `function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const A=g(4,4),B=g(-7,-8);const qx=ease(p),qy=ease(p-1);const C=g(4-11*qx,4);
const nx=12/Math.hypot(11,12)*10,ny=11/Math.hypot(11,12)*10;
return(<g>
{grid()}
{p>0?<g opacity={f1}>{arr(A,C,BLUE,3.5,1,"7 4")}</g>:null}
{p>1?<g opacity={f2}>{arr(g(-7,4),g(-7,4-12*qy),RED,3.5,1,"7 4")}</g>:null}
{p>2?<g opacity={f3}>{arr(A,B,TX,4)}</g>:null}
{p>3?<g opacity={f4}>{arr([B.at(0)+nx,B.at(1)+ny],[A.at(0)+nx,A.at(1)+ny],RED,3,1,"5 4")}</g>:null}
{dot(A,TX,6)}{dot(B,TX,6)}
{mt(A.at(0)+10,A.at(1)+5,"*A* (4, 4)",{size:15,bold:true,anchor:"start"})}{mt(B.at(0)+4,B.at(1)+24,"*B* (−7, −8)",{size:15,bold:true})}
{mt(360,Y0+40,"from *A* = (4, 4) to *B* = (−7, −8)",{size:18,anchor:"start"})}
{p>0?<g opacity={f1}>{mt(360,Y0+86,"Δ*x* = −7 − 4 = −11",{size:19,bold:true,color:BLUE,anchor:"start"})}{mt(360,Y0+110,"4 steps to 0, then 7 more: 11 left",{size:15,color:T2,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{mt(360,Y0+150,"Δ*y* = −8 − 4 = −12",{size:19,bold:true,color:RED,anchor:"start"})}{mt(360,Y0+174,"4 steps to 0, then 8 more: 12 down",{size:15,color:T2,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(360,Y0+214,"vector *AB* = (−11, −12)",{size:20,bold:true,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}><rect x="352"y={Y0+232}width="388"height="60"rx="6"fill={RED}opacity="0.08"/>{mt(364,Y0+256,"start − end gives (11, 12)",{size:17,bold:true,color:RED,anchor:"start"})}{mt(364,Y0+281,"that is the vector from B back to A",{size:15,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
