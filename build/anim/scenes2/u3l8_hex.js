const PL=require('../plane.js'),ARC=require('../arc.js');
module.exports = {
  id: 'u3l8_hex', body: 300,
  caps: [
    'Solve *z*⁶~$= −27$. First write $−27$ in polar form: length $27$, angle $180°$ (it is on the negative real axis).',
    'Length: *r*⁶~$= 27$, so *r*~$= ⁶√27 = √3 ≈ 1.73$. Every solution sits on the circle of radius $√3$.',
    'First angle: $6θ = 180°$, so θ~$= 30°$. The first solution is $√3$(cos~$30°$~$+$~*i*~sin~$30°$)~$= 3/2 + (√3/2)$*i*.',
    'Adding $360°$ to $6θ$ adds $60°$ to θ. So step around in $60°$ slices: $30°$, $90°$, $150°$, $210°$, $270°$, $330°$.',
    'Six solutions, a regular hexagon. Check the $90°$ one: $(√3$*i*$)⁶ = (√3)⁶ ·$~*i*⁶~$= 27 · (−1) = −27$.',
  ],
  consts: PL(200,'Y0+150',62,-2,2,-2,2,{skipX:[1,-1],skipY:[1,-1,2,-2]})+ARC,
  scene: `function scene(p){const X=400;const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3);const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const R=Math.sqrt(3);const sw=30+300*u3;const angs=[30,90,150,210,270,330];return(<g>{grid()}
{p>0?arcL(R,0,2*Math.PI*u1,T2,1.6,"5 4"):null}
{p>3?poly(angs.map(a=>pa(R,a*DG)),PURPLE,0.12*f4,PURPLE):null}
{p>1?<g>{wd(0.55,0,30*DG*u2,PURPLE,0.22)}{ln(g(0,0),pa(R,(p>2?sw:30*u2)*DG),PURPLE,2.5)}</g>:null}
{p>1?mt(pa(0.8,15*DG).at(0)+4,pa(0.8,15*DG).at(1)+6,"30°",{size:15,color:PURPLE,anchor:"start",op:f2}):null}
{p>2?arcL(0.95,30*DG,sw*DG,GREEN,2.5):null}
{angs.map((a,j)=>(j===0?(p>1&&u2>0.98):(p>2&&sw>=a-0.5))?<g key={"r"+a}>{dot(pa(R,a*DG),PURPLE,6)}{mt(pa(R+0.32,a*DG).at(0)+(a%180===90?20:0),pa(R+(a%180===90?(a===90?0.42:0.5):0.32),a*DG).at(1)+5,a+"°",{size:14,color:PURPLE})}</g>:null)}
{mt(X,Y0+30,"−27: length 27, angle 180°",{size:18,anchor:"start"})}
{p>0?mt(X,Y0+65,"*r* = ⁶√27 = √3",{size:18,anchor:"start",op:f1}):null}
{p>1?mt(X,Y0+100,"6θ = 180°, so θ = 30°",{size:18,anchor:"start",op:f2}):null}
{p>2?mt(X,Y0+135,"+360° on 6θ  =  +60° on θ",{size:18,color:GREEN,anchor:"start",op:f3}):null}
{p>3?<g opacity={f4}>{mt(X,Y0+185,"check: (√3*i*)⁶ = 27 · *i*⁶",{size:18,anchor:"start"})}{mt(X+48,Y0+213,"= 27 · (−1) = −27",{size:18,bold:true,color:PURPLE,anchor:"start"})}</g>:null}</g>)}`,
};
