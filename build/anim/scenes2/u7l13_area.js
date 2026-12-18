const XY=require('../xy.js');
module.exports = {
  id: 'u7l13_area', iv: true, body: 300,
  consts: XY(90,"Y0+236",40,-1,5,-1,4,{skipX:[2,4],skipY:[1,3]})+`
function M(p){if(1>=p){const u=ease(p);return [lerp(1,2,u),lerp(0,2,u),lerp(0,1,u),lerp(1,3,u)]}if(2>=p){const u=ease(p-1);return [lerp(2,1,u),lerp(2,0,u),lerp(1,0,u),lerp(3,1,u)]}return [1,0,0,1]}
function Q(m,x,y){return g(m.at(0)*x+m.at(1)*y,m.at(2)*x+m.at(3)*y)}`,
  caps: [
    'The unit square has area~1.',
    '$A$ sends it to the parallelogram with sides $(2,~1)$ and $(2,~3)$. $det~A~=~2~·~3~−~2~·~1~=~4$, so the area is~4.',
    '$A⁻¹$ must bring it back to the unit square, so it has to scale areas by~$1/4$:~$4~·~1/4~=~1$.',
    'Check: $det A⁻¹ = (3/4)(1/2) − (−1/2)(−1/4)$. Two negatives give $+1/8$, which is then subtracted: $3/8 − 1/8 = 1/4$.',
  ],
  scene: `function scene(p){const m=M(p);const O=g(0,0);const pts=[Q(m,0,0),Q(m,1,0),Q(m,1,1),Q(m,0,1)];return(<g>
{grid()}
{poly(pts,GREEN,0.2,GREEN)}
{arr(O,Q(m,1,0),BLUE,4.5)}{arr(O,Q(m,0,1),RED,4.5)}
{dot(O,TX,4)}
{0.4>p||p>1.6?mt(Q(m,1,1).at(0)+10,Q(m,1,1).at(1)-8,"area 1",{size:16,bold:true,color:GREEN,anchor:"start"}):null}
{p>0.6&&1.4>p?mt(Q(m,1,1).at(0)+10,Q(m,1,1).at(1)-4,"area 4",{size:16,bold:true,color:GREEN,anchor:"start"}):null}
{p>0?<g opacity={fade(p,1)}>{mt(400,Y0+30,"*A*: det *A* = 2 · 3 − 2 · 1 = 4",{size:17,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(400,Y0+70,"*A*⁻¹ shrinks it back:",{size:17,anchor:"start"})}{mt(420,Y0+98,"area 4 × 1/4 = 1",{size:17,anchor:"start",bold:true,color:GREEN})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(400,Y0+150,"det *A*⁻¹ = (3/4)(1/2) − (−1/2)(−1/4)",{size:16,anchor:"start"})}{mt(400,Y0+180,"= 3/8 − (+1/8)",{size:16,anchor:"start"})}{mt(400,Y0+210,"= 2/8 = 1/4",{size:18,anchor:"start",bold:true,color:GREEN})}{mt(400,Y0+240,"negative × negative is positive",{size:14,anchor:"start",color:RED})}</g>:null}
</g>)}`,
};
