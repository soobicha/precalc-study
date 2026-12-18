const XY=require('../xy.js');
module.exports = {
  id: 'u7l8_neg', iv: true, body: 300,
  consts: XY(250,"Y0+190",30,-5,3,-2,5,{skipX:[-5,-4,-3,-2,-1,1,2,3],skipY:[-2,-1,1,2,3,4,5]})+`const C1=[2,-1],C2=[1,3];`,
  caps: [
    'Where does $(−2,~1)$ go under $M$? Its columns: blue $(2,~−1)$, red $(1,~3)$.',
    '$−2$ of the blue column means 2 steps backwards. The $−2$ multiplies both entries: $−2(2,~−1) = (−4,~2)$.',
    'Bottom entry: $(−2)(−1) = +2$, not $−2$. A negative times a negative is positive.',
    'Then 1 red step: $(−4,~2) + (1,~3) = (−3,~5)$.',
  ],
  scene: `function scene(p){const O=g(0,0);const a=ease(p),b=ease(p-2);const P1=g(-4*a,2*a);const P2=g(-4+1*b,2+3*b);return(<g>
{grid()}
{arr(O,g(2,-1),BLUE,4.5)}{arr(O,g(1,3),RED,4.5)}
{mt(g(2,-1).at(0)+8,g(2,-1).at(1)+18,"(2, −1)",{size:14,color:BLUE,anchor:"start"})}{mt(g(1,3).at(0)+8,g(1,3).at(1)-4,"(1, 3)",{size:14,color:RED,anchor:"start"})}
{p>0?<g>{arr(O,g(-2*a,1*a),BLUE,3,0.85,"6 4")}{arr(g(-2*a,1*a),P1,BLUE,3,0.85,"6 4")}</g>:null}
{p>0.9?<g opacity={fade(p,1)}>{dot(g(-4,2),BLUE,5)}{mt(g(-4,2).at(0)-8,g(-4,2).at(1)+20,"(−4, 2)",{size:14,bold:true,color:BLUE,anchor:"end"})}</g>:null}
{p>2?<g>{arr(g(-4,2),P2,RED,3,0.9,"6 4")}</g>:null}
{p>2.9?<g opacity={fade(p,3)}>{dot(g(-3,5),PURPLE,6)}{mt(g(-3,5).at(0)+10,g(-3,5).at(1)+4,"(−3, 5)",{size:16,bold:true,color:PURPLE,anchor:"start"})}</g>:null}
{dot(O,TX,4)}
{mt(480,Y0+40,"−2 × (2, −1)",{size:18,anchor:"start",color:BLUE})}
{p>0?<g opacity={fade(p,1)}>{mt(480,Y0+74,"top:  −2 × 2 = −4",{size:17,anchor:"start"})}{mt(480,Y0+104,"bottom:  −2 × (−1) = ",{size:17,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(660,Y0+104,"+2",{size:19,anchor:"start",bold:true,color:GREEN})}{mt(480,Y0+132,"not −2: the signs cancel",{size:15,anchor:"start",color:RED})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(480,Y0+190,"(−4, 2) + (1, 3)",{size:18,anchor:"start"})}{mt(480,Y0+220,"= (−3, 5)",{size:20,anchor:"start",bold:true,color:PURPLE})}</g>:null}
</g>)}`,
};
