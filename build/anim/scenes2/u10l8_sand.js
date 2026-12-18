const XY=require('../xy.js');
module.exports = {
  id: 'u10l8_sand', body: 300,
  caps: [
    'Example A: $−x^2^~+~4x~≤~g(x)~≤~x^2^~−~4x~+~8$ near $2$. We never learn the formula for g. It wiggles somewhere between the dashed bounds.',
    'Walk toward $2$ from the left. The two bounds close in on each other, and g is stuck in the gap between them.',
    'From the right, the same. At $2$: $−(2^2^)~+~8~=~−4~+~8~=~4$ and $4~−~8~+~8~=~4$. Watch the sign: $−x^2^$ means $−(x^2^)$.',
    'Both bounds head for $4$, so g has no room left. The limit of g as $x$ approaches $2$ is $4$.',
    'Example C, at $x~=~3$: the bounds give $−9~+~12~=~3$ and $9~−~12~+~8~=~5$. They differ, so the squeeze says nothing at $3$.',
  ],
  consts: XY(60,"Y0+280",32,0,4,0,8,{step:2})+`
function lo(x){return -x*x+4*x}function hi(x){return x*x-4*x+8}function gg(x){return 4+0.85*(x-2)*(x-2)*Math.sin(9*x)}
function pth(k,a,b){let s="";for(let i=0;i<=120;i++){const x=a+(b-a)*i/120;const y=k===0?lo(x):k===1?hi(x):gg(x);s=s+(i?"L":"M")+g(x,y).at(0).toFixed(1)+" "+g(x,y).at(1).toFixed(1)}return s}
function trio(x,c){return(<g>{ln(g(x,lo(x)),g(x,hi(x)),c,5,0.35)}{dot(g(x,lo(x)),c,5)}{dot(g(x,hi(x)),c,5)}{dot(g(x,gg(x)),GREEN,6)}</g>)}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2);const dl=1.2*Math.pow(10,-1.6*u1),dr=1.2*Math.pow(10,-1.6*u2);const xl=2-dl,xr=2+dr;const X=290;return(<g>{grid()}
<path d={pth(0,0.05,3.95)}fill="none"stroke={BLUE}strokeWidth="2.2"strokeDasharray="7 5"/><path d={pth(1,0.05,3.95)}fill="none"stroke={RED}strokeWidth="2.2"strokeDasharray="7 5"/><path d={pth(2,0.3,3.7)}fill="none"stroke={GREEN}strokeWidth="2.4"/>
{mt(X,Y0+26,"upper  *x*^2^ − 4*x* + 8",{size:16,anchor:"start",color:RED})}{mt(X+230,Y0+26,"lower  −*x*^2^ + 4*x*",{size:16,anchor:"start",color:BLUE})}{mt(X,Y0+52,"*g* is the solid green curve",{size:15,anchor:"start",color:GREEN})}
{p>0&&3.001>p?<g opacity={fade(p,1)}>{trio(xl,BLUE)}{mt(X,Y0+92,"*x* = "+xl.toFixed(3)+":   "+lo(xl).toFixed(3)+"  ≤  *g*  ≤  "+hi(xl).toFixed(3),{size:16,anchor:"start",color:BLUE})}</g>:null}
{p>1&&3.001>p?<g opacity={fade(p,2)}>{trio(xr,RED)}{mt(X,Y0+120,"*x* = "+xr.toFixed(3)+":   "+lo(xr).toFixed(3)+"  ≤  *g*  ≤  "+hi(xr).toFixed(3),{size:16,anchor:"start",color:RED})}{mt(X,Y0+156,"at 2:   −(2^2^) + 8 = 4   and   4 − 8 + 8 = 4",{size:16,anchor:"start"})}</g>:null}
{p>2&&3.001>p?<g opacity={fade(p,3)}>{mt(X,Y0+200,"both bounds head for 4",{size:17,anchor:"start",bold:true,color:GREEN})}{mt(X,Y0+226,"so  *g*(*x*)  heads for 4 as well",{size:17,anchor:"start",bold:true,color:GREEN})}{mt(g(2,2.6).at(0),g(2,2.6).at(1),"(2, 4)",{size:14,color:GREEN,bold:true})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{ln(g(3,lo(3)),g(3,hi(3)),ORANGE,6,0.45)}{dot(g(3,3),BLUE,6)}{dot(g(3,5),RED,6)}{mt(g(3,5).at(0)-10,g(3,5).at(1)+5,"5",{size:15,anchor:"end",color:RED,bold:true})}{mt(g(3,3).at(0)-10,g(3,3).at(1)+5,"3",{size:15,anchor:"end",color:BLUE,bold:true})}
{mt(X,Y0+100,"at *x* = 3:",{size:17,anchor:"start",color:ORANGE,bold:true})}{mt(X,Y0+128,"lower:  −9 + 12 = 3",{size:16,anchor:"start",color:BLUE})}{mt(X,Y0+154,"upper:  9 − 12 + 8 = 5",{size:16,anchor:"start",color:RED})}{mt(X,Y0+190,"3 and 5 differ:  no conclusion at 3",{size:17,anchor:"start",bold:true,color:ORANGE})}{mt(X,Y0+216,"the squeeze works only where the bounds meet",{size:15,anchor:"start",color:T2})}</g>:null}
</g>)}`,
};
