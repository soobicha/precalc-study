const PL=require('../plane.js');
module.exports = {
  id: 'u3l4_zeros', body: 300,
  caps: [
    'Factor *x*⁴~$+ 10$*x*²~$+ 9$ into linear factors (factors like *x*~$−$~*r*). Only even powers of *x* appear: it is a quadratic in disguise.',
    'Set *u*~$=$~*x*², so *x*⁴~$=$~*u*². The polynomial becomes *u*²~$+ 10$*u*~$+ 9$.',
    'Two numbers that multiply to $9$ and add to $10$: $9$ and $1$. So $($*u*~$+ 9)($*u*~$+ 1)$, and with *x*² back in: $($*x*²~$+ 9)($*x*²~$+ 1)$.',
    '*x*²~$+ 9$ is a sum of squares with $9 = 3²$. The $3$ goes next to *i*: $($*x*~$+~3$*i*$)($*x*~$−~3$*i*$)$. Not $√3$, and not $9$.',
    '*x*²~$+ 1 =$~*x*²~$+ 1²$, so $($*x*~$+$~*i*$)($*x*~$−$~*i*$)$. Degree $4$, four linear factors.',
    'Each factor *x*~$−$~*r* gives a zero *r*: $3$*i*, $−3$*i*, *i*, $−$*i*. All four sit on the imaginary axis. None is real, so the graph of *y*~$=$~*x*⁴~$+ 10$*x*²~$+ 9$ never touches the *x*-axis.',
  ],
  consts: PL(620,'Y0+150',31,-2,2,-4,4,{skipY:[-3,-1,1,3]}),
  scene: `function scene(p){const X=40;const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4),f5=fade(p,5);const zs=[[3,"3*i*"],[1,"*i*"],[-1,"−*i*"],[-3,"−3*i*"]];return(<g>{grid()}
{mt(X,Y0+30,"*x*⁴ + 10*x*² + 9",{size:22,bold:true,anchor:"start"})}
{p>0?<g opacity={f1}>{mt(X,Y0+72,"*u* = *x*²:",{size:18,color:T2,anchor:"start"})}{mt(X+95,Y0+72,"*u*² + 10*u* + 9",{size:20,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{mt(X+95,Y0+110,"= (*u* + 9)(*u* + 1)",{size:20,anchor:"start"})}{mt(X+95,Y0+148,"= (*x*² + 9)(*x*² + 1)",{size:20,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(X,Y0+200,"*x*² + 9 = (*x* + 3*i*)(*x* − 3*i*)",{size:19,color:RED,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{mt(X,Y0+232,"*x*² + 1 = (*x* + *i*)(*x* − *i*)",{size:19,color:RED,anchor:"start"})}{mt(X,Y0+276,"= (*x* + 3*i*)(*x* − 3*i*)(*x* + *i*)(*x* − *i*)",{size:20,bold:true,color:PURPLE,anchor:"start"})}</g>:null}
{p>4?<g opacity={f5}>{zs.map(z=><g key={z.at(1)}>{dot(g(0,z.at(0)),PURPLE,7)}{mt(g(0,z.at(0)).at(0)+14,g(0,z.at(0)).at(1)+6,z.at(1),{size:18,bold:true,color:PURPLE,anchor:"start"})}</g>)}</g>:null}</g>)}`,
};
