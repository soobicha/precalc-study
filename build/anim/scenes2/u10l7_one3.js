const XY=require('../xy.js');
module.exports = {
  id: 'u10l7_one3', body: 300,
  caps: [
    'One expression, $(x^2^ − x − 6)/(x^2^ − 9)$, can land in a different case at each point. Always substitute the actual number.',
    'At $x~=~0$: $(0 − 0 − 6)/(0 − 9)~=~(−6)/(−9)~=~2/3$. A number, so the limit is $2/3$.',
    'At $x~=~−3$, keep the parentheses: $(−3)^2^~=~9$ and $−(−3)~=~+3$, so the top is $9~+~3~−~6~=~6$. The bottom is $9~−~9~=~0$. $6/0$: no limit.',
    'At $x~=~3$: $(9 − 3 − 6)/(9 − 9)~=~0/0$. Factor: $(x~−~3)(x~+~2)$ over $(x~−~3)(x~+~3)$. Cancel to get $(x~+~2)/(x~+~3)$, and substitute: $5/6$.',
  ],
  consts: XY(160,"Y0+180",22,-6,4,-5,5,{skipX:[-4,-3,-2],skipY:[]})+`
function fv(x){return (x+2)/(x+3)}
function pth(a,b){let s="";for(let i=0;i<=60;i++){const x=a+(b-a)*i/60;s=s+(i?"L":"M")+g(x,fv(x)).at(0).toFixed(1)+" "+g(x,fv(x)).at(1).toFixed(1)}return s}
function hole(P){return(<circle cx={P.at(0)}cy={P.at(1)}r="5.5"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}`,
  scene: `function scene(p){const X=330;return(<g>{grid()}
{ln(g(-3,-5.3),g(-3,5.3),T2,1.5,1,"5 4")}{mt(g(-3,0).at(0)-5,g(-3,0).at(1)+16,"−3",{size:12,color:T2,anchor:"end"})}
<path d={pth(-6,-3.2326)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={pth(-2.8413,4)}fill="none"stroke={AX}strokeWidth="2.5"/>{hole(g(3,5/6))}
{mt(X,Y0+26,"(*x*^2^ − *x* − 6) / (*x*^2^ − 9)",{size:18,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{dot(g(0,2/3),GREEN,6)}{mt(X,Y0+64,"*x* = 0:   (−6)/(−9) = 2/3",{size:16,anchor:"start",color:GREEN})}{mt(X,Y0+86,"a number: the limit",{size:15,anchor:"start",color:T2})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(X,Y0+124,"*x* = −3:   (−3)^2^ = 9,   −(−3) = +3",{size:16,anchor:"start",color:ORANGE})}{mt(X,Y0+148,"(9 + 3 − 6)/(9 − 9) = 6/0",{size:16,anchor:"start",color:ORANGE})}{mt(X,Y0+170,"nonzero over 0:  no limit",{size:15,anchor:"start",color:T2})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(X,Y0+206,"*x* = 3:   (9 − 3 − 6)/(9 − 9) = 0/0",{size:16,anchor:"start"})}{mt(X,Y0+232,"(*x* − 3)(*x* + 2) / ((*x* − 3)(*x* + 3))",{size:15,anchor:"start"})}{mt(X,Y0+258,"= (*x* + 2)/(*x* + 3),   5/6",{size:16,anchor:"start",bold:true,color:GREEN})}{mt(g(3,5/6).at(0)-8,g(3,5/6).at(1)-12,"hole",{size:13,anchor:"end",color:GREEN})}</g>:null}
</g>)}`,
};
