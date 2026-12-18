module.exports = {
  id: 'u4l2_level', iv: true, body: 270,
  caps: [
    'Take $f(x) = (2x² + 3x + 1) / (x² + 5)$ and divide every term by $x²$, the bottom\'s highest power: $f(x) = (2 + 3/x + 1/x²) / (1 + 5/x²)$. At *x*~$= 1$, $f(1)$~$=$~$6/6$~$=$~$1$.',
    'At *x*~$= 10$: $3/x = 0.3$, $1/x² = 0.01$, $5/x² = 0.05$. The small pieces are shrinking, and $f(10) = 231/105 = 2.2$.',
    'At *x*~$= 100$: the small pieces are $0.03$, $0.0001$ and $0.0005$. $f(100) ≈ 2.029$.',
    'At *x*~$= 1,000$ they are almost $0$, so $f ≈ (2 + 0 + 0)/(1 + 0) = 2$. Indeed $f(1000) ≈ 2.003$.',
    'The leading terms told us this at once: $2x² / x² = 2$. The line *y*~$= 2$ is the horizontal asymptote.',
  ],
  scene: `function scene(p){const es=[0,1,2,3,3];const m=Math.min(4,Math.max(1,Math.ceil(p-0.0001)));const e=p<=0?0:lerp(es.at(m-1),es.at(m),seg(p,m));const x=Math.pow(10,e);
const a=3/x,b=1/(x*x),c=5/(x*x);const f=(2+a+b)/(1+c);
const fx=v=>v>=1000?Math.round(v).toLocaleString("en-US"):v>=10?String(Math.round(v)):String(Math.round(v*10)/10);
const f4=v=>String(Number(v.toPrecision(2)));
const NX=60,NW=400,lo=0.8,hi=2.4;const nx=v=>NX+NW*(v-lo)/(hi-lo);const NY=Y0+215;
return(<g>
{mt(30,Y0+35,"*x* = "+fx(x),{size:20,anchor:"start"})}
{mt(30,Y0+75,"3/*x* = "+f4(a),{size:18,color:ORANGE,anchor:"start"})}<rect x="200"y={Y0+61}width={Math.max(0.5,160*a/5)}height="16"fill={ORANGE}opacity="0.8"/>
{mt(30,Y0+105,"1/*x*² = "+f4(b),{size:18,color:ORANGE,anchor:"start"})}<rect x="200"y={Y0+91}width={Math.max(0.5,160*b/5)}height="16"fill={ORANGE}opacity="0.8"/>
{mt(30,Y0+135,"5/*x*² = "+f4(c),{size:18,color:ORANGE,anchor:"start"})}<rect x="200"y={Y0+121}width={Math.max(0.5,160*c/5)}height="16"fill={ORANGE}opacity="0.8"/>
{mt(470,Y0+75,"*f*(*x*) = (2 + "+f4(a)+" + "+f4(b)+")",{size:17,anchor:"start"})}
{mt(560,Y0+105,"/ (1 + "+f4(c)+")",{size:17,anchor:"start"})}
{mt(470,Y0+145,"*f*(*x*) ≈ "+f.toFixed(3),{size:20,bold:true,color:BLUE,anchor:"start"})}
{ln([nx(lo),NY],[nx(hi),NY],AX,1.4)}
{[1,1.5,2].map(k=><g key={"t"+k}>{ln([nx(k),NY-5],[nx(k),NY+5],AX,1.2)}{mt(nx(k),NY+22,String(k),{size:13,color:T2})}</g>)}
<line x1={nx(2)}x2={nx(2)}y1={NY-30}y2={NY-8}stroke={GREEN}strokeWidth="2.5"strokeDasharray="4 3"/>
{mt(nx(2)+6,NY-30,"2",{size:15,bold:true,color:GREEN,anchor:"start"})}
{dot([nx(f),NY],BLUE,8)}
{p>3?<g opacity={fade(p,4)}>{mt(470,Y0+200,"leading terms: 2*x*²/*x*² = 2",{size:18,bold:true,color:PURPLE,anchor:"start"})}{mt(470,Y0+230,"asymptote *y* = 2",{size:18,bold:true,color:GREEN,anchor:"start"})}</g>:null}
</g>)}`,
};
