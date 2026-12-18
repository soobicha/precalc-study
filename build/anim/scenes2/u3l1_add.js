const PL=require('../plane.js');
module.exports = {
  id: 'u3l1_add', body: 300,
  caps: [
    'Add $(2 + 3$*i*$) + (4 − $*i*$)$. Draw each number as an arrow from $0$ to its point: $2 + 3$*i* in blue, $4 − $*i* in red.',
    'Slide the red arrow, without turning it, until its tail sits on the tip of the blue one. From $2 + 3$*i* it goes $4$ right and $1$ down.',
    'You land at $6 + 2$*i*: real parts $2 + 4 = 6$, imaginary parts $3 − 1 = 2$. The same answer as the algebra.',
    'Other order: red first, then blue (dashed). Same corner. The two paths make a parallelogram, and the sum is its far corner.',
  ],
  consts: PL(80,'Y0+185',40,-1,7,-2,4,{skipX:[1,2,3]}),
  scene: `function scene(p){const X=470;const u1=seg(p,1);const f2=fade(p,2),f3=fade(p,3);const T=[2*u1,3*u1];return(<g>{grid()}
{p>0?arr(g(0,0),g(4,-1),RED,3,0.3+0.7*f3):null}
{arr(g(0,0),g(2,3),BLUE,4)}{arr(g(T.at(0),T.at(1)),g(T.at(0)+4,T.at(1)-1),RED,4)}
{mt(g(2,3).at(0)-8,g(2,3).at(1)-8,"2 + 3*i*",{size:16,color:BLUE,anchor:"end"})}{mt(g(4,-1).at(0)+4,g(4,-1).at(1)+22,"4 − *i*",{size:16,color:RED,anchor:"middle"})}
{p>2?<g opacity={f3}>{arr(g(4,-1),g(6,2),BLUE,3,1,"6 5")}</g>:null}
{p>1?<g opacity={f2}>{arr(g(0,0),g(6,2),PURPLE,4)}{dot(g(6,2),PURPLE,6)}{mt(g(6,2).at(0)+10,g(6,2).at(1)-8,"6 + 2*i*",{size:17,bold:true,color:PURPLE,anchor:"start"})}</g>:null}
{mt(X,Y0+40,"(2 + 3*i*) + (4 − *i*)",{size:17,anchor:"start"})}{mt(X+20,Y0+70,"= (2 + 4) + (3 − 1)*i*",{size:17,anchor:"start",op:f2})}{mt(X+20,Y0+100,"= 6 + 2*i*",{size:18,bold:true,color:PURPLE,anchor:"start",op:f2})}</g>)}`,
};
