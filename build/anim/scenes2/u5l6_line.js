const XY=require('../xy.js');
module.exports = {
  id: 'u5l6_line', iv: true, body: 336,
  consts: XY(600,"Y0+130",22,-4,6,-5,4,{step:2,skipX:[-4,-2,2,4,6],skipY:[-2,2,-4]}),
  caps: [
    'The falling asymptote has slope $−1/2$ and passes through the center $(1,~−1)$. Point-slope form gives $y + 1 = −(1/2)(x − 1)$.',
    'The $−1/2$ multiplies *both* terms in the bracket: $−(1/2) · x = −(1/2)x$, and $−(1/2) · (−1) = +1/2$.',
    'So $y + 1 = −(1/2)x + 1/2$. Subtract $1$ from both sides: $y = −(1/2)x − 1/2$.',
    'Check with the center: at $x = 1$, $−1/2 − 1/2 = −1$. The line passes through $(1,~−1)$, as it must.',
    'The usual slip changes only one sign: $y = −(1/2)x − 3/2$. At $x = 1$ it gives $−2$, not $−1$, so it misses the center.',
  ],
  scene: `function br(){let d="";for(let s=-1;s<=1;s+=2){let first=true;for(let i=0;i<=60;i++){const t=-1.6+3.2*i/60;const x=1+s*4*Math.cosh(t),y=-1+2*Math.sinh(t);if(y>4.3||-5.3>y||x>6.3||-4.3>x){first=true}else{const P=g(x,y);d+=(first?" M ":" L ")+P.at(0).toFixed(1)+" "+P.at(1).toFixed(1);first=false}}}return d}
function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const C=g(1,-1);const L=30;
return(<g>
{grid()}
<path d={br()}fill="none"stroke={PURPLE}strokeWidth="2.5"opacity="0.35"/>
{p>2?<g opacity={f3}>{ln(g(-4.2,1.6),g(6.2,-3.6),BLUE,3.5)}</g>:null}
{p>3?<g opacity={f4}>{ln(g(-4.2,0.6),g(6.2,-4.6),RED,3,1,"8 6")}{dot(g(1,-2),RED,6)}{mt(g(1,-2).at(0),g(1,-2).at(1)+26,"(1, −2)",{size:15,bold:true,color:RED})}</g>:null}
{dot(C,TX,6)}{mt(C.at(0)+12,C.at(1)-6,"(1, −1)",{size:15,bold:true,anchor:"start"})}
{mt(L,Y0+40,"*y* + 1 = −(1/2)(*x* − 1)",{size:22,anchor:"start"})}
{p>0?<g opacity={f1}>{mt(L,Y0+86,"−(1/2) · *x* = −(1/2)*x*",{size:19,color:RED,anchor:"start"})}{mt(L,Y0+118,"−(1/2) · (−1) = +1/2",{size:19,bold:true,color:RED,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{mt(L,Y0+162,"*y* + 1 = −(1/2)*x* + 1/2",{size:21,anchor:"start"})}{mt(L,Y0+200,"*y* = −(1/2)*x* − 1/2",{size:22,bold:true,color:BLUE,anchor:"start"})}{mt(275,Y0+200,"(subtract 1)",{size:15,color:T2,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(L,Y0+240,"check *x* = 1:  −1/2 − 1/2 = −1, the center",{size:17,color:GREEN,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}><rect x="22"y={Y0+260}width="460"height="64"rx="6"fill={RED}opacity="0.08"/>{mt(34,Y0+286,"not  *y* = −(1/2)*x* − 3/2",{size:19,bold:true,color:RED,anchor:"start"})}{mt(34,Y0+313,"at *x* = 1 it gives −2: it misses the center",{size:16,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
