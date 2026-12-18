module.exports = {
  id: 'u1l3_restrict', body: 300,
  caps: [
    '$f(x)~=~(x~−~1)^2^~+~2$ has its turning point at $x~=~1$. Over all real numbers it fails: the line $y~=~3$ crosses at $x~=~0$ and $x~=~2$.',
    'Keep only $[1,~∞)$. The kept piece only rises, so every horizontal line crosses it at most once. Invertible.',
    'Or keep $(−∞,~1]$. This piece only falls. The turning point $x~=~1$ is an endpoint, which is allowed.',
    'Try $[0,~2]$. The turning point $1$ is strictly inside, so the graph falls then rises: $f(0)~=~f(2)~=~3$. Not invertible.',
  ],
  consts: `const SX=50,SY=25,GX=125,GY=Y0+250;function g(a,b){return [GX+SX*a,GY-SY*b]}function f(x){return (x-1)*(x-1)+2}
function pc(a,b){let s="";for(let i=0;i<=40;i++){const x=a+(b-a)*i/40;s=s+(i?"L":"M")+g(x,f(x)).at(0).toFixed(1)+" "+g(x,f(x)).at(1).toFixed(1)}return s}
function win(k){if(k===1){return [1,3.5]}if(k===2){return [-1.6,1]}if(k===3){return [0,2]}return [-1.6,3.5]}`,
  scene: `function scene(p){const k=Math.min(3,Math.ceil(p-0.001));const u=seg(p,k);const A=win(Math.max(0,k-1)),B=win(k);const a=k===0?-1.6:lerp(A.at(0),B.at(0),u),b=k===0?3.5:lerp(A.at(1),B.at(1),u);const ok=k===1||k===2;const X=420;
const labs=["all real numbers","[1, ∞)","(−∞, 1]","[0, 2]"];return(<g>
{ln(g(-1.8,0),g(3.8,0),AX,1.2)}{ln(g(0,-0.3),g(0,8.9),AX,1.2)}
<rect x={g(a,0).at(0)}y={GY-SY*8.9}width={g(b,0).at(0)-g(a,0).at(0)}height={SY*8.9}fill={ok||k===0?BLUE:RED}fillOpacity="0.07"/>
<path d={pc(-1.6,3.5)}fill="none"stroke={GRAY}strokeWidth="2"strokeDasharray="5 4"/><path d={pc(a,b)}fill="none"stroke={BLUE}strokeWidth="4"/>
{dot(g(1,2),PURPLE,6)}{mt(g(1,2).at(0),g(1,2).at(1)+22,"turn at 1",{size:13,color:PURPLE})}
{ln(g(-1.7,3),g(3.7,3),ORANGE,2,1,"6 4")}{mt(g(3.75,3).at(0),g(3.75,3).at(1)+5,"*y* = 3",{size:14,color:ORANGE,anchor:"start"})}
{a<=0.001?dot(g(0,3),RED,6):null}{b>=1.999?dot(g(2,3),RED,6):null}
{mt(X,Y0+40,"keep: "+labs.at(k),{size:20,anchor:"start",bold:true})}
{mt(X,Y0+80,"crossings with *y* = 3:  "+String((a<=0.001?1:0)+(b>=1.999?1:0)),{size:17,anchor:"start"})}
{k>0&&u>0.98?mt(X,Y0+130,ok?"only "+(k===1?"rises":"falls")+":  invertible":"turn inside:  not invertible",{size:18,anchor:"start",bold:true,color:ok?GREEN:RED}):null}
{k===3&&u>0.98?mt(X,Y0+165,"*f*(0) = *f*(2) = 3",{size:18,anchor:"start",color:RED}):null}
</g>)}`,
};
