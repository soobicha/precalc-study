const PL=require('../plane.js');
module.exports = {
  id: 'u3l2_mid', body: 290,
  caps: [
    'Midpoint of *z*~$= 2 + 3$*i* and *w*~$= −5 −$~*i*. Halfway means halfway in the real direction and halfway in the imaginary direction.',
    'Real parts $2$ and $−5$: halfway is their average, $(2 + (−5))/2 = −3/2$ (blue mark on the flat leg).',
    'Imaginary parts $3$ and $−1$: halfway is $(3 + (−1))/2 = 1$ (red mark on the upright leg).',
    'Put them together: $−3/2~+$~*i*. It sits on the segment, exactly in the middle: the same distance from *z* and from *w*.',
  ],
  consts: PL(270,'Y0+178',36,-6,3,-2,4,{skipX:[-4,2],skipY:[-1,1]}),
  scene: `function scene(p){const X=440;const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3);const M=g(-1.5,1);return(<g>{grid()}
{ln(g(-5,-1),g(2,-1),BLUE,3,0.45)}{ln(g(2,-1),g(2,3),RED,3,0.45)}{ln(g(-5,-1),g(2,3),TX,2.5)}
{p>0?<g opacity={f1}>{ln(g(-1.5,-1.25),g(-1.5,-0.75),BLUE,5)}{mt(g(-1.5,-1).at(0),g(-1.5,-1).at(1)+26,"−3/2",{size:16,color:BLUE})}</g>:null}
{p>1?<g opacity={f2}>{ln(g(1.8,1),g(2.2,1),RED,5)}{mt(g(2,1).at(0)+14,g(2,1).at(1)+5,"1",{size:16,color:RED,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{ln(g(-1.5,-1),M,BLUE,1.5,1,"4 4")}{ln(g(2,1),M,RED,1.5,1,"4 4")}{dot(M,PURPLE,7)}{mt(M.at(0)-12,M.at(1)-10,"−3/2 + *i*",{size:17,bold:true,color:PURPLE,anchor:"end"})}</g>:null}
{dot(g(2,3),TX,6)}{mt(g(2,3).at(0)+10,g(2,3).at(1)-8,"*z* = 2 + 3*i*",{size:16,anchor:"start"})}{dot(g(-5,-1),TX,6)}{mt(g(-5,-1).at(0)-4,g(-5,-1).at(1)+22,"*w* = −5 − *i*",{size:16,anchor:"start"})}
{mt(X,Y0+40,"real: (2 + (−5))/2 = −3/2",{size:17,color:BLUE,anchor:"start",op:f1})}{mt(X,Y0+70,"imaginary: (3 + (−1))/2 = 1",{size:17,color:RED,anchor:"start",op:f2})}{mt(X,Y0+115,"midpoint = −3/2 + *i*",{size:18,bold:true,color:PURPLE,anchor:"start",op:f3})}</g>)}`,
};
