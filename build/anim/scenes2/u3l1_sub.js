const PL=require('../plane.js');
module.exports = {
  id: 'u3l1_sub', body: 330,
  caps: [
    'Subtract $(5 + 2$*i*$) − (1 + 4$*i*$)$. Start with $5 + 2$*i* (blue arrow). The number we take away, $1 + 4$*i*, is the red arrow.',
    'Subtracting is adding the opposite. Turn the red arrow half a turn: $−(1~+~4$*i*$)~=~−1~−~4$*i*. The minus reaches both parts.',
    'Put the turned arrow on the tip of $5 + 2$*i*: go $1$ left and $4$ down. You land at $4 − 2$*i*.',
    'Another view: *z*~$−$~*w* is the arrow from *w* to *z*. The orange arrow from $1 + 4$*i* to $5 + 2$*i* has the same length and direction as the arrow from $0$ to $4 − 2$*i*.',
  ],
  consts: PL(95,'Y0+165',33,-2,6,-4,4),
  scene: `function scene(p){const X=470;const th=Math.PI*seg(p,1),u2=seg(p,2);const f3=fade(p,3);const W=[Math.cos(th)-4*Math.sin(th),Math.sin(th)+4*Math.cos(th)];const T=[5*u2,2*u2];const late=Math.min(1,Math.max(0,(p-1.6)*2.5));return(<g>{grid()}
{p>0?arr(g(0,0),g(1,4),RED,3,0.3+0.7*f3):null}
{arr(g(0,0),g(5,2),BLUE,4)}{mt(g(5,2).at(0)+10,g(5,2).at(1)-6,"5 + 2*i*",{size:16,color:BLUE,anchor:"start"})}
{p<=2.001?arr(g(T.at(0),T.at(1)),g(T.at(0)+W.at(0),T.at(1)+W.at(1)),RED,4):arr(g(5,2),g(4,-2),RED,4,1-0.5*f3)}
{mt(g(1,4).at(0)+10,g(1,4).at(1)-8,"1 + 4*i*",{size:16,color:RED,anchor:"start",op:p>0?0.4+0.6*f3:1})}
{p>1?<g opacity={late}>{dot(g(4,-2),PURPLE,6)}{mt(g(4,-2).at(0)+10,g(4,-2).at(1)+18,"4 − 2*i*",{size:17,bold:true,color:PURPLE,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{arr(g(0,0),g(4,-2),PURPLE,4)}{arr(g(1,4),g(5,2),ORANGE,4,1,"7 5")}</g>:null}
{mt(X,Y0+40,"(5 + 2*i*) − (1 + 4*i*)",{size:17,anchor:"start"})}{mt(X+20,Y0+70,"= (5 + 2*i*) + (−1 − 4*i*)",{size:17,anchor:"start",op:fade(p,1)})}{mt(X+20,Y0+100,"= 4 − 2*i*",{size:18,bold:true,color:PURPLE,anchor:"start",op:late})}</g>)}`,
};
