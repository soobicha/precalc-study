module.exports = {
  id: 'u4l1_hole', iv: true, body: 280,
  caps: [
    'Trace *y*~$= (x² − 9) / (5x + 15)$ from left to right and compute it at each *x*, using the original form.',
    'From *x*~$= −6$ to *x*~$= −4$ everything works: for example at $−4$, the top is $7$, the bottom is $−5$, and *y*~$= −1.4$.',
    'At *x*~$= −3$ the top is $9 − 9 = 0$ and the bottom is $−15 + 15 = 0$. The value is $0/0$: undefined. The graph has no point here.',
    'Just past $−3$ the values carry on along the same straight line. Only the single point at *x*~$= −3$ is missing: a hole.',
    'Why: the top is $(x + 3)(x − 3)$ and the bottom is $5(x + 3)$. Cancel $(x + 3)$ to get $(x − 3)/5$ with *x*~$≠ −3$. The hole sits at height $(−3 − 3)/5 = −6/5$.',
  ],
  scene: `function scene(p){const xs=[-6,-4,-3,5,5];const m=Math.min(4,Math.max(1,Math.ceil(p-0.0001)));const t=p<=0?-6:lerp(xs.at(m-1),xs.at(m),seg(p,m));
const GX=230,GY=Y0+110,sx=30,sy=50;const gg=(x,y)=>[GX+sx*x,GY-sy*y];const F=x=>(x-3)/5;
const seg2=(a,b)=>b-a>0.01?<line x1={gg(a,F(a)).at(0)}y1={gg(a,F(a)).at(1)}x2={gg(b,F(b)).at(0)}y2={gg(b,F(b)).at(1)}stroke={TX}strokeWidth="2.5"/>:null;
const atHole=0.02>Math.abs(t+3);const tp=t*t-9,bot=5*t+15;const fm=v=>(0>v+0.00001?"−":"")+Math.abs(v).toFixed(0.01>Math.abs(v-Math.round(v))?0:1);
const X=470;const f4=fade(p,4);
return(<g>
{ln(gg(-7,0),gg(6.3,0),AX,1.4)}{ln(gg(0,-2.6),gg(0,1.6),AX,1.4)}
{mt(gg(6.3,0).at(0)+4,gg(6.3,0).at(1)+5,"*x*",{size:15,color:T2,anchor:"start"})}{mt(gg(0,1.6).at(0)+6,gg(0,1.6).at(1)+4,"*y*",{size:15,color:T2,anchor:"start"})}
{[-6,-3,6].map(k=><g key={"x"+k}>{ln(gg(k,0.08),gg(k,-0.08),AX,1.2)}{mt(gg(k,0).at(0),gg(k,0).at(1)-10,String(k).replace("-","−"),{size:12,color:T2})}</g>)}
{[1,-1,-2].map(k=><g key={"y"+k}>{ln(gg(-0.1,k),gg(0.1,k),AX,1.2)}{mt(gg(0,k).at(0)+8,gg(0,k).at(1)+4,String(k).replace("-","−"),{size:12,color:T2,anchor:"start"})}</g>)}
{seg2(-7,Math.min(t,-3.1))}{t>-2.9?seg2(-2.9,t):null}
{p>2-0.02?<circle cx={gg(-3,F(-3)).at(0)}cy={gg(-3,F(-3)).at(1)}r="6"fill="none"stroke={ORANGE}strokeWidth="2.5"/>:null}
{atHole?null:dot(gg(t,F(t)),BLUE,7)}
{p>3?<g opacity={f4}>{mt(gg(-3,F(-3)).at(0)-8,gg(-3,F(-3)).at(1)-14,"hole at (−3, −6/5)",{size:15,bold:true,color:ORANGE,anchor:"end"})}</g>:null}
{mt(X,Y0+40,"*x* = "+fm(t),{size:18,anchor:"start"})}
{mt(X,Y0+75,"top: *x*² − 9 = "+fm(tp),{size:17,anchor:"start"})}
{mt(X,Y0+105,"bottom: 5*x* + 15 = "+fm(bot),{size:17,anchor:"start"})}
{atHole?mt(X,Y0+145,"*y* = 0/0: undefined",{size:18,bold:true,color:ORANGE,anchor:"start"}):mt(X,Y0+145,"*y* = "+fm(tp/bot),{size:18,bold:true,color:BLUE,anchor:"start"})}
{p>3?<g opacity={f4}>{mt(X,Y0+195,"reduced: *y* = (*x* − 3)/5,",{size:17,color:PURPLE,anchor:"start"})}{mt(X+20,Y0+222,"*x* ≠ −3",{size:17,bold:true,color:PURPLE,anchor:"start"})}</g>:null}
</g>)}`,
};
