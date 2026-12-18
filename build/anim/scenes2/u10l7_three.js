const XY=require('../xy.js');
module.exports = {
  id: 'u10l7_three', body: 300,
  caps: [
    'One function, $f(x)~=~(x^2^ − 1)/(x^2^ − 3x + 2)$, at three inputs. The rule each time: substitute first, then let the result decide.',
    'At $x~=~0$: $(0 − 1)/(0 − 0 + 2)~=~−1/2$. A number, and the bottom is not $0$, so the limit at $0$ is $−½$.',
    'At $x~=~2$: $(4 − 1)/(4 − 6 + 2)~=~3/0$. A nonzero number over $0$: from the left the values dive, from the right they climb. No limit.',
    'At $x~=~1$: $(1 − 1)/(1 − 3 + 2)~=~0/0$. This settles nothing. It says: rewrite and substitute again.',
    'Both parts contain the factor $x − 1$. Cancel it: $(x + 1)/(x − 2)$. Substitute again: $(1 + 1)/(1 − 2)~=~2/(−1)~=~−2$, the height of the hole.',
  ],
  consts: XY(112,"Y0+150",26,-2,4,-5,5,{skipX:[2]})+`
function fv(x){return (x+1)/(x-2)}
function pth(a,b){let s="";for(let i=0;i<=60;i++){const x=a+(b-a)*i/60;s=s+(i?"L":"M")+g(x,fv(x)).at(0).toFixed(1)+" "+g(x,fv(x)).at(1).toFixed(1)}return s}
function hole(P){return(<circle cx={P.at(0)}cy={P.at(1)}r="5.5"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}
function inwin(y){return 5.2>y&&y>-5.2}`,
  scene: `function scene(p){const u2=seg(p,2),u4=seg(p,4);const d2=0.6*Math.pow(10,-2*u2);const xl=2-d2,xr=2+d2;const d4=0.8*Math.pow(10,-2*u4);const X=330;return(<g>{grid()}
{ln(g(2,-5.3),g(2,5.3),T2,1.5,1,"5 4")}{mt(g(2,0).at(0)+5,g(2,0).at(1)+16,"2",{size:12,color:T2,anchor:"start"})}
<path d={pth(-2,1.5238)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={pth(2.6977,4)}fill="none"stroke={AX}strokeWidth="2.5"/>{hole(g(1,-2))}
{mt(X,Y0+26,"*f*(*x*) = (*x*^2^ − 1) / (*x*^2^ − 3*x* + 2)",{size:17,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{dot(g(0,-0.5),GREEN,6)}{mt(X,Y0+64,"*x* = 0:   (0 − 1)/(0 − 0 + 2) = −½",{size:16,anchor:"start",color:GREEN})}{mt(X,Y0+86,"a number, so the limit is −½",{size:15,anchor:"start",color:T2})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{inwin(fv(xl))?dot(g(xl,fv(xl)),BLUE,6):null}{inwin(fv(xr))?dot(g(xr,fv(xr)),RED,6):null}{mt(X,Y0+124,"*x* = 2:   (4 − 1)/(4 − 6 + 2) = 3/0",{size:16,anchor:"start",color:ORANGE})}
{2.001>p?<g>{mt(X,Y0+148,"*x* = "+xl.toFixed(3)+"  gives  "+fv(xl).toFixed(1).replace("-","−"),{size:15,anchor:"start",color:BLUE})}{mt(X,Y0+170,"*x* = "+xr.toFixed(3)+"  gives  "+fv(xr).toFixed(1),{size:15,anchor:"start",color:RED})}</g>:<g>{mt(X,Y0+148,"nonzero over 0:  no limit",{size:15,anchor:"start",color:T2})}</g>}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(X,Y0+200,"*x* = 1:   (1 − 1)/(1 − 3 + 2) = 0/0",{size:16,anchor:"start",color:TX})}{mt(X,Y0+222,"settles nothing:  rewrite",{size:15,anchor:"start",color:T2})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{dot(g(1-d4,fv(1-d4)),BLUE,6)}{dot(g(1+d4,fv(1+d4)),RED,6)}{mt(X,Y0+254,"(*x* − 1)(*x* + 1) / ((*x* − 1)(*x* − 2))",{size:15,anchor:"start"})}{mt(X,Y0+280,"= (*x* + 1)/(*x* − 2),   2/(−1) = −2",{size:16,anchor:"start",bold:true,color:GREEN})}{mt(g(2.2,-2).at(0),g(2.2,-2).at(1)+5,"hole (1, −2)",{size:13,anchor:"start",color:GREEN})}</g>:null}
</g>)}`,
};
