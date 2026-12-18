const XY=require('../xy.js');
module.exports = {
  id: 'u10l10_checks', body: 300,
  caps: [
    'f(x)~=~x + 4 for $x~<~−1$ (blue), and $2x^2^ + 1$ for $x~≥~−1$ (red). Is f continuous at $x~=~−1$? Run the three checks.',
    'Check 1, a value. The line whose condition includes $−1$ is $x~≥~−1$, so $f(−1)~=~2(−1)^2^ + 1~=~2 + 1~=~3$. Careful: $(−1)^2^~=~1$, not $−1$.',
    'Check 2, the left side. Inputs just below $−1$ use $x + 4$: $x~=~−1.1$ gives $2.9$, and the heights close in on $(−1) + 4~=~3$.',
    'Check 2, the right side. Inputs just above $−1$ use $2x^2^ + 1$: the heights close in on $2(−1)^2^ + 1~=~3$. Both sides say $3$, so the limit is $3$.',
    'Check 3, a match. Limit $3$ and value $3$ are the same number. All three pass, so f is continuous at $−1$.',
  ],
  consts: XY(184,"Y0+250",34,-4,2,-1,6,{skipX:[-1],skipY:[1]})+`
function rp(a,b){let s="";for(let i=0;i<=40;i++){const x=a+(b-a)*i/40;s=s+(i?"L":"M")+g(x,2*x*x+1).at(0).toFixed(1)+" "+g(x,2*x*x+1).at(1).toFixed(1)}return s}`,
  scene: `function scene(p){const u2=seg(p,2),u3=seg(p,3);const dl=0.9*Math.pow(10,-2*u2),dr=0.9*Math.pow(10,-2*u3);const xl=-1-dl,xr=-1+dr;const X=330;return(<g>{grid()}
{ln(g(-4,0),g(-1,3),BLUE,3)}<path d={rp(-1,1.58)}fill="none"stroke={RED}strokeWidth="3"/>
{mt(g(-2.92,2.3).at(0),g(-2.92,2.3).at(1),"*x* + 4",{size:13,color:BLUE,anchor:"start"})}{mt(g(1.6,2.2).at(0),g(1.6,2.2).at(1),"2*x*^2^ + 1",{size:14,color:RED,anchor:"start"})}
{mt(g(-1,0).at(0),g(-1,0).at(1)+16,"−1",{size:12,color:T2})}
{p>0?<g opacity={fade(p,1)}>{dot(g(-1,3),AX,6)}{mt(X,Y0+30,"1. value:  *f*(−1) = 2(−1)^2^ + 1 = 3",{size:16,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{2.001>p?dot(g(xl,xl+4),BLUE,6):null}{mt(X,Y0+70,"2. left:  *x* = "+xl.toFixed(3).replace("-","−")+"  gives  "+(xl+4).toFixed(3),{size:16,anchor:"start",color:BLUE})}{mt(X+22,Y0+96,"heads for (−1) + 4 = 3",{size:16,anchor:"start",bold:true,color:BLUE})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{3.001>p?dot(g(xr,2*xr*xr+1),RED,6):null}{mt(X+22,Y0+130,"right:  *x* = "+xr.toFixed(3).replace("-","−")+"  gives  "+(2*xr*xr+1).toFixed(3),{size:16,anchor:"start",color:RED})}{mt(X+22,Y0+156,"heads for 2(−1)^2^ + 1 = 3",{size:16,anchor:"start",bold:true,color:RED})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(X,Y0+196,"3. match:  limit 3,  value 3",{size:16,anchor:"start"})}{mt(X,Y0+234,"all three pass:  continuous at −1",{size:18,anchor:"start",bold:true,color:GREEN})}</g>:null}
</g>)}`,
};
