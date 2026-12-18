module.exports = {
  id: 'u4l3_sort', iv: true, body: 280,
  caps: [
    'Classify the special *x*-values of $f(x) = (x² − 2x − 24) / (x² + 10x + 24)$. First job: factor the top and the bottom.',
    'Top: $−6$ and $4$ multiply to $−24$ and add to $−2$. Bottom: $6$ and $4$ multiply to $24$ and add to $10$. The factored form is below. Multiply back out to check.',
    'Cancel the common factor $(x + 4)$. No copy of it is left on the bottom, so *x*~$= −4$ is a hole (orange). Keep the restriction *x*~$≠ −4$.',
    'Height of the hole: put $−4$ into the reduced form $(x − 6)/(x + 6)$. That gives $(−4 − 6)/(−4 + 6) = −10/2 = −5$, so the hole is at $(−4, −5)$.',
    'The factor still on the bottom, $(x + 6)$, makes the reduced form undefined at *x*~$= −6$: a vertical asymptote (red).',
    'The factor still on top, $(x − 6)$, gives a zero at *x*~$= 6$ (blue), since $f(6)~=~0/12~=~0$. Order matters: cancel first, then read the leftovers.',
  ],
  scene: `function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4),f5=fade(p,5);
const rich=(x,y,parts,size,op)=><text x={x}y={y}fontSize={size}fontFamily={SF}textAnchor="middle"opacity={op}>{parts.map((q,k)=>q.at(0).split("*").map((t,j)=><tspan key={k+"_"+j}fill={q.at(1)}fontStyle={j%2?"italic":"normal"}fillOpacity={q.at(2)===undefined?1:q.at(2)}>{t}</tspan>))}</text>;
const frac=(cx,tp,bot,w,op,size)=><g opacity={op}>{rich(cx,Y0+58,tp,size||25)}<line x1={cx-w/2}x2={cx+w/2}y1={Y0+72}y2={Y0+72}stroke={TX}strokeWidth="2"/>{rich(cx,Y0+106,bot,size||25)}</g>;
const LX=170,RX=420;const co=p>1?1-0.75*f2:1;
return(<g>
{p<=1?frac(LX,[["*x*² − 2*x* − 24",TX]],[["*x*² + 10*x* + 24",TX]],220,1-f1):null}
{p>0?frac(LX,[["(*x* − 6)",BLUE],["(*x* + 4)",ORANGE,co]],[["(*x* + 6)",RED],["(*x* + 4)",ORANGE,co]],220,f1):null}
{p>1?<g opacity={f2}>{mt(LX+132,Y0+81,"=",{size:25})}{frac(RX,[["(*x* − 6)",BLUE]],[["(*x* + 6)",RED]],120,1)}{mt(RX+70,Y0+82,",  *x* ≠ −4",{size:22,color:ORANGE,anchor:"start"})}
{mt(30,Y0+158,"(*x* + 4) cancelled and gone from the bottom:  hole at *x* = −4",{size:17,color:ORANGE,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(60,Y0+186,"height: (−4 − 6)/(−4 + 6) = −10/2 = −5,  so the hole is (−4, −5)",{size:16,color:ORANGE,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{mt(30,Y0+222,"(*x* + 6) still on the bottom:  vertical asymptote *x* = −6",{size:17,bold:true,color:RED,anchor:"start"})}</g>:null}
{p>4?<g opacity={f5}>{mt(30,Y0+256,"(*x* − 6) still on top:  zero at *x* = 6,  *f*(6) = 0/12 = 0",{size:17,bold:true,color:BLUE,anchor:"start"})}</g>:null}
</g>)}`,
};
