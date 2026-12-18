const XY=require('../xy.js');
module.exports = {
  id: 'u10l10_logs', body: 300,
  caps: [
    'g(x)~=~ln(2x) for $0~<~x~<~2$ (blue), and $(3 − x)~ln~4$ for $x~≥~2$ (red). Here $ln~4$ is just a number, about $1.386$, so the red piece is a straight line.',
    'Left side, first line: $x~=~1.9$ gives $ln~3.8~≈~1.335$, and the heights close in on $ln(2~·~2)~=~ln~4$.',
    'Right side, second line: $(3 − 2)~ln~4~=~1~·~ln~4~=~ln~4$. Not $3~ln~4 − 2$: the x multiplies $ln~4$ too. The value $g(2)$ comes from this line as well: $ln~4$. All three agree, so g is continuous at $2$.',
    'Now k(x)~=~ln~x for $0~<~x~≤~3$, and $(x − 1)~ln~x$ for $x~>~3$. From the left, $ln~3~≈~1.10$. From the right, $(3 − 1)~ln~3~=~2~ln~3~=~ln~9~≈~2.20$.',
    'The value $k(3)~=~ln~3$ comes from the first line and matches the left side, but that does not help: the two sides disagree, so there is no limit and k is not continuous at $3$.',
  ],
  consts: XY(56,"Y0+174",36,0,5,-3,4,{skipX:[3]})+`
function fv(k,x){return k===0?Math.log(2*x):k===1?(3-x)*Math.log(4):k===2?Math.log(x):(x-1)*Math.log(x)}
function pth(k,a,b){let s="";for(let i=0;i<=50;i++){const x=a+(b-a)*i/50;s=s+(i?"L":"M")+g(x,fv(k,x)).at(0).toFixed(1)+" "+g(x,fv(k,x)).at(1).toFixed(1)}return s}
function hole(P){return(<circle cx={P.at(0)}cy={P.at(1)}r="6"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3);const dl=0.9*Math.pow(10,-2*u1),dr=0.9*Math.pow(10,-2*u2),d3=0.9*Math.pow(10,-2*u3);const X=300;const A=2.001>p;return(<g>{grid()}
{A?<g><path d={pth(0,0.025,2)}fill="none"stroke={BLUE}strokeWidth="3"/><path d={pth(1,2,5)}fill="none"stroke={RED}strokeWidth="3"/>
{mt(g(0.55,-1.2).at(0),g(0.55,-1.2).at(1),"ln(2*x*)",{size:14,color:BLUE,anchor:"start"})}{mt(g(3.5,1.2).at(0),g(3.5,1.2).at(1),"(3 − *x*) ln 4",{size:14,color:RED,anchor:"start"})}
{mt(X,Y0+30,"*g* at *x* = 2",{size:18,anchor:"start",bold:true})}
{p>0?<g opacity={fade(p,1)}>{1.001>p?dot(g(2-dl,fv(0,2-dl)),BLUE,6):null}{mt(X,Y0+70,"left:  *x* = "+(2-dl).toFixed(3)+"  gives  "+fv(0,2-dl).toFixed(3),{size:16,anchor:"start",color:BLUE})}{mt(X,Y0+96,"heads for ln(2 · 2) = ln 4 ≈ 1.386",{size:16,anchor:"start",bold:true,color:BLUE})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{1.999>p?dot(g(2+dr,fv(1,2+dr)),RED,6):null}{dot(g(2,Math.log(4)),AX,6)}{mt(X,Y0+130,"right:  (3 − 2) ln 4 = 1 · ln 4 = ln 4",{size:16,anchor:"start",color:RED})}{mt(X,Y0+156,"value:  *g*(2) = ln 4",{size:16,anchor:"start"})}{mt(X,Y0+196,"all three agree:  continuous at 2",{size:18,anchor:"start",bold:true,color:GREEN})}</g>:null}</g>:null}
{p>2?<g opacity={fade(p,3)}><path d={pth(2,0.05,3)}fill="none"stroke={BLUE}strokeWidth="3"/><path d={pth(3,3,3.9)}fill="none"stroke={RED}strokeWidth="3"/>{hole(g(3,2*Math.log(3)))}{dot(g(3,Math.log(3)),AX,6)}
{mt(g(1.2,-1.2).at(0),g(1.2,-1.2).at(1),"ln *x*",{size:14,color:BLUE,anchor:"start"})}{mt(g(4,3.2).at(0),g(4,3.2).at(1),"(*x* − 1) ln *x*",{size:14,color:RED,anchor:"start"})}
{mt(X,Y0+30,"*k* at *x* = 3",{size:18,anchor:"start",bold:true})}
{0.98>u3?<g>{dot(g(3-d3,fv(2,3-d3)),BLUE,6)}{dot(g(3+d3,fv(3,3+d3)),RED,6)}</g>:null}
{mt(X,Y0+70,"left:  ln 3 ≈ 1.10",{size:16,anchor:"start",color:BLUE})}{mt(X,Y0+96,"right:  (3 − 1) ln 3 = 2 ln 3 = ln 9 ≈ 2.20",{size:16,anchor:"start",color:RED})}
{p>3?<g opacity={fade(p,4)}>{mt(X,Y0+136,"value:  *k*(3) = ln 3  (first line)",{size:16,anchor:"start"})}{mt(X,Y0+176,"1.10 and 2.20 differ:",{size:18,anchor:"start",bold:true,color:ORANGE})}{mt(X,Y0+202,"no limit, not continuous at 3",{size:18,anchor:"start",bold:true,color:ORANGE})}</g>:null}</g>:null}
</g>)}`,
};
