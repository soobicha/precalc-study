const PL=require('../plane.js'),ARC=require('../arc.js');
module.exports = {
  id: 'u3l5_mod', body: 340,
  caps: [
    'Plot $3 − 4$*i*: right $3$, down $4$. Its modulus |*z*| is how far the point is from~$0$.',
    'The real part $3$ (blue) and the imaginary part $−4$ (red) are the two legs of a right triangle.',
    'The distance from $0$ is the hypotenuse (purple). Pythagoras: $√(3² + (−4)²) = √(9 + 16) = √25 = 5$. Squaring removes the minus sign.',
    'Many numbers sit at distance $5$ from $0$: they make a circle of radius $5$. So $4 + 3$*i*, $−3 + 4$*i*, $−5$ and $5$*i* all have modulus $5$ too.',
    'A number and its conjugate are mirror images across the real axis, so they share a modulus: |3~$+$~4*i*|~$=$~|3~$−$~4*i*|~$= 5$.',
  ],
  consts: PL(175,'Y0+165',30,-5,5,-5,5,{skipX:[3,5,-5],skipY:[5,-5]})+ARC,
  scene: `function scene(p){const X=400;const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3);const f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const b1=Math.min(1,2*u1),r1=Math.max(0,2*u1-1);const a0=Math.atan2(-4,3);const pts=[[4,3,"4 + 3*i*","start",10,6],[-3,4,"−3 + 4*i*","end",-10,-4],[-5,0,"−5","start",8,-10],[0,5,"5*i*","end",-10,-8]];return(<g>{grid()}
{p>2?arcL(5,a0,a0+2*Math.PI*u3,PURPLE,2,"6 5"):null}
{p>0?<g>{arr(g(0,0),g(3*b1,0),BLUE,5)}{r1>0?arr(g(3,0),g(3,-4*r1),RED,5):null}</g>:null}
{p>1?<g>{ln(g(0,0),g(3*u2,-4*u2),PURPLE,4)}{mt(g(1.5,-2).at(0)-12,g(1.5,-2).at(1)+2,"5",{size:20,bold:true,color:PURPLE,anchor:"end",op:f2})}</g>:null}
{dot(g(3,-4),PURPLE,7)}{mt(g(3,-4).at(0)+12,g(3,-4).at(1)+18,"3 − 4*i*",{size:17,color:PURPLE,anchor:"start"})}
{p>1?<g opacity={f2}>{mt(X,Y0+40,"|3 − 4*i*| = √(3² + (−4)²)",{size:20,anchor:"start"})}{mt(X+62,Y0+74,"= √(9 + 16) = √25 = 5",{size:20,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{pts.map(q=><g key={q.at(2)}>{dot(g(q.at(0),q.at(1)),PURPLE,6)}{mt(g(q.at(0),q.at(1)).at(0)+q.at(4),g(q.at(0),q.at(1)).at(1)+q.at(5),q.at(2),{size:16,color:PURPLE,anchor:q.at(3)})}</g>)}{mt(X,Y0+130,"every point on this circle",{size:18,anchor:"start"})}{mt(X,Y0+156,"has modulus 5",{size:18,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{ln(g(3,-4),g(3,4),T2,1.6,1,"4 4")}{dot(g(3,4),PURPLE,6)}{mt(g(3,4).at(0)+10,g(3,4).at(1)-8,"3 + 4*i*",{size:16,color:PURPLE,anchor:"start"})}{mt(X,Y0+215,"mirror images:",{size:18,anchor:"start"})}{mt(X,Y0+243,"|3 + 4*i*| = |3 − 4*i*| = 5",{size:19,bold:true,color:PURPLE,anchor:"start"})}</g>:null}</g>)}`,
};
