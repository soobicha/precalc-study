const XY=require('../xy.js');
module.exports = {
  id: 'u10l12_factor', body: 300,
  caps: [
    '$f(x)~=~(4x^2^ + 4x − 8)/(x^2^ − 1)$. Substitute $1$: $(4 + 4 − 8)/(1 − 1)~=~0/0$. That means more work, not “the answer is $0$”.',
    'Factor. Top: pull out the common $4$ first, $4(x^2^ + x − 2)~=~4(x + 2)(x − 1)$. Bottom: $x^2^ − 1~=~(x + 1)(x − 1)$.',
    'The factor $(x − 1)$ multiplies the whole top and the whole bottom, so it cancels: $f(x)~=~4(x + 2)/(x + 1)$ for $x~≠~1$. Substitute: $4(3)/2~=~12/2~=~6$. Set $f(1)~=~6$.',
    'At $x~=~−1$ the bottom $x + 1$ survives the cancelling. The top is $4(−1 + 2)~=~4$, and $4$ over a number near $0$ blows up: an asymptote, which no value can fix.',
  ],
  consts: XY(110,"Y0+252",20,-4,4,-2,10,{step:2,skipX:[-2,2],skipY:[6,10,-2]})+`
function fv(x){return 4*(x+2)/(x+1)}
function pth(a,b){let s="";for(let i=0;i<=60;i++){const x=a+(b-a)*i/60;s=s+(i?"L":"M")+g(x,fv(x)).at(0).toFixed(1)+" "+g(x,fv(x)).at(1).toFixed(1)}return s}
function hole(P){return(<circle cx={P.at(0)}cy={P.at(1)}r="6"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}`,
  scene: `function scene(p){const X=300;const u3=seg(p,3);const xa=-1+0.6*Math.pow(10,-1.2*u3);return(<g>{grid()}
<path d={pth(-4,-1.625)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={pth(-0.375,4)}fill="none"stroke={AX}strokeWidth="2.5"/>{ln(g(-1,-2.4),g(-1,-0.6),T2,1.5,1,"5 4")}{ln(g(-1,0.5),g(-1,10.4),T2,1.5,1,"5 4")}
{p>2?<g opacity={fade(p,3)}>{dot(g(1,6),GREEN,7)}{mt(g(1,6).at(0)+10,g(1,6).at(1)-8,"(1, 6)",{size:14,anchor:"start",color:GREEN})}</g>:hole(g(1,6))}
{mt(X,Y0+28,"at 1:  (4 + 4 − 8)/(1 − 1) = 0/0",{size:16,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{mt(X,Y0+64,"top:  4(*x*^2^ + *x* − 2) = 4(*x* + 2)(*x* − 1)",{size:16,anchor:"start"})}{mt(X,Y0+90,"bottom:  *x*^2^ − 1 = (*x* + 1)(*x* − 1)",{size:16,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(X,Y0+126,"cancel (*x* − 1):   4(*x* + 2)/(*x* + 1)",{size:16,anchor:"start",color:PURPLE})}{mt(X,Y0+152,"at 1:  4(3)/2 = 12/2 = 6",{size:16,anchor:"start",bold:true,color:GREEN})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{3.001>p&&0.98>u3&&10.4>fv(xa)?dot(g(xa,fv(xa)),ORANGE,6):null}{mt(X,Y0+190,"at −1:  top 4,  bottom heads for 0",{size:16,anchor:"start",color:ORANGE})}{mt(X,Y0+216,"*x* = "+xa.toFixed(3).replace("-","−")+"  gives  "+fv(xa).toFixed(1),{size:16,anchor:"start",color:ORANGE})}{mt(X,Y0+246,"asymptote at −1:  cannot be removed",{size:16,anchor:"start",bold:true,color:ORANGE})}</g>:null}
</g>)}`,
};
