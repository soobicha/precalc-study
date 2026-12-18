const PL=require('../plane.js');
module.exports = {
  id: 'u3l2_back', body: 330,
  caps: [
    'The midpoint is *M*~$= 2 +$~*i* and one end is *z*~$= 5 − 3$*i*. Where is the other end *w*?',
    'From *z* to *M* is a step of *M*~$−$~*z*~$= −3 + 4$*i*: $3$ left and $4$ up (orange arrow).',
    'The midpoint is halfway, so take the same step again from *M*. You land at $(2 +$~*i*$) + (−3 + 4$*i*$) = −1 + 5$*i*.',
    'That is the formula *w*~$= 2$*M*~$−$~*z*~$= (4 + 2$*i*$) − (5 − 3$*i*$) = −1 + 5$*i*. The minus reaches both parts of $5 − 3$*i*.',
  ],
  consts: PL(105,'Y0+193',27,-2,6,-4,6),
  scene: `function scene(p){const X=420;const u1=seg(p,1),u2=seg(p,2);const f2=fade(p,2),f3=fade(p,3);return(<g>{grid()}
{p>0?arr(g(5,-3),g(5-3*u1,-3+4*u1),ORANGE,4):null}{p>1?arr(g(2,1),g(2-3*u2,1+4*u2),ORANGE,4):null}
{dot(g(5,-3),TX,6)}{mt(g(5,-3).at(0)+10,g(5,-3).at(1)+5,"*z* = 5 − 3*i*",{size:16,anchor:"start"})}{dot(g(2,1),PURPLE,7)}{mt(g(2,1).at(0)+12,g(2,1).at(1)+5,"*M* = 2 + *i*",{size:16,color:PURPLE,anchor:"start"})}
{p>1&&u2>0.98?<g>{dot(g(-1,5),TX,6)}{mt(g(-1,5).at(0)-10,g(-1,5).at(1)+5,"*w*",{size:17,bold:true,anchor:"end"})}</g>:null}
{mt(X,Y0+40,"step: *M* − *z* = −3 + 4*i*",{size:17,color:ORANGE,anchor:"start",op:fade(p,1)})}{mt(X,Y0+75,"*w* = *M* + (*M* − *z*)",{size:17,anchor:"start",op:f2})}{mt(X+20,Y0+102,"= −1 + 5*i*",{size:17,bold:true,anchor:"start",op:f2})}
{mt(X,Y0+150,"*w* = 2*M* − *z*",{size:17,anchor:"start",op:f3})}{mt(X+20,Y0+177,"= (4 + 2*i*) − (5 − 3*i*)",{size:17,anchor:"start",op:f3})}{mt(X+20,Y0+204,"= 4 + 2*i* − 5 + 3*i*",{size:17,anchor:"start",op:f3})}{mt(X+20,Y0+231,"= −1 + 5*i*",{size:18,bold:true,anchor:"start",op:f3})}</g>)}`,
};
