const XY=require('../xy.js');
module.exports = {
  id: 'u7l7_det', iv: true, body: 300,
  consts: XY(150,"Y0+200",44,-2,6,-1,3,{skipX:[-2,-1,1,2,3,4,5,6],skipY:[-1,1,2,3]})+`
function M(p){if(p>3){const u=ease(p-3);return [lerp(2,2,u),lerp(-1,4,u),lerp(1,1,u),lerp(1,2,u)]}const u=ease(p);return [lerp(1,2,u),lerp(0,-1,u),lerp(0,1,u),lerp(1,1,u)]}
function Q(m,x,y){return g(m.at(0)*x+m.at(1)*y,m.at(2)*x+m.at(3)*y)}`,
  caps: [
    'The unit square has sides $(1,~0)$ and $(0,~1)$, and area~1.',
    'Apply $A$: the sides land on the columns $(2,~1)$ and $(−1,~1)$. The square becomes a parallelogram.',
    '$det A = 2 · 1 − (−1) · 1$. The second product is $−1$, and subtracting $−1$ adds~1: $2 + 1 = 3$.',
    'So the parallelogram has area 3, and every shape’s area is multiplied by~3.',
    'Columns $(2,~1)$ and $(4,~2)$ point along one line: $det = 2 · 2 − 4 · 1 = 0$. The square squashes flat.',
  ],
  scene: `function scene(p){const m=M(p);const O=g(0,0);const pts=[Q(m,0,0),Q(m,1,0),Q(m,1,1),Q(m,0,1)];return(<g>
{grid()}
{poly(pts,p>3?RED:GREEN,0.18,p>3?RED:GREEN)}
{arr(O,Q(m,1,0),BLUE,4.5)}{arr(O,Q(m,0,1),RED,4.5)}
{dot(O,TX,4)}
{0.4>p?mt(470,Y0+40,"area 1",{size:20,bold:true,anchor:"start",color:GREEN}):null}
{p>1?<g opacity={fade(p,2)}>{mt(470,Y0+90,"det *A* = 2 · 1 − (−1) · 1",{size:18,anchor:"start"})}{mt(470,Y0+120,"= 2 − (−1)",{size:18,anchor:"start"})}{mt(470,Y0+150,"= 2 + 1 = 3",{size:18,anchor:"start",bold:true})}{mt(470,Y0+178,"minus a negative is plus",{size:14,color:T2,anchor:"start"})}</g>:null}
{p>2&&3.5>p?<g opacity={fade(p,3)*(p>3?1-ease((p-3)*2):1)}>{mt(470,Y0+230,"area 3 = |det *A*| × 1",{size:19,bold:true,color:GREEN,anchor:"start"})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(470,Y0+230,"det = 2 · 2 − 4 · 1 = 0",{size:18,bold:true,color:RED,anchor:"start"})}{mt(470,Y0+258,"area 0: the plane is squashed",{size:15,color:RED,anchor:"start"})}{mt(470,Y0+280,"onto a line",{size:15,color:RED,anchor:"start"})}</g>:null}
</g>)}`,
};
