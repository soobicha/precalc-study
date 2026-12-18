const PL=require('../plane.js'),ARC=require('../arc.js');
module.exports = {
  id: 'u3l7_rule', body: 300,
  caps: [
    'Multiply by *w*~$= √3 +$~*i*: modulus $2$, angle $30°$. First, where does $1$ go? To *w* itself, because $1 ·$~*w*~$=$~*w*.',
    'Watch $1$ move: it turns $30°$ and its distance doubles, landing on *w*. The green triangle is $0$, $1$, *w*.',
    'Now take *z*~$= 1 + 2$*i*: distance $√5 ≈ 2.24$, angle about $63.4°$. Every point makes the same move as $1$ did.',
    'Turn *z* by $30°$ and double its distance: angle $63.4° + 30° = 93.4°$, distance $2√5 ≈ 4.47$. It lands on *zw*~$≈ −0.27 + 4.46$*i*.',
    'The purple triangle $0$, *z*, *zw* has the same shape as the green one, just scaled and turned. Moduli multiply, angles add.',
  ],
  consts: PL(140,'Y0+235',40,-2,3,-1,5,{skipX:[-1,1,2],skipY:[1,2,3,4,5]})+ARC,
  scene: `function scene(p){const X=380;const u1=seg(p,1),u3=seg(p,3);const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const D=30*DG,Z=Math.atan2(2,1),rz=Math.sqrt(5);const W=[Math.sqrt(3),1],ZW=[Math.sqrt(3)-2,1+2*Math.sqrt(3)];const P1=pa(lerp(1,2,u1),D*u1),Pz=pa(rz*lerp(1,2,u3),Z+D*u3);return(<g>{grid()}
{p>0&&u1>0.98?poly([g(0,0),g(1,0),g(W.at(0),W.at(1))],GREEN,0.18*f1,GREEN):null}
{p>3?poly([g(0,0),g(1,2),g(ZW.at(0),ZW.at(1))],PURPLE,0.15*f4,PURPLE):null}
{dot(g(1,0),BLUE,6)}{mt(g(1,0).at(0)+2,g(1,0).at(1)+20,"1",{size:16,bold:true,color:BLUE})}
{p>0?<g>{arcL(0.6,0,D*u1,GREEN,2.5)}{ln(g(0,0),P1,GREEN,3)}{dot(P1,GREEN,7)}</g>:null}
{p>0&&u1>0.98?mt(g(W.at(0),W.at(1)).at(0)+10,g(W.at(0),W.at(1)).at(1)+2,"*w* = √3 + *i*",{size:16,color:GREEN,anchor:"start"}):null}
{p>1?<g opacity={f2}>{dot(g(1,2),BLUE,6)}{mt(g(1,2).at(0)+10,g(1,2).at(1)+4,"*z* = 1 + 2*i*",{size:16,color:BLUE,anchor:"start"})}</g>:null}
{p>2?<g>{arcL(1.2,Z,Z+D*u3,PURPLE,2.5)}{ln(g(0,0),Pz,PURPLE,3)}{dot(Pz,PURPLE,7)}</g>:null}
{p>2&&u3>0.98?mt(g(ZW.at(0),ZW.at(1)).at(0)-10,g(ZW.at(0),ZW.at(1)).at(1)-6,"*zw*",{size:17,bold:true,color:PURPLE,anchor:"end"}):null}
{mt(X,Y0+40,"*w* = √3 + *i*: modulus 2, angle 30°",{size:18,anchor:"start"})}
{p>0?mt(X,Y0+75,"1 → *w*: turn 30°, stretch × 2",{size:18,color:GREEN,anchor:"start",op:f1}):null}
{p>1?mt(X,Y0+110,"*z*: distance √5, angle 63.4°",{size:18,color:BLUE,anchor:"start",op:f2}):null}
{p>2?<g opacity={f3}>{mt(X,Y0+145,"*zw*: distance 2√5, angle 93.4°",{size:18,color:PURPLE,anchor:"start"})}{mt(X,Y0+172,"*zw* ≈ −0.27 + 4.46*i*",{size:18,color:PURPLE,anchor:"start"})}</g>:null}
{p>3?mt(X,Y0+220,"moduli multiply, angles add",{size:20,bold:true,color:PURPLE,anchor:"start",op:f4}):null}</g>)}`,
};
