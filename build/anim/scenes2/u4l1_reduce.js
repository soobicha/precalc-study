module.exports = {
  id: 'u4l1_reduce', iv: true, body: 250,
  caps: [
    'Reduce $(x² + 3x) / (x² + 5x)$ to lowest terms. Nothing can be cancelled yet: the top and bottom are sums, not products.',
    'Step 1, factor. Pull out the common *x*: the top is *x*$(x + 3)$, the bottom is *x*$(x + 5)$. Now both are products, and *x* is a factor of each (purple).',
    'Step 2, list the restrictions while the bottom is still fully factored: *x*$(x + 5) = 0$ when *x*~$= 0$ or *x*~$= −5$.',
    'Step 3, cancel the whole factor *x* from top and bottom, because *x*/*x*~$= 1$. What is left is $(x + 3) / (x + 5)$.',
    'Step 4, the answer. $−5$ still shows in the new bottom, but $0$ has disappeared, so write *x*~$≠ 0$ next to it.',
  ],
  scene: `function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);
const rich=(x,y,parts,size,op)=><text x={x}y={y}fontSize={size}fontFamily={SF}textAnchor="middle"opacity={op}>{parts.map((q,k)=>q.at(0).split("*").map((t,j)=><tspan key={k+"_"+j}fill={q.at(1)}fontStyle={j%2?"italic":"normal"}fillOpacity={q.at(2)===undefined?1:q.at(2)}>{t}</tspan>))}</text>;
const frac=(cx,tp,bot,w,op,size)=><g opacity={op}>{rich(cx,Y0+78,tp,size||26)}<line x1={cx-w/2}x2={cx+w/2}y1={Y0+92}y2={Y0+92}stroke={TX}strokeWidth="2"/>{rich(cx,Y0+126,bot,size||26)}</g>;
const LX=150,RX=420;const xc=p>2?1-0.75*f3:1;
return(<g>
{p<=1?frac(LX,[["*x*² + 3*x*",TX]],[["*x*² + 5*x*",TX]],170,1-f1):null}
{p>0?frac(LX,[["*x*",PURPLE,xc],["(*x* + 3)",TX]],[["*x*",PURPLE,xc],["(*x* + 5)",TX]],170,f1):null}
{p>2?<g opacity={f3}>{mt(LX+105,Y0+101,"=",{size:26})}{frac(RX-70,[["(*x* + 3)",TX]],[["(*x* + 5)",TX]],130,1)}{mt(LX-48,Y0+172,"*x* / *x* = 1",{size:17,color:PURPLE})}</g>:null}
{p>3?<g opacity={f4}>{mt(RX+10,Y0+102,",  *x* ≠ 0",{size:24,bold:true,color:PURPLE,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{mt(30,Y0+215,"bottom = 0 when *x* = 0 or *x* = −5,  so  *x* ≠ 0, −5",{size:18,color:ORANGE,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{mt(30,Y0+243,"−5 is still visible in the bottom; 0 is not, so it must be written.",{size:16,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
