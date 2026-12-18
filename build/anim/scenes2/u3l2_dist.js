const PL=require('../plane.js');
module.exports = {
  id: 'u3l2_dist', body: 225,
  caps: [
    'How far apart are *z*~$= 2 + 3$*i* and *w*~$= −5 −$~*i*? The straight segment between them is slanted, so we can’t just count squares.',
    'Make the segment the long side of a right triangle. Flat leg: the change in real part, $2 − (−5) = 7$ (blue).',
    'Upright leg: the change in imaginary part, $3 − (−1) = 4$ (red).',
    'Pythagoras: *d*~$=$~$√(7²~+~4²)~=~√(49~+~16)~=~√65~≈~8.06$.',
    'Another way: slide the arrow from *w* to *z* so it starts at $0$. It ends at *z*~$−$~*w*~$= 7 + 4$*i*. The distance is the length of *z*~$−$~*w*.',
  ],
  consts: PL(206,'Y0+136',26,-6,7,-2,4,{skipX:[-4,2],skipY:[-1]}),
  scene: `function scene(p){const X=440;const u1=seg(p,1),u2=seg(p,2),u4=seg(p,4);const f3=fade(p,3),f4=fade(p,4);const sh=[5*u4,1*u4];return(<g>{grid()}
{ln(g(-5,-1),g(2,3),GRAY,1.5,0.8,"4 4")}
{p>0?ln(g(-5,-1),g(-5+7*u1,-1),BLUE,5):null}{p>0?mt(g(-1.5,-1).at(0),g(-1.5,-1).at(1)+20,"7",{size:16,color:BLUE,op:fade(p,1)}):null}
{p>1?ln(g(2,-1),g(2,-1+4*u2),RED,5):null}{p>1?mt(g(2,1).at(0)+10,g(2,1).at(1)+5,"4",{size:16,color:RED,anchor:"start",op:fade(p,2)}):null}
{p>2?<g opacity={f3}>{arr(g(-5+sh.at(0),-1+sh.at(1)),g(2+sh.at(0),3+sh.at(1)),PURPLE,4)}{p<3.05?mt(g(-1.5,1).at(0)-8,g(-1.5,1).at(1)-8,"√65 ≈ 8.06",{size:16,bold:true,color:PURPLE,anchor:"end"}):null}</g>:null}
{p>3?<g opacity={f4}>{dot(g(7,4),PURPLE,6)}{mt(g(7,4).at(0)-6,g(7,4).at(1)-10,"7 + 4*i*",{size:16,bold:true,color:PURPLE,anchor:"end",op:u4})}</g>:null}
{dot(g(2,3),TX,6)}{mt(g(2,3).at(0)+10,g(2,3).at(1)-8,"*z* = 2 + 3*i*",{size:16,anchor:"start"})}{dot(g(-5,-1),TX,6)}{mt(g(-5,-1).at(0)-4,g(-5,-1).at(1)+22,"*w* = −5 − *i*",{size:16,anchor:"start"})}
{mt(X,Y0+40,"real change: 2 − (−5) = 7",{size:17,color:BLUE,anchor:"start",op:fade(p,1)})}{mt(X,Y0+70,"imaginary change: 3 − (−1) = 4",{size:17,color:RED,anchor:"start",op:fade(p,2)})}
{mt(X,Y0+115,"*d* = √(7² + 4²) = √65 ≈ 8.06",{size:17,bold:true,color:PURPLE,anchor:"start",op:f3})}{mt(X,Y0+160,"*z* − *w* = 7 + 4*i*",{size:17,anchor:"start",op:f4})}</g>)}`,
};
