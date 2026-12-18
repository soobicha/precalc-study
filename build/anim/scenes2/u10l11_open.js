const XY=require('../xy.js');
module.exports = {
  id: 'u10l11_open', body: 300,
  caps: [
    'A graph with a jump at $−2$, a hole at $1$, and a vertical asymptote at $4$. On an open interval $(a,~b)$, only the points strictly between $a$ and $b$ count.',
    'On $(−6,~−2)$ the hump is unbroken. Continuous.',
    'On $(−2,~0)$ the jump sits at $−2$, which is left out. Starting just right of $−2$, the curve is unbroken up to $0$. Continuous.',
    'On $(0,~3)$ the hole at $x~=~1$ is inside, and $f(1)$ is undefined. Not continuous.',
    'On $(1,~4)$ neither the hole nor the asymptote is included. Every point strictly between is fine, so f is continuous there, even though it climbs without bound near $4$.',
    'On $(3,~5)$ the asymptote $x~=~4$ is inside. Not continuous.',
  ],
  consts: XY(208,"Y0+130",24,-7,8,-4,4,{step:2,skipX:[4],skipY:[-2,-4]})+`
function fv(x){return -2>=x?3-0.5*(x+4)*(x+4):4>x?-2.5+3/(4-x):1-2/((x-4)*(x-4))}
function pth(a,b){let s="";for(let i=0;i<=60;i++){const x=a+(b-a)*i/60;s=s+(i?"L":"M")+g(x,fv(x)).at(0).toFixed(1)+" "+g(x,fv(x)).at(1).toFixed(1)}return s}
function hole(P){return(<circle cx={P.at(0)}cy={P.at(1)}r="5"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}
function band(a,b,op){return(<rect x={g(a,0).at(0)}y={g(0,4.4).at(1)}width={g(b,0).at(0)-g(a,0).at(0)}height={g(0,-4.4).at(1)-g(0,4.4).at(1)}fill={PURPLE}opacity={0.13*op}/>)}
function graph(){return(<g><path d={pth(-6,-2)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={pth(-1.9999,3.552)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={pth(4.62,8)}fill="none"stroke={AX}strokeWidth="2.5"/>{ln(g(4,-4.4),g(4,-0.7),T2,1.5,1,"5 4")}{ln(g(4,0.4),g(4,4.4),T2,1.5,1,"5 4")}{dot(g(-6,1),AX,5)}{dot(g(-2,1),AX,5)}{hole(g(-2,-2))}{hole(g(1,-1.5))}</g>)}
function iv(k){return k===1?[-6,-2]:k===2?[-2,0]:k===3?[0,3]:k===4?[1,4]:[3,5]}
function ok(k){return k===1||k===2||k===4}
function why(k){return k===1?"the hump is unbroken":k===2?"the jump at −2 is left out":k===3?"the hole at 1 is inside":k===4?"hole and asymptote are both left out":"the asymptote at 4 is inside"}`,
  scene: `function scene(p){const k=Math.max(1,Math.ceil(p-0.001));const pr=iv(Math.max(1,k-1)),cu=iv(k);const u=seg(p,k);const a=k===1?cu.at(0):lerp(pr.at(0),cu.at(0),u),b=k===1?cu.at(1):lerp(pr.at(1),cu.at(1),u);const X=420;return(<g>{p>0?band(a,b,fade(p,1)):null}{grid()}{graph()}
{p>0?<g opacity={fade(p,1)}>{ln(g(a,-3.8),g(b,-3.8),PURPLE,4)}{hole(g(a,-3.8))}{hole(g(b,-3.8))}
{mt(X,Y0+36,"on  ("+String(cu.at(0)).replace("-","−")+", "+String(cu.at(1)).replace("-","−")+")",{size:20,anchor:"start",bold:true,color:PURPLE})}
{mt(X,Y0+76,"open interval: the ends do not count",{size:15,anchor:"start",color:T2})}
{0.6>u&&k>1?null:<g>{mt(X,Y0+116,why(k),{size:16,anchor:"start"})}{mt(X,Y0+156,ok(k)?"continuous":"not continuous",{size:18,anchor:"start",bold:true,color:ok(k)?GREEN:ORANGE})}</g>}</g>:null}
</g>)}`,
};
