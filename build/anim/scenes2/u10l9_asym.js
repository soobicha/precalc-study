const XY=require('../xy.js');
module.exports = {
  id: 'u10l9_asym', body: 300,
  caps: [
    '$y~=~1/(x − 2)^2^$. Near $x~=~2$ the bottom is a tiny positive number, so the graph runs up along the dashed vertical asymptote on both sides.',
    'Walk in from both sides: $x~=~2.1$ gives $1/0.01~=~100$, and $x~=~2.01$ gives $10000$. No number is being approached, so neither one-sided limit exists.',
    'The sides need not go the same way. For $1/(x − 2)$ the left side falls without bound and the right side rises. Still asymptotic.',
    'One side is enough. Here $x + 2$ for $x~≤~0$ heads for $2$ from the left, but $1/x$ blows up on the right. Asymptotic at $0$.',
  ],
  consts: XY(112,"Y0+150",26,-2,5,-5,5,{skipX:[2],skipY:[2]})+`
function fv(k,x){return k===0?1/((x-2)*(x-2)):k===1?1/(x-2):1/x}
function pth(k,a,b){let s="";for(let i=0;i<=60;i++){const x=a+(b-a)*i/60;s=s+(i?"L":"M")+g(x,fv(k,x)).at(0).toFixed(1)+" "+g(x,fv(k,x)).at(1).toFixed(1)}return s}
function inw(y){return 5.3>y&&y>-5.3}
function big(v){return Math.abs(v)>=1000?v.toFixed(0):v.toFixed(2)}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3);const d1=0.5*Math.pow(10,-1.6*u1),d2=0.5*Math.pow(10,-1.6*u2),d3=0.8*Math.pow(10,-1.6*u3);const X=330;return(<g>{grid()}
{2.001>p?<g>{ln(g(2,-5.3),g(2,5.3),T2,1.5,1,"5 4")}{mt(g(2,0).at(0)+5,g(2,0).at(1)+16,"2",{size:12,color:T2,anchor:"start"})}</g>:null}
{1.001>p?<g><path d={pth(0,-2,1.5656)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={pth(0,2.4344,5)}fill="none"stroke={AX}strokeWidth="2.5"/>{mt(X,Y0+30,"*y* = 1/(*x* − 2)^2^",{size:18,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{inw(fv(0,2-d1))?dot(g(2-d1,fv(0,2-d1)),BLUE,6):null}{inw(fv(0,2+d1))?dot(g(2+d1,fv(0,2+d1)),RED,6):null}{mt(X,Y0+70,"*x* = "+(2-d1).toFixed(3)+"  gives  "+big(fv(0,2-d1)),{size:16,anchor:"start",color:BLUE})}{mt(X,Y0+96,"*x* = "+(2+d1).toFixed(3)+"  gives  "+big(fv(0,2+d1)),{size:16,anchor:"start",color:RED})}{mt(X,Y0+130,"both sides climb without bound",{size:16,anchor:"start",bold:true})}</g>:null}</g>:null}
{p>1&&2.001>p?<g opacity={fade(p,2)}><path d={pth(1,-2,1.8113)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={pth(1,2.1887,5)}fill="none"stroke={AX}strokeWidth="2.5"/>{mt(X,Y0+30,"*y* = 1/(*x* − 2)",{size:18,anchor:"start"})}
{inw(fv(1,2-d2))?dot(g(2-d2,fv(1,2-d2)),BLUE,6):null}{inw(fv(1,2+d2))?dot(g(2+d2,fv(1,2+d2)),RED,6):null}{mt(X,Y0+70,"*x* = "+(2-d2).toFixed(3)+"  gives  "+big(fv(1,2-d2)).replace("-","−"),{size:16,anchor:"start",color:BLUE})}{mt(X,Y0+96,"*x* = "+(2+d2).toFixed(3)+"  gives  "+big(fv(1,2+d2)),{size:16,anchor:"start",color:RED})}{mt(X,Y0+130,"left falls, right climbs:  asymptotic",{size:16,anchor:"start",bold:true})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{ln(g(0,-5.3),g(0,5.3),ORANGE,1.5,1,"5 4")}{ln(g(-2,0),g(0,2),AX,2.5)}{dot(g(0,2),AX,6)}<path d={pth(2,0.1887,5)}fill="none"stroke={AX}strokeWidth="2.5"/>
{dot(g(-d3,2-d3),BLUE,6)}{inw(fv(2,d3))?dot(g(d3,fv(2,d3)),RED,6):null}{mt(X,Y0+30,"*x* + 2  for  *x* ≤ 0,    1/*x*  for  *x* > 0",{size:16,anchor:"start"})}
{mt(X,Y0+70,"left:  heads for 0 + 2 = 2",{size:16,anchor:"start",color:BLUE})}{mt(X,Y0+96,"right:  *x* = "+d3.toFixed(3)+"  gives  "+big(fv(2,d3)),{size:16,anchor:"start",color:RED})}{mt(X,Y0+130,"one unbounded side:  asymptotic at 0",{size:16,anchor:"start",bold:true,color:ORANGE})}</g>:null}
</g>)}`,
};
