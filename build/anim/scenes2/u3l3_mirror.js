const PL=require('../plane.js');
module.exports = {
  id: 'u3l3_mirror', body: 300,
  caps: [
    'Take *z*~$= 4 + 3$*i*: $4$ right, $3$ up.',
    'Its conjugate $4 − 3$*i* keeps the real part and flips the sign of the imaginary part. On the plane it is the mirror image across the real axis.',
    'Add the two tip to tail: from $4 + 3$*i*, go $4$ right and $3$ down. The up and the down cancel, and you land on the real axis.',
    'So $(4 + 3$*i*$) + (4 − 3$*i*$) = 8$, twice the real part. A number plus its conjugate is always real.',
  ],
  consts: PL(82,'Y0+152',30,-1,9,-4,4,{skipX:[1,4,8]}),
  scene: `function scene(p){const X=440;const u1=seg(p,1),u2=seg(p,2);const f3=fade(p,3);const cy=3-6*u1;const T=[4*u2,3*u2];return(<g>{grid()}
{arr(g(0,0),g(4,3),BLUE,4)}{mt(g(4,3).at(0)+10,g(4,3).at(1)-6,"4 + 3*i*",{size:16,color:BLUE,anchor:"start"})}
{p>0?<g>{ln(g(4,3),g(4,cy),GRAY,1.5,0.9,"4 4")}{p<=1.001?dot(g(4,cy),ORANGE,7):null}{ln(g(4.25,0),g(4.25,3),RED,3,0.6*fade(p,1))}{ln(g(4.25,0),g(4.25,cy<0?cy:0),RED,3,0.6*fade(p,1))}</g>:null}
{p>=1?<g>{arr(g(T.at(0),T.at(1)),g(T.at(0)+4,T.at(1)-3),ORANGE,4)}{mt(g(4,-3).at(0)+10,g(4,-3).at(1)+18,"4 − 3*i*",{size:16,color:ORANGE,anchor:"start",op:1-0.6*u2})}</g>:null}
{p>2?<g opacity={f3}>{arr(g(0,0),g(8,0),PURPLE,5)}{dot(g(8,0),PURPLE,7)}{mt(g(8,0).at(0),g(8,0).at(1)+24,"8",{size:17,bold:true,color:PURPLE})}</g>:null}
{mt(X,Y0+40,"*z* = 4 + 3*i*",{size:17,color:BLUE,anchor:"start"})}{mt(X,Y0+70,"conjugate: 4 − 3*i*",{size:17,color:ORANGE,anchor:"start",op:fade(p,1)})}{mt(X,Y0+115,"(4 + 3*i*) + (4 − 3*i*)",{size:17,anchor:"start",op:fade(p,2)})}{mt(X+20,Y0+142,"= 8 + 0*i* = 8",{size:18,bold:true,color:PURPLE,anchor:"start",op:f3})}</g>)}`,
};
