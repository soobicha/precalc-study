module.exports = {
  id: 'u10l15_halve', body: 300,
  caps: [
    '$p(x)~=~x^3^~−~4x~+~1$ is a polynomial, so it is continuous. $p(0)~=~1$ and $p(1)~=~−2$: a sign change, so a root lies in $[0,~1]$.',
    'Halve: $p(0.5)~=~0.125~−~2~+~1~=~−0.875$. The sign changes between $0$ and $0.5$, so keep $[0,~0.5]$.',
    'Halve again: $p(0.25)~≈~0.016$, still positive. The sign changes between $0.25$ and $0.5$: keep $[0.25,~0.5]$.',
    'Once more: $p(0.375)~≈~−0.447$, negative. Keep $[0.25,~0.375]$. Each halving cuts the hiding place in half.',
    'Keep halving and the interval closes in on the root, about $0.254$. This is how computers solve equations with no formula.',
  ],
  consts: `const GX=40,GY=Y0+90,SX=300,SY=55;const g=(a,b)=>[GX+SX*a,GY-SY*b];
function pv(x){return x*x*x-4*x+1}
function pth(a,b){let s="";for(let i=0;i<=80;i++){const x=a+(b-a)*i/80;s=s+(i?"L":"M")+g(x,pv(x)).at(0).toFixed(1)+" "+g(x,pv(x)).at(1).toFixed(1)}return s}
function iv(y,a,b,c,op,lab){return <g opacity={op}>{ln([GX+SX*a,y],[GX+SX*b,y],c,6)}{mt(GX+SX*b+8,y+5,lab,{size:13,color:c,anchor:"start"})}</g>}
function pm(y,s,c,op){return <g opacity={op}>{mt(400,y,s,{size:16,anchor:"start",color:c})}</g>}`,
  scene: `function scene(p){return(<g>
{ln(g(-0.03,0),g(1.05,0),AX,1.4)}{ln(g(0,-2.2),g(0,1.3),AX,1.4)}{mt(g(1.05,0).at(0)+4,g(1.05,0).at(1)+5,"*x*",{size:15,color:T2,anchor:"start"})}
{mt(g(0.5,0).at(0),g(0.5,0).at(1)-8,"0.5",{size:12,color:T2})}{mt(g(1,0).at(0),g(1,0).at(1)-8,"1",{size:12,color:T2})}{mt(g(0,-2).at(0)-6,g(0,-2).at(1)+4,"−2",{size:12,color:T2,anchor:"end"})}
<path d={pth(0,1)}fill="none"stroke={AX}strokeWidth="2.5"/>
{dot(g(0,1),GREEN,6)}{dot(g(1,-2),RED,6)}
{p>0?<g opacity={fade(p,1)}>{dot(g(0.5,pv(0.5)),RED,6)}</g>:null}
{p>1?<g opacity={fade(p,2)}>{dot(g(0.25,pv(0.25)),GREEN,6)}</g>:null}
{p>2?<g opacity={fade(p,3)}>{dot(g(0.375,pv(0.375)),RED,6)}</g>:null}
{p>3?<g opacity={fade(p,4)}>{dot(g(0.2541,0),ORANGE,7)}{mt(g(0.2541,0).at(0)-4,g(0.2541,0).at(1)+20,"root ≈ 0.254",{size:13,color:ORANGE,anchor:"end"})}</g>:null}
{iv(Y0+230,0,1,BLUE,1,"[0, 1]")}
{p>0?iv(Y0+250,0,0.5,BLUE,fade(p,1),"[0, 0.5]"):null}
{p>1?iv(Y0+270,0.25,0.5,BLUE,fade(p,2),"[0.25, 0.5]"):null}
{p>2?iv(Y0+290,0.25,0.375,BLUE,fade(p,3),"[0.25, 0.375]"):null}
{pm(Y0+30,"*p*(0) = 1   positive",GREEN,1)}{pm(Y0+58,"*p*(1) = −2   negative",RED,1)}
{p>0?pm(Y0+96,"*p*(0.5) = −0.875   negative",RED,fade(p,1)):null}
{p>1?pm(Y0+124,"*p*(0.25) ≈ 0.016   positive",GREEN,fade(p,2)):null}
{p>2?pm(Y0+152,"*p*(0.375) ≈ −0.447   negative",RED,fade(p,3)):null}
{p>3?<g opacity={fade(p,4)}>{mt(400,Y0+196,"root ≈ 0.254",{size:18,anchor:"start",bold:true,color:ORANGE})}</g>:null}
</g>)}`,
};
