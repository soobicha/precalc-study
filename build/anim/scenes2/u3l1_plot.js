const PL=require('../plane.js');
module.exports = {
  id: 'u3l1_plot', body: 330,
  caps: [
    'Plot 3~$−$~5*i*. First read the two parts: real part $3$, imaginary part $−5$ (the minus sign belongs to the imaginary part).',
    'Start at $0$ and go $3$ along the real axis: right, because $3$ is positive (blue).',
    'Then go $5$ parallel to the imaginary axis: down, because $−5$ is negative (red). The number 3~$−$~5*i* is the point $(3, −5)$.',
    'Another one: $−2 + 2$*i*. Real part $−2$: go $2$ left. Imaginary part $2$: go $2$ up. It sits in the second quadrant.',
  ],
  consts: PL(150,'Y0+130',31,-3,5,-5,3),
  scene: `function scene(p){const X=420;const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3);const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3);const b3=Math.min(1,2*u3),r3=Math.max(0,2*u3-1);return(<g>{grid()}
{p>0?<g>{arr(g(0,0),g(3*u1,0),BLUE,5)}</g>:null}
{p>1?<g>{arr(g(3,0),g(3,-5*u2),RED,5)}</g>:null}
{p>1&&u2>0.98?<g>{dot(g(3,-5),PURPLE,7)}{mt(g(3,-5).at(0)+12,g(3,-5).at(1)+5,"3 − 5*i*",{size:17,color:PURPLE,anchor:"start"})}</g>:null}
{p>2?<g>{arr(g(0,0),g(-2*b3,0),BLUE,5)}{r3>0?arr(g(-2,0),g(-2,2*r3),RED,5):null}{r3>0.98?<g>{dot(g(-2,2),PURPLE,7)}{mt(g(-2,2).at(0)-10,g(-2,2).at(1)-10,"−2 + 2*i*",{size:17,color:PURPLE,anchor:"end"})}</g>:null}</g>:null}
{mt(X,Y0+40,"3 − 5*i*",{size:19,bold:true,anchor:"start",op:1-0.5*f3})}{mt(X,Y0+70,"real part 3: right 3",{size:17,color:BLUE,anchor:"start",op:f1*(1-0.5*f3)})}{mt(X,Y0+97,"imaginary part −5: down 5",{size:17,color:RED,anchor:"start",op:f2*(1-0.5*f3)})}
{mt(X,Y0+160,"−2 + 2*i*",{size:19,bold:true,anchor:"start",op:f3})}{mt(X,Y0+190,"real part −2: left 2",{size:17,color:BLUE,anchor:"start",op:f3})}{mt(X,Y0+217,"imaginary part 2: up 2",{size:17,color:RED,anchor:"start",op:f3})}</g>)}`,
};
