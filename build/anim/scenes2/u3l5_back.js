const PL=require('../plane.js'),ARC=require('../arc.js');
module.exports = {
  id: 'u3l5_back', body: 320,
  caps: [
    'Now go back the other way: modulus $4$, angle $225°$. Where is the point, and what are its parts *a* and *b*?',
    'Turn $225°$ counterclockwise from the positive real axis. That is past $180°$, so the arrow points into the third quadrant. Its length is $4$.',
    'Real part = adjacent side = $4 cos 225° = 4(−√2/2) = −2√2 ≈ −2.83$. Cosine goes with the real part (CAH, blue).',
    'Imaginary part = opposite side = $4 sin 225° = 4(−√2/2) = −2√2$. Sine goes with the imaginary part (SOH, red).',
    'So *z*~$= −2√2 − 2√2$*i*. Both parts came out negative on their own, because the full angle $225°$ went inside cos and sin.',
  ],
  consts: PL(185,'Y0+150',30,-4,4,-4,4,{skipX:[-1,-3],skipY:[1,2,-3]})+ARC,
  scene: `function scene(p){const X=390;const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3);const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const A=225*DG,cur=A*u1,c=-2*Math.SQRT2;return(<g>{grid()}
{p>0?<g>{wd(1.2,0,cur,PURPLE,0.2)}{arr(g(0,0),pa(4,cur),PURPLE,4)}</g>:null}
{p>0?mt(pa(1.5,110*DG).at(0)-4,pa(1.5,110*DG).at(1),"225°",{size:16,bold:true,color:PURPLE,anchor:"end",op:f1}):null}
{p>0&&u1>0.98?<g>{dot(g(c,c),PURPLE,7)}{mt(g(c,c).at(0)-10,g(c,c).at(1)+20,"length 4",{size:15,color:PURPLE,anchor:"end"})}</g>:null}
{p>1?<g>{arr(g(0,0),g(c*u2,0),BLUE,5)}{mt(g(c/2,0).at(0),g(c/2,0).at(1)-10,"*a*",{size:18,color:BLUE,op:f2})}</g>:null}
{p>2?<g>{arr(g(c,0),g(c,c*u3),RED,5)}{mt(g(c,c/2).at(0)-10,g(c,c/2).at(1)+5,"*b*",{size:18,color:RED,anchor:"end",op:f3})}</g>:null}
{mt(X,Y0+40,"modulus 4, angle 225°",{size:19,anchor:"start"})}
{p>1?mt(X,Y0+90,"*a* = 4 cos 225° = −2√2",{size:19,color:BLUE,anchor:"start",op:f2}):null}
{p>2?mt(X,Y0+125,"*b* = 4 sin 225° = −2√2",{size:19,color:RED,anchor:"start",op:f3}):null}
{p>3?<g opacity={f4}>{mt(X,Y0+180,"*z* = −2√2 − 2√2 *i*",{size:22,bold:true,color:PURPLE,anchor:"start"})}{mt(X,Y0+210,"≈ −2.83 − 2.83*i*",{size:18,color:T2,anchor:"start"})}</g>:null}</g>)}`,
};
