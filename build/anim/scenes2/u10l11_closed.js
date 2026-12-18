const XY=require('../xy.js');
module.exports = {
  id: 'u10l11_closed', body: 300,
  caps: [
    'The same graph, now with closed intervals $[a,~b]$. Put the pencil down exactly at $(a,~f(a))$ and draw to $(b,~f(b))$ without lifting it.',
    'On $[−6,~−2]$: start at the solid dot $(−6,~1)$, ride the hump, and arrive at the solid dot $(−2,~1)$. Only the left side of $−2$ counts, so the jump does not matter. Continuous.',
    'On $[−2,~0]$: the pencil starts at $f(−2)~=~1$, but the curve to the right begins at the open circle, height $−2$. You must lift the pencil. Not continuous.',
    'On $[2,~3]$: $f(2)~=~−1$ and $f(3)~=~0.5$ sit on the curve, and the pencil runs between them unbroken. Continuous.',
    'On $[1,~3]$: the endpoint $1$ is included, but $f(1)$ is undefined (the hole). An included endpoint needs a value. Not continuous.',
  ],
  consts: XY(208,"Y0+130",24,-7,8,-4,4,{step:2,skipX:[4,-2],skipY:[-2,-4]})+`
function fv(x){return -2>=x?3-0.5*(x+4)*(x+4):4>x?-2.5+3/(4-x):1-2/((x-4)*(x-4))}
function pth(a,b){let s="";for(let i=0;i<=60;i++){const x=a+(b-a)*i/60;s=s+(i?"L":"M")+g(x,fv(x)).at(0).toFixed(1)+" "+g(x,fv(x)).at(1).toFixed(1)}return s}
function hole(P){return(<circle cx={P.at(0)}cy={P.at(1)}r="5"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}
function band(a,b,op){return(<rect x={g(a,0).at(0)}y={g(0,4.4).at(1)}width={g(b,0).at(0)-g(a,0).at(0)}height={g(0,-4.4).at(1)-g(0,4.4).at(1)}fill={PURPLE}opacity={0.13*op}/>)}
function graph(){return(<g><path d={pth(-6,-2)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={pth(-1.9999,3.552)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={pth(4.62,8)}fill="none"stroke={AX}strokeWidth="2.5"/>{ln(g(4,-4.4),g(4,-0.7),T2,1.5,1,"5 4")}{ln(g(4,0.4),g(4,4.4),T2,1.5,1,"5 4")}{dot(g(-6,1),AX,5)}{dot(g(-2,1),AX,5)}{hole(g(-2,-2))}{hole(g(1,-1.5))}</g>)}
function iv(k){return k===1?[-6,-2]:k===2?[-2,0]:k===3?[2,3]:[1,3]}
function ok(k){return k===1||k===3}
function why(k){return k===1?"dot to dot, no lift":k===2?"starts at 1, curve starts at −2":k===3?"dot to dot, no lift":"no value at 1 to start from"}
function pen(k,u){const r=iv(k);const x=lerp(r.at(0),r.at(1),u);return k===2&&0.04>u?g(-2,1):g(x,fv(x))}`,
  scene: `function scene(p){const k=Math.max(1,Math.ceil(p-0.001));const cu=iv(k);const u=seg(p,k);const a=cu.at(0),b=cu.at(1);const X=420;return(<g>{p>0?band(a,b,fade(p,1)):null}{grid()}{graph()}
{p>0?<g opacity={fade(p,1)}>{ln(g(a,-3.8),g(b,-3.8),PURPLE,4)}{dot(g(a,-3.8),PURPLE,5)}{dot(g(b,-3.8),PURPLE,5)}
{k===2&&u>0.04?ln(g(-2,0.8),g(-2,-1.75),ORANGE,2.5,1,"4 4"):null}
{k===4?mt(g(1,-1.5).at(0)+8,g(1,-1.5).at(1)-10,"?",{size:18,anchor:"start",bold:true,color:ORANGE}):dot(pen(k,u),PURPLE,7)}
{mt(X,Y0+36,"on  ["+String(a).replace("-","−")+", "+String(b).replace("-","−")+"]",{size:20,anchor:"start",bold:true,color:PURPLE})}
{mt(X,Y0+76,"closed: both ends count, from the inside",{size:15,anchor:"start",color:T2})}
{0.6>u?null:<g>{mt(X,Y0+116,why(k),{size:16,anchor:"start"})}{mt(X,Y0+156,ok(k)?"continuous":"not continuous",{size:18,anchor:"start",bold:true,color:ok(k)?GREEN:ORANGE})}</g>}</g>:null}
</g>)}`,
};
