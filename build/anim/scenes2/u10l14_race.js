module.exports = {
  id: 'u10l14_race', body: 300,
  caps: [
    '$f(x)~=~(3x^2^~−~20x)/(4x^2^~+~25)$. Which terms matter when $x$ is huge? Fill in the size of each term at $x~=~10$, $100$ and $1000$.',
    'At $x~=~10$: $3x^2^~=~300$ but $−20x~=~−200$ is nearly as big. The small terms still matter, and $f(10)$ is only $0.235$.',
    'At $x~=~100$: $30,000$ against $−2,000$ on top, $40,000$ against $25$ on the bottom. The gray terms fall behind: $f(100)~≈~0.6996$.',
    'At $x~=~1000$ the gray terms are tiny next to the squared terms, and $f(1000)~≈~0.7450$.',
    'So for huge $x$ only the $x^2^$ terms count: $3x^2^/(4x^2^)~=~3/4~=~0.75$. The graph levels off toward $y~=~0.75$ at both ends.',
  ],
  consts: `const GX=170,GY=Y0+150,SX=3.6,SY=70;const g=(a,b)=>[GX+SX*a,GY-SY*b];
function fv(x){return (3*x*x-20*x)/(4*x*x+25)}
function pth(a,b){let s="";for(let i=0;i<=200;i++){const x=a+(b-a)*i/200;s=s+(i?"L":"M")+g(x,fv(x)).at(0).toFixed(1)+" "+g(x,fv(x)).at(1).toFixed(1)}return s}
function cell(x,y,s,c,b){return mt(x,y,s,{size:14,anchor:"end",color:c,bold:b})}`,
  scene: `function scene(p){const X=400,C1=530,C2=620,C3=730;const fs=[0.2353,0.69956,0.744995];const k=Math.min(3,Math.max(0,Math.ceil(p-0.001)));const prev=k>1?fs.at(k-2):0;const fvv=k===0?0:k>3?0.744995:lerp(prev,fs.at(k-1),seg(p,k));const LX=X,LW=330,LY=Y0+232;const fin=p>3?fade(p,4):0;return(<g>
{ln(g(-42,0),g(42,0),AX,1.4)}{ln(g(0,-1),g(0,1.7),AX,1.4)}{mt(g(42,0).at(0)+4,g(42,0).at(1)+5,"*x*",{size:15,color:T2,anchor:"start"})}
{mt(g(-40,0).at(0),g(-40,0).at(1)+16,"−40",{size:12,color:T2})}{mt(g(40,0).at(0),g(40,0).at(1)+16,"40",{size:12,color:T2})}
{ln(g(-42,0.75),g(42,0.75),PURPLE,1.5,0.5+0.5*fin,"6 4")}{mt(g(-42,0.75).at(0),g(-42,0.75).at(1)+18,"*y* = 0.75",{size:13,color:PURPLE,anchor:"start",op:0.5+0.5*fin})}
<path d={pth(-40,40)}fill="none"stroke={AX}strokeWidth="2.5"/>
{p>3?<g opacity={fin}>{dot(g(40,fv(40)),PURPLE,6)}{dot(g(-40,fv(-40)),PURPLE,6)}</g>:null}
{mt(X,Y0+22,"term",{size:14,anchor:"start",color:T2})}{cell(C1,Y0+22,"*x* = 10",T2)}{cell(C2,Y0+22,"*x* = 100",T2)}{cell(C3,Y0+22,"*x* = 1000",T2)}
{mt(X,Y0+50,"3*x*^2^",{size:15,anchor:"start",bold:true})}{mt(X,Y0+74,"−20*x*",{size:15,anchor:"start",color:GRAY})}{mt(X,Y0+104,"4*x*^2^",{size:15,anchor:"start",bold:true})}{mt(X,Y0+128,"25",{size:15,anchor:"start",color:GRAY})}{mt(X,Y0+160,"*f*(*x*)",{size:15,anchor:"start",color:BLUE})}
{ln([X,Y0+88],[C3+6,Y0+88],AX,1)}
{p>0?<g opacity={fade(p,1)}>{cell(C1,Y0+50,"300",TX,true)}{cell(C1,Y0+74,"−200",GRAY)}{cell(C1,Y0+104,"400",TX,true)}{cell(C1,Y0+128,"25",GRAY)}{cell(C1,Y0+160,"0.235",BLUE,true)}</g>:null}
{p>1?<g opacity={fade(p,2)}>{cell(C2,Y0+50,"30,000",TX,true)}{cell(C2,Y0+74,"−2,000",GRAY)}{cell(C2,Y0+104,"40,000",TX,true)}{cell(C2,Y0+128,"25",GRAY)}{cell(C2,Y0+160,"0.6996",BLUE,true)}</g>:null}
{p>2?<g opacity={fade(p,3)}>{cell(C3,Y0+50,"3,000,000",TX,true)}{cell(C3,Y0+74,"−20,000",GRAY)}{cell(C3,Y0+104,"4,000,000",TX,true)}{cell(C3,Y0+128,"25",GRAY)}{cell(C3,Y0+160,"0.7450",BLUE,true)}</g>:null}
{ln([LX,LY],[LX+LW,LY],AX,1.4)}{mt(LX,LY+18,"0",{size:12,color:T2})}{mt(LX+LW,LY+18,"1",{size:12,color:T2})}{ln([LX+LW*0.75,LY-12],[LX+LW*0.75,LY+6],PURPLE,1.5,1,"4 3")}{mt(LX+LW*0.75,LY+20,"0.75",{size:12,color:PURPLE})}
{p>0?dot([LX+LW*fvv,LY],BLUE,7):null}{mt(LX,LY-22,"value of *f*(*x*) on a line from 0 to 1",{size:13,anchor:"start",color:T2})}
{p>3?<g opacity={fin}>{mt(X,Y0+290,"3*x*^2^ / (4*x*^2^) = 3/4 = 0.75",{size:17,anchor:"start",bold:true,color:PURPLE})}</g>:null}
</g>)}`,
};
