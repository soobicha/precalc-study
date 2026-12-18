const XY=require('../xy.js');
module.exports = {
  id: 'u1l4_read', body: 300,
  caps: [
    'The curve $y~=~f(x)$ starts at $(−4,~−1)$ and rises slowly. The same number $2$ can be asked about in two different ways.',
    '$f(2)$: the $2$ is an input, so start at $x~=~2$ on the horizontal axis, go up to the curve, and read the height. It is about $1.4$.',
    '$f^−1^(2)$: the $2$ is an output, so start at height $2$ on the vertical axis, go across to the curve at $(5,~2)$, then down. $f^−1^(2)~=~5$.',
    'Same number, two questions: $f(2)~≈~1.4$ but $f^−1^(2)~=~5$. Check forwards: $f(5)~=~2$.',
  ],
  consts: XY(180,"Y0+170",30,-5,13,-2,4,{skipX:[-4,-3],skipY:[1,2]})+`
function f(x){return Math.sqrt(x+4)-1}
function pc(){let s="";for(let i=0;i<=80;i++){const x=-4+17*i*i/6400;s=s+(i?"L":"M")+g(x,f(x)).at(0).toFixed(1)+" "+g(x,f(x)).at(1).toFixed(1)}return s}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2);const h=f(2);return(<g>{grid()}
<path d={pc()}fill="none"stroke={BLUE}strokeWidth="3"/>{dot(g(-4,-1),BLUE,5)}{mt(g(10.5,3.3).at(0),g(10.5,3.3).at(1),"*y* = *f*(*x*)",{size:15,color:BLUE,anchor:"end"})}
{p>0?<g opacity={fade(p,1)}>{dot(g(2,0),AX,5)}{ln(g(2,0),g(2,h*Math.min(1,u1*2)),RED,4)}{u1>0.5?ln(g(2,h),g(2-2*(u1-0.5)*2,h),GRAY,1.6,1,"5 4"):null}{u1>0.98?<g>{dot(g(2,h),RED,6)}{mt(g(-2.2,h+0.2).at(0),g(-2.2,h+0.2).at(1),"about 1.4",{size:14,color:RED,bold:true,anchor:"end"})}</g>:null}</g>:null}
{p>1?<g opacity={fade(p,2)}>{dot(g(0,2),AX,5)}{ln(g(0,2),g(5*Math.min(1,u2*2),2),ORANGE,2,1,"6 4")}{u2>0.5?ln(g(5,2),g(5,2-2*(u2-0.5)*2),BLUE,4):null}{u2>0.98?<g>{dot(g(5,2),ORANGE,6)}{dot(g(5,0),BLUE,6)}</g>:null}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(40,Y0+275,"*f*(2) ≈ 1.4",{size:18,anchor:"start",bold:true,color:RED})}{mt(220,Y0+275,"*f*^−1^(2) = 5",{size:18,anchor:"start",bold:true,color:BLUE})}{mt(400,Y0+275,"check:  *f*(5) = 2",{size:18,anchor:"start",bold:true})}</g>:null}
</g>)}`,
};
