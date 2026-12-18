const XY=require('../xy.js');
module.exports = {
  id: 'u10l9_remov', body: 300,
  caps: [
    '$f(x)~=~(x^2^ − 1)/(x − 1)$. For $x~≠~1$ it equals $x + 1$, because $x^2^~−~1~=~(x~−~1)(x~+~1)$. So the graph is a line with one point missing.',
    'From both sides the heights close in on $1 + 1~=~2$. Both one-sided limits are $2$, so the two-sided limit is $2$.',
    'But at $x~=~1$ the formula gives $0/0$, so f(1) is undefined. There is no solid dot, only the open circle. Requirement 1 fails.',
    'Second version: $g(x)~=~x + 1$ for $x~≠~1$, and $g(1)~=~5$. The limit is still $2$, but the dot floats at $5$. Requirement 3 fails.',
    'Move that one dot down to $2$ and the graph is whole again. Changing a single value repairs it, which is why this type is called removable.',
  ],
  consts: XY(96,"Y0+236",36,-1,3,-1,6,{step:1})+`
function hole(P){return(<circle cx={P.at(0)}cy={P.at(1)}r="6"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}`,
  scene: `function scene(p){const u1=seg(p,1),u4=seg(p,4);const d=0.9*Math.pow(10,-2*u1);const dy=lerp(5,2,u4);const X=300;return(<g>{grid()}
{ln(g(-1,0),g(3,4),AX,2.5)}{p>4-0.02?null:hole(g(1,2))}
{p>0&&2.001>p?<g opacity={fade(p,1)}>{1.001>p?<g>{dot(g(1-d,2-d),BLUE,6)}{dot(g(1+d,2+d),RED,6)}</g>:null}{mt(X,Y0+30,"left:  *x* = "+(1-d).toFixed(3)+"  gives  "+(2-d).toFixed(3),{size:16,anchor:"start",color:BLUE})}{mt(X,Y0+56,"right:  *x* = "+(1+d).toFixed(3)+"  gives  "+(2+d).toFixed(3),{size:16,anchor:"start",color:RED})}{mt(X,Y0+86,"both sides head for 2:  limit 2",{size:16,anchor:"start",bold:true,color:GREEN})}</g>:null}
{p>1&&2.001>p?<g opacity={fade(p,2)}>{mt(X,Y0+130,"*f*(1) = (1 − 1)/(1 − 1) = 0/0",{size:17,anchor:"start",color:ORANGE})}{mt(X,Y0+156,"undefined:  no solid dot",{size:16,anchor:"start",color:ORANGE})}{mt(g(1,2).at(0)+12,g(1,2).at(1)+20,"no value here",{size:13,anchor:"start",color:ORANGE})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{dot(g(1,dy),PURPLE,7)}{mt(g(1,dy).at(0)+12,g(1,dy).at(1)+5,"*g*(1) = "+dy.toFixed(2),{size:14,anchor:"start",color:PURPLE})}
{mt(X,Y0+30,"*g*(*x*) = *x* + 1  for  *x* ≠ 1,   *g*(1) = 5",{size:16,anchor:"start"})}{mt(X,Y0+62,"limit at 1:  2",{size:16,anchor:"start",color:GREEN})}{mt(X,Y0+88,"value at 1:  "+dy.toFixed(2),{size:16,anchor:"start",color:PURPLE})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(X,Y0+140,"move one value:  *g*(1) = 2",{size:17,anchor:"start",bold:true,color:GREEN})}{mt(X,Y0+166,"limit = value:  continuous",{size:16,anchor:"start",color:GREEN})}{mt(X,Y0+200,"removable discontinuity",{size:18,anchor:"start",bold:true})}</g>:null}
</g>)}`,
};
