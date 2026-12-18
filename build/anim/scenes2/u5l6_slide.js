const XY=require('../xy.js');
module.exports = {
  id: 'u5l6_slide', iv: true, body: 340,
  consts: XY(540,"Y0+150",20,-8,9,-6,6,{step:2,skipX:[-4,-2,2,4,6],skipY:[-4,-2,2,4]}),
  caps: [
    'Sketch $(x − 1)²/16 − (y + 1)²/4 = 1$. The plan: find the center, work as if the center were the origin, then slide everything there.',
    'The center makes both brackets zero: $x − 1 = 0$ when $x = 1$, and $y + 1 = 0$ when $y = −1$. Center $(1,~−1)$: the signs flip.',
    'Drop the brackets: $x²/16 − y²/4 = 1$ at the origin. Box $4$ across and $2$ up, vertices $(±4,~0)$, asymptote slopes $±1/2$.',
    'Slide the whole picture $1$ right and $1$ down. The vertices land on $(5,~−1)$ and $(−3,~−1)$, and the asymptotes cross at the center.',
    'The foci slide too: $f\u2009² = 16 + 4 = 20$, so $f = 2√5 ≈ 4.47$ either side of the center. The center never enters $f$.',
  ],
  scene: `function br(cx,cy){let d="";for(let s=-1;s<=1;s+=2){let first=true;for(let i=0;i<=90;i++){const t=-1.9+3.8*i/90;const x=cx+s*4*Math.cosh(t),y=cy+2*Math.sinh(t);if(Math.abs(y)>6.3||x>9.3||-8.3>x){first=true}else{const P=g(x,y);d+=(first?" M ":" L ")+P.at(0).toFixed(1)+" "+P.at(1).toFixed(1);first=false}}}return d}
function xm(A,c){return<g>{ln([A.at(0)-5,A.at(1)-5],[A.at(0)+5,A.at(1)+5],c,3)}{ln([A.at(0)-5,A.at(1)+5],[A.at(0)+5,A.at(1)-5],c,3)}</g>}
function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const u=ease(p-2);const cx=u,cy=-u;const C=g(cx,cy);const B1=g(cx-4,cy+2),B2=g(cx+4,cy-2);const r5=2*Math.sqrt(5);
const asy=(sg)=>ln(g(-8.3,cy+sg*(-8.3-cx)/2),g(9.3,cy+sg*(9.3-cx)/2),GRAY,2,1,"2 5");
return(<g>
{grid()}
{p>1?<g opacity={f2}>
<rect x={B1.at(0)}y={B1.at(1)}width={B2.at(0)-B1.at(0)}height={B2.at(1)-B1.at(1)}fill={GREEN}fillOpacity="0.07"stroke={GREEN}strokeWidth="2"strokeDasharray="7 5"/>
{asy(1)}{asy(-1)}
<path d={br(cx,cy)}fill="none"stroke={p>2?BLUE:GRAY}strokeWidth="3"/>
{dot(g(cx+4,cy),TX,5)}{dot(g(cx-4,cy),TX,5)}{dot(C,TX,4)}</g>:null}
{p>2&&3.4>p?<g opacity={f3*(1-fade(p,3.6))}>{arr(g(0,0),g(1,-1),RED,3)}{arr(g(4,0),g(5,-1),RED,3)}{arr(g(-4,0),g(-3,-1),RED,3)}</g>:null}
{p>0?<g opacity={f1}>{dot(g(1,-1),RED,6)}</g>:null}
{p>3?<g opacity={f4}>{xm(g(1+r5,-1),ORANGE)}{xm(g(1-r5,-1),ORANGE)}</g>:null}
{mt(20,Y0+36,"(*x* − 1)²/16 − (*y* + 1)²/4 = 1",{size:20,anchor:"start"})}
{p>0?<g opacity={f1}>{mt(20,Y0+74,"*x* − 1 = 0 when *x* = 1",{size:17,anchor:"start"})}{mt(20,Y0+100,"*y* + 1 = 0 when *y* = −1",{size:17,anchor:"start"})}{mt(20,Y0+128,"center (1, −1)",{size:18,bold:true,color:RED,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{mt(20,Y0+166,"origin copy: *x*²/16 − *y*²/4 = 1",{size:17,color:T2,anchor:"start"})}{mt(20,Y0+192,"vertices (±4, 0), slopes ±1/2",{size:17,color:T2,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(20,Y0+230,"slide 1 right, 1 down:",{size:17,bold:true,color:BLUE,anchor:"start"})}{mt(20,Y0+256,"vertices (5, −1) and (−3, −1)",{size:17,color:BLUE,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{mt(20,Y0+294,"*f*\u2009² = 16 + 4 = 20,  *f* = 2√5 ≈ 4.47",{size:17,bold:true,color:ORANGE,anchor:"start"})}{mt(20,Y0+320,"foci (1 + 2√5, −1) and (1 − 2√5, −1)",{size:17,color:ORANGE,anchor:"start"})}</g>:null}
</g>)}`,
};
