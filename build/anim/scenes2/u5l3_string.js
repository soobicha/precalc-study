const XY=require('../xy.js');
module.exports = {
  id: 'u5l3_string', iv: true, body: 296,
  consts: XY(230,"Y0+150",30,-6,6,-4,4,{step:2,skipX:[-4,4]}),
  caps: [
    'Two pins at the foci $(−4, 0)$ and $(4, 0)$, with a string $10$ units long tied to both. Pull it tight with a pencil at $(5, 0)$: pieces $9$ and $1$.',
    'Keep the string tight and move the pencil up and around. At the top, $(0,~3)$, each piece is $5$. Together still $10$.',
    'On to $(−5, 0)$: now the pieces are $1$ and $9$. The string never stretches, so the total never changes.',
    'Under the bottom, $(0, −3)$: $5$ and $5$ again.',
    'Back to the start. The pencil has traced an ellipse, and the two pins are its foci.',
  ],
  scene: `function trace(th){let d="";const n=Math.max(1,Math.ceil(th/0.04));for(let i=0;i<=n;i++){const t=th*i/n;const P=g(5*Math.cos(t),3*Math.sin(t));d+=(i===0?"M ":" L ")+P.at(0).toFixed(1)+" "+P.at(1).toFixed(1)}return d}
function scene(p){const ts=[0,Math.PI/2,Math.PI,1.5*Math.PI,2*Math.PI];const m=Math.min(4,Math.max(1,Math.ceil(p-0.0001)));const th=p<=0?0:lerp(ts.at(m-1),ts.at(m),seg(p,m));
const px=5*Math.cos(th),py=3*Math.sin(th);const P=g(px,py);const F1=g(-4,0),F2=g(4,0);const d1=5+4*Math.cos(th),d2=5-4*Math.cos(th);const r1=(Math.round(d1*10)/10).toFixed(1),r2=(Math.round(d2*10)/10).toFixed(1);
return(<g>
{grid()}
{p>3.999?<ellipse cx={g(0,0).at(0)}cy={g(0,0).at(1)}rx={5*S}ry={3*S}fill="none"stroke={PURPLE}strokeWidth="3.5"/>:<path d={trace(th)}fill="none"stroke={PURPLE}strokeWidth="3.5"strokeLinecap="round"/>}
{ln(F1,P,BLUE,3)}{ln(F2,P,RED,3)}
<circle cx={F1.at(0)}cy={F1.at(1)}r="7"fill="none"stroke={BLUE}strokeWidth="2.5"/>{dot(F1,BLUE,3)}
<circle cx={F2.at(0)}cy={F2.at(1)}r="7"fill="none"stroke={RED}strokeWidth="2.5"/>{dot(F2,RED,3)}
{dot(P,TX,6.5)}
{mt(500,Y0+30+40,"pencil at ("+(Math.round(px*10)/10).toFixed(1).replace("-","−")+", "+(Math.round(py*10)/10).toFixed(1).replace("-","−")+")",{size:17,color:T2,anchor:"start"})}
{mt(500,Y0+30+90,"blue piece  "+r1,{size:20,bold:true,color:BLUE,anchor:"start"})}
{mt(500,Y0+30+126,"red piece  "+r2,{size:20,bold:true,color:RED,anchor:"start"})}
{ln([500,Y0+172],[700,Y0+172],TX,1.5)}
{mt(500,Y0+30+176,"total  10",{size:22,bold:true,anchor:"start"})}
{mt(500,Y0+30+214,"pins = foci",{size:17,color:T2,anchor:"start"})}
</g>)}`,
};
