const XY=require('../xy.js');
module.exports = {
  id: 'u10l12_fill', body: 300,
  caps: [
    '$f(x)~=~(x^2^ − x − 6)/(x − 3)$. At $x~=~3$ the bottom is $0$, so $f(3)$ has no value: a hole in the line.',
    'From the left: $x~=~2.9$ gives $4.9$, and $x~=~2.99$ gives $4.99$. The heights close in on $5$.',
    'From the right: $x~=~3.1$ gives $5.1$, and $x~=~3.01$ gives $5.01$. Also closing in on $5$, so the limit is $5$.',
    'Factoring finds the $5$ without a table: $(x − 3)(x + 2)/(x − 3)~=~x + 2$ for every $x$ except $3$, and $3 + 2~=~5$.',
    'Fill the hole with the limit: define $f(3)~=~5$. Now the limit equals the value, and f is continuous at $3$.',
  ],
  consts: XY(70,"Y0+262",34,-1,5,-1,7)+`
function hole(P){return(<circle cx={P.at(0)}cy={P.at(1)}r="6"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}
function f2(x){return x.toFixed(x>3.05||2.95>x?1:2)}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2);const xl=3-0.9*Math.pow(10,-1.5*u1),xr=3+0.9*Math.pow(10,-1.5*u2);const X=330;return(<g>{grid()}
{ln(g(-0.6,1.4),g(3,5),BLUE,3)}{ln(g(3,5),g(4.8,6.8),RED,3)}{p>3?<g opacity={fade(p,4)}>{dot(g(3,5),GREEN,7)}</g>:hole(g(3,5))}
{mt(g(3.6,4.3).at(0),g(3.6,4.3).at(1),"*y* = *x* + 2",{size:14,color:T2,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{1.001>p?dot(g(xl,xl+2),BLUE,6):null}{mt(X,Y0+30,"left:  *x* = "+xl.toFixed(3)+"  gives  "+(xl+2).toFixed(3),{size:16,anchor:"start",color:BLUE})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{2.001>p?dot(g(xr,xr+2),RED,6):null}{mt(X,Y0+58,"right:  *x* = "+xr.toFixed(3)+"  gives  "+(xr+2).toFixed(3),{size:16,anchor:"start",color:RED})}{mt(X,Y0+88,"both sides head for 5",{size:16,anchor:"start",bold:true})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(X,Y0+132,"(*x*^2^ − *x* − 6)/(*x* − 3)",{size:17,anchor:"start"})}{mt(X,Y0+160,"= (*x* − 3)(*x* + 2)/(*x* − 3)",{size:17,anchor:"start"})}{mt(X,Y0+188,"= *x* + 2   (*x* ≠ 3)",{size:17,anchor:"start"})}{mt(X,Y0+216,"at 3:  3 + 2 = 5",{size:17,anchor:"start",bold:true})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(X,Y0+256,"new value  *f*(3) = 5:  hole filled",{size:17,anchor:"start",bold:true,color:GREEN})}</g>:null}
</g>)}`,
};
