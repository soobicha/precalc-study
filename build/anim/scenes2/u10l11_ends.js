const XY=require('../xy.js');
module.exports = {
  id: 'u10l11_ends', body: 300,
  caps: [
    '$f(x)~=~½(x − 2)^2^ + 3$ for $x~≤~4$, and $x − 3$ for $x~>~4$. The curve ends at a solid dot $(4,~5)$; the line starts at an open circle $(4,~1)$.',
    'The interval $[2,~4]$ reaches $4$ only from the left. From the left, $f$ heads for $½(4 − 2)^2^ + 3~=~2 + 3~=~5$, and $f(4)~=~5$. A match.',
    'So f is continuous on $[2,~4]$: the pencil runs from $(2,~3)$ to the solid dot without lifting.',
    'The interval $[4,~6]$ reaches $4$ only from the right. From the right, $f$ heads for $4 − 3~=~1$, but $f(4)~=~5$. No match: not continuous on $[4,~6]$.',
  ],
  consts: XY(80,"Y0+260",36,0,7,-1,6,{skipX:[4]})+`
function fv(x){return 4>=x?0.5*(x-2)*(x-2)+3:x-3}
function pth(a,b){let s="";for(let i=0;i<=40;i++){const x=a+(b-a)*i/40;s=s+(i?"L":"M")+g(x,fv(x)).at(0).toFixed(1)+" "+g(x,fv(x)).at(1).toFixed(1)}return s}
function hole(P){return(<circle cx={P.at(0)}cy={P.at(1)}r="6"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}
function band(a,b,op){return(<rect x={g(a,0).at(0)}y={g(0,6.4).at(1)}width={g(b,0).at(0)-g(a,0).at(0)}height={g(0,-1.2).at(1)-g(0,6.4).at(1)}fill={PURPLE}opacity={0.12*op}/>)}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3);const dl=1.5*Math.pow(10,-2*u1);const xp=lerp(2,4,u2);const dr=1.5*Math.pow(10,-2*u3);const X=350;const A=3.001>p&&p>0;return(<g>{p>0&&2.999>p?band(2,4,fade(p,1)):null}{p>2?band(4,6,fade(p,3)):null}{grid()}
<path d={pth(0.4,4)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={pth(4.0001,7.2)}fill="none"stroke={AX}strokeWidth="2.5"/>{dot(g(4,5),AX,6)}{hole(g(4,1))}{mt(g(4,0).at(0)+8,g(4,0).at(1)+16,"4",{size:12,color:T2,anchor:"start"})}
{p>0&&2.001>p?<g opacity={fade(p,1)}>{1.001>p?dot(g(4-dl,fv(4-dl)),BLUE,6):null}{mt(X,Y0+30,"on [2, 4]:  only the left side of 4",{size:17,anchor:"start",bold:true,color:PURPLE})}{mt(X,Y0+66,"left:  *x* = "+(4-dl).toFixed(3)+"  gives  "+fv(4-dl).toFixed(3),{size:16,anchor:"start",color:BLUE})}{mt(X,Y0+92,"heads for 5,  and  *f*(4) = 5",{size:16,anchor:"start",bold:true,color:BLUE})}</g>:null}
{p>1&&2.999>p?<g opacity={fade(p,2)}>{dot(g(xp,fv(xp)),PURPLE,7)}{mt(X,Y0+136,"pencil from (2, 3) to (4, 5)",{size:16,anchor:"start"})}{mt(X,Y0+172,"continuous on [2, 4]",{size:18,anchor:"start",bold:true,color:GREEN})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{0.98>u3?dot(g(4+dr,fv(4+dr)),RED,6):null}{mt(X,Y0+30,"on [4, 6]:  only the right side of 4",{size:17,anchor:"start",bold:true,color:PURPLE})}{mt(X,Y0+66,"right:  *x* = "+(4+dr).toFixed(3)+"  gives  "+fv(4+dr).toFixed(3),{size:16,anchor:"start",color:RED})}{mt(X,Y0+92,"heads for 1,  but  *f*(4) = 5",{size:16,anchor:"start",bold:true,color:RED})}{mt(X,Y0+136,"1 and 5 differ",{size:16,anchor:"start"})}{mt(X,Y0+172,"not continuous on [4, 6]",{size:18,anchor:"start",bold:true,color:ORANGE})}</g>:null}
</g>)}`,
};
