const XY=require('../xy.js');
module.exports = {
  id: 'u10l9_jump', body: 300,
  caps: [
    'f(x)~=~x + 1 for $x~≤~1$, and $x^2^ − 3$ for $x > 1$. The two pieces come to $x~=~1$ but do not meet.',
    'From the left, use $x + 1$: the heights close in on $1 + 1~=~2$.',
    'From the right, use $x^2^ − 3$: the heights close in on $1 − 3~=~−2$. Two different numbers, so there is no two-sided limit: a jump.',
    'Now move the solid dot f(1) anywhere: down to the right piece, or in between. The sides still disagree, so it stays a jump. No single value can repair it.',
  ],
  consts: XY(90,"Y0+200",30,-1,3,-3,6,{step:1})+`
function pth(a,b){let s="";for(let i=0;i<=40;i++){const x=a+(b-a)*i/40;s=s+(i?"L":"M")+g(x,x*x-3).at(0).toFixed(1)+" "+g(x,x*x-3).at(1).toFixed(1)}return s}
function hole(P){return(<circle cx={P.at(0)}cy={P.at(1)}r="6"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3);const dl=0.9*Math.pow(10,-2*u1),dr=0.9*Math.pow(10,-2*u2);const xr=1+dr;const yv=0.5>u3?lerp(2,-2,u3*2):lerp(-2,0.5,(u3-0.5)*2);const X=300;return(<g>{grid()}
{ln(g(-1,0),g(1,2),AX,2.5)}<path d={pth(1,3)}fill="none"stroke={AX}strokeWidth="2.5"/>{hole(g(1,-2))}{p>2?hole(g(1,2)):null}{p>2?dot(g(1,yv),PURPLE,7):dot(g(1,2),AX,6)}
{mt(g(0.15,0.4).at(0),g(0.15,0.4).at(1),"*x* + 1",{size:14,color:T2,anchor:"start"})}{mt(g(2.2,1.5).at(0)+6,g(2.2,1.5).at(1),"*x*^2^ − 3",{size:14,color:T2,anchor:"start"})}
{p>0&&3.001>p?<g opacity={fade(p,1)}>{dot(g(1-dl,2-dl),BLUE,6)}{mt(X,Y0+30,"left:  *x* = "+(1-dl).toFixed(3)+"  gives  "+(2-dl).toFixed(3),{size:16,anchor:"start",color:BLUE})}{mt(X,Y0+56,"heads for 1 + 1 = 2",{size:16,anchor:"start",bold:true,color:BLUE})}</g>:null}
{p>1&&3.001>p?<g opacity={fade(p,2)}>{dot(g(xr,xr*xr-3),RED,6)}{mt(X,Y0+96,"right:  *x* = "+xr.toFixed(3)+"  gives  "+(xr*xr-3).toFixed(3).replace("-","−"),{size:16,anchor:"start",color:RED})}{mt(X,Y0+122,"heads for 1 − 3 = −2",{size:16,anchor:"start",bold:true,color:RED})}{mt(X,Y0+164,"2 and −2 differ:  jump",{size:18,anchor:"start",bold:true,color:ORANGE})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(X,Y0+206,"value  *f*(1) = "+yv.toFixed(2).replace("-","−"),{size:16,anchor:"start",color:PURPLE})}{mt(X,Y0+232,"the sides still say 2 and −2:  still a jump",{size:16,anchor:"start",color:PURPLE})}</g>:null}
</g>)}`,
};
