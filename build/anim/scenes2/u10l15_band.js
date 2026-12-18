module.exports = {
  id: 'u10l15_band', body: 300,
  caps: [
    '$f(x)~=~x^2^~+~1$ on $[1,~3]$. The ends are $f(1)~=~2$ and $f(3)~=~10$, so the output band (gray) runs from $2$ to $10$.',
    'Pick the height $L~=~4$. Go across to the curve, then straight down: $c~=~√3~≈~1.73$, inside $[1,~3]$. Check: $3~+~1~=~4$.',
    'Raise it to $L~=~6$: $c~=~√5~≈~2.24$. Check: $(√5)^2^~+~1~=~5~+~1~=~6$.',
    'Raise it to $L~=~8$: $c~=~√7~≈~2.65$. Every height in the band lands on some $c$ in $[1,~3]$, because the curve has no breaks.',
  ],
  consts: `const GX=50,GY=Y0+262,SX=80,SY=22;const g=(a,b)=>[GX+SX*a,GY-SY*b];
function fv(x){return x*x+1}
function pth(a,b){let s="";for(let i=0;i<=80;i++){const x=a+(b-a)*i/80;s=s+(i?"L":"M")+g(x,fv(x)).at(0).toFixed(1)+" "+g(x,fv(x)).at(1).toFixed(1)}return s}
function rw(y,a,b,c,op){return <g opacity={op}>{mt(400,y,a,{size:16,anchor:"start",color:PURPLE,bold:true})}{mt(480,y,b,{size:16,anchor:"start",color:BLUE,bold:true})}{mt(600,y,c,{size:16,anchor:"start"})}</g>}`,
  scene: `function scene(p){const Ls=[4,6,8];const k=Math.min(3,Math.max(0,Math.ceil(p-0.001)));const prev=k>1?Ls.at(k-2):2;const L=k===0?2:lerp(prev,Ls.at(k-1),seg(p,k));const c=Math.sqrt(L-1);return(<g>
{poly([g(0,2),g(3.6,2),g(3.6,10),g(0,10)],GRAY,0.18)}
{ln(g(-0.2,0),g(3.7,0),AX,1.4)}{ln(g(0,-0.4),g(0,11.3),AX,1.4)}{mt(g(3.7,0).at(0)+4,g(3.7,0).at(1)+5,"*x*",{size:15,color:T2,anchor:"start"})}
{[1,2,3].map(j=><g key={"t"+j}>{mt(g(j,0).at(0),g(j,0).at(1)+16,String(j),{size:12,color:T2})}</g>)}{[2,10].map(j=><g key={"y"+j}>{mt(g(0,j).at(0)-6,g(0,j).at(1)+4,String(j),{size:12,color:T2,anchor:"end"})}</g>)}
{ln(g(1,0),g(3,0),BLUE,5)}
<path d={pth(0,3.15)}fill="none"stroke={AX}strokeWidth="2.5"/>
{dot(g(1,2),AX,6)}{dot(g(3,10),AX,6)}
{p>0?<g>{ln(g(0,L),g(c,L),PURPLE,2,1,"6 4")}{ln(g(c,L),g(c,0),BLUE,2,1,"2 4")}{dot(g(c,L),PURPLE,6)}{dot(g(c,0),BLUE,6)}{mt(g(0,L).at(0)+6,g(0,L).at(1)-6,"*L* = "+L.toFixed(1),{size:13,color:PURPLE,anchor:"start"})}</g>:null}
{mt(400,Y0+30,"*f*(1) = 1 + 1 = 2,   *f*(3) = 9 + 1 = 10",{size:16,anchor:"start"})}
{mt(400,Y0+70,"*L*",{size:15,anchor:"start",color:T2})}{mt(480,Y0+70,"*c* = √(*L* − 1)",{size:15,anchor:"start",color:T2})}{mt(600,Y0+70,"check",{size:15,anchor:"start",color:T2})}
{p>0?rw(Y0+104,"4","√3 ≈ 1.73","3 + 1 = 4",fade(p,1)):null}
{p>1?rw(Y0+138,"6","√5 ≈ 2.24","5 + 1 = 6",fade(p,2)):null}
{p>2?rw(Y0+172,"8","√7 ≈ 2.65","7 + 1 = 8",fade(p,3)):null}
{p>2.99?mt(400,Y0+226,"every *c* lands inside [1, 3]",{size:17,anchor:"start",bold:true,color:BLUE}):null}
</g>)}`,
};
