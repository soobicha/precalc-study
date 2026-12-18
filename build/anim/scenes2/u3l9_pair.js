const PL=require('../plane.js');
module.exports = {
  id: 'u3l9_pair', body: 310,
  caps: [
    'Solve $5$*x*²~$+ 6$*x*~$+ 5 = 0$. The quadratic formula gives *x*~$= (−6 ± √(−64)) / 10$, and $√(−64) = 8$*i*. Read it as a centre plus a step.',
    'The centre: $−6/10 = −3/5$. Both roots start here, on the real axis (blue bar).',
    'The step: $8$*i*$/10 = (4/5)$*i*. The ± sign means: step up by $4/5$ for one root, down by $4/5$ for the other (red bars).',
    'So the roots are $−3/5 + (4/5)$*i* and $−3/5 − (4/5)$*i*. They are mirror images across the real axis: a conjugate pair.',
    'Same real part, opposite imaginary parts. Divide every term on top by $10$, the $−6$ and the $8$*i*, not just the $−6$.',
  ],
  consts: PL(200,'Y0+160',100,-1,1,-1,1,{skipX:[-1,1],skipY:[]}),
  scene: `function scene(p){const X=400;const u1=seg(p,1),u2=seg(p,2);const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const C=-0.6,B=0.8;
return(<g>{grid()}
{p>0?ln(g(0,0),g(C*u1,0),BLUE,7,0.85):null}
{p>0?<g opacity={f1}>{mt(g(C,0).at(0)-8,g(C,0).at(1)+22,"−3/5",{size:16,bold:true,color:BLUE,anchor:"end"})}</g>:null}
{p>1?<g>{ln(g(C,0),g(C,B*u2),RED,6,0.85)}{ln(g(C,0),g(C,-B*u2),RED,6,0.85)}</g>:null}
{p>2?<g opacity={f3}>{dot(g(C,B),PURPLE,7)}{dot(g(C,-B),PURPLE,7)}{mt(g(C,B).at(0)-12,g(C,B).at(1)+5,"−3/5 + (4/5)*i*",{size:15,bold:true,color:PURPLE,anchor:"end"})}{mt(g(C,-B).at(0)-12,g(C,-B).at(1)+5,"−3/5 − (4/5)*i*",{size:15,bold:true,color:PURPLE,anchor:"end"})}</g>:null}
{mt(X,Y0+40,"*x* = (−6 ± 8*i*) / 10",{size:18,anchor:"start"})}
{p>0?mt(X,Y0+80,"centre: −6/10 = −3/5",{size:18,color:BLUE,anchor:"start",op:f1}):null}
{p>1?mt(X,Y0+115,"step: 8*i*/10 = (4/5)*i*, up or down",{size:18,color:RED,anchor:"start",op:f2}):null}
{p>2?mt(X,Y0+160,"*x* = −3/5 ± (4/5)*i*",{size:19,bold:true,color:PURPLE,anchor:"start",op:f3}):null}
{p>3?<g opacity={f4}>{mt(X,Y0+205,"real parts: both −3/5",{size:17,anchor:"start"})}{mt(X,Y0+235,"imaginary parts: +4/5 and −4/5",{size:17,anchor:"start"})}</g>:null}
</g>)}`,
};
