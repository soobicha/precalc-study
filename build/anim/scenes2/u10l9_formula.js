const XY=require('../xy.js');
module.exports = {
  id: 'u10l9_formula', body: 300,
  caps: [
    'Classify the breaks of $(x^2^ − x − 2)/(x^2^ − 4)$. The bottom is $0$ at $x~=~2$ and at $x~=~−2$, so those are the only candidates. Factor top and bottom.',
    'At $x~=~2$, the factor $(x − 2)$ cancels, leaving $(x~+~1)/(x~+~2)$, which heads for $3/4$. The limit exists, but the original is undefined at $2$: removable.',
    'At $x~=~−2$, the bottom is still $0$ after cancelling, and the top is $−2~+~1~=~−1$, not $0$. Nonzero over $0$ means unbounded: asymptotic.',
    'Rule of thumb for fractions: a factor that cancels leaves a hole; a zero of the bottom that survives cancelling leaves an asymptote.',
  ],
  consts: XY(180,"Y0+150",24,-5,4,-5,5,{skipX:[-3,-2,-1]})+`
function fv(x){return (x+1)/(x+2)}
function pth(a,b){let s="";for(let i=0;i<=60;i++){const x=a+(b-a)*i/60;s=s+(i?"L":"M")+g(x,fv(x)).at(0).toFixed(1)+" "+g(x,fv(x)).at(1).toFixed(1)}return s}
function hole(P){return(<circle cx={P.at(0)}cy={P.at(1)}r="5.5"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}
function inw(y){return 5.3>y&&y>-5.3}
function big(v){return Math.abs(v)>=1000?v.toFixed(0):v.toFixed(3)}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2);const d1=0.9*Math.pow(10,-2*u1),d2=0.5*Math.pow(10,-1.6*u2);const X=330;return(<g>{grid()}
{ln(g(-2,-5.3),g(-2,5.3),T2,1.5,1,"5 4")}{mt(g(-2,0).at(0)-5,g(-2,0).at(1)+16,"−2",{size:12,color:T2,anchor:"end"})}
<path d={pth(-5,-2.2326)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={pth(-1.8413,4)}fill="none"stroke={AX}strokeWidth="2.5"/>{hole(g(2,0.75))}
{mt(X,Y0+26,"(*x*^2^ − *x* − 2)/(*x*^2^ − 4)",{size:17,anchor:"start"})}{mt(X,Y0+54,"= (*x* − 2)(*x* + 1) / ((*x* − 2)(*x* + 2))",{size:16,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{1.001>p?<g>{dot(g(2-d1,fv(2-d1)),BLUE,6)}{dot(g(2+d1,fv(2+d1)),RED,6)}</g>:null}{mt(X,Y0+94,"at 2:  (*x* + 1)/(*x* + 2) heads for 3/4",{size:16,anchor:"start",color:GREEN})}{mt(X,Y0+118,"original undefined at 2:  removable",{size:16,anchor:"start",bold:true,color:GREEN})}{mt(g(2,0.75).at(0)+8,g(2,0.75).at(1)-12,"hole",{size:13,anchor:"start",color:GREEN})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{3.001>p&&inw(fv(-2-d2))?dot(g(-2-d2,fv(-2-d2)),BLUE,6):null}{3.001>p&&inw(fv(-2+d2))?dot(g(-2+d2,fv(-2+d2)),RED,6):null}{mt(X,Y0+158,"at −2:  top −2 + 1 = −1,  bottom 0",{size:16,anchor:"start",color:ORANGE})}
{2.001>p?<g>{mt(X,Y0+182,"*x* = "+(-2-d2).toFixed(3).replace("-","−")+"  gives  "+big(fv(-2-d2)),{size:15,anchor:"start",color:BLUE})}{mt(X,Y0+204,"*x* = "+(-2+d2).toFixed(3).replace("-","−")+"  gives  "+big(fv(-2+d2)).replace("-","−"),{size:15,anchor:"start",color:RED})}</g>:null}{mt(X,Y0+232,"nonzero over 0:  asymptotic",{size:16,anchor:"start",bold:true,color:ORANGE})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(X,Y0+268,"cancels: hole.   survives: asymptote.",{size:17,anchor:"start",bold:true})}</g>:null}
</g>)}`,
};
