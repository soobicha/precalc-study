module.exports = {
  id: 'u9l2_loan', body: 300,
  consts: `const LX0=70,BWP=1.6,BY=Y0+200,BHP=150,RR=1/1.005,J360=Array.from({length:360},(x,k)=>k+1);`,
  scene: `function scene(p){const u=seg(p,1);const a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);return(<g>
{J360.map(j=><g key={"j"+j}><rect x={LX0+BWP*(j-1)}y={BY-BHP}width={BWP}height={BHP*u*(1-Math.pow(RR,j))}fill={p>3?ORANGE:"var(--cds-chart-reference-tint)"}fillOpacity={p>3?0.2+0.25*a4:1}/><rect x={LX0+BWP*(j-1)}y={BY-BHP*(1-u*(1-Math.pow(RR,j)))}width={BWP}height={BHP*(1-u*(1-Math.pow(RR,j)))}fill={BLUE}fillOpacity="0.55"/></g>)}
{ln([LX0,BY],[LX0+360*BWP,BY],AX,1.5)}{mt(LX0,BY+18,"payment 1",{size:13,anchor:"start",color:T2})}{mt(LX0+360*BWP,BY+18,"payment 360",{size:13,anchor:"end",color:T2})}
{mt(LX0-6,BY-BHP+5,"1,199.10",{size:13,anchor:"end",color:T2})}
{p>1?<g opacity={a2}>{mt(LX0+12,BY-BHP-22,"today: 1,193.13, 1,187.20, 1,181.29, …  each × 0.995",{size:15,anchor:"start",color:BLUE})}{mt(LX0+360*BWP+6,BY-28,"≈ 199",{size:14,anchor:"start",color:BLUE})}</g>:null}
{p>2?<g opacity={a3}>{mt(LX0,BY+50,"blue total: 1,199.10 · *r*(1 − *r*^360^) ÷ (1 − *r*) ≈ 200,000 = the loan",{size:17,anchor:"start",bold:true,color:BLUE})}</g>:null}
{p>3?<g opacity={a4}>{mt(LX0,BY+80,"all bars: 360 × 1,199.10 ≈ 431,676;  orange part ≈ 231,676 is interest",{size:16,anchor:"start",bold:true,color:ORANGE})}</g>:null}
</g>)}`,
  caps: [
    'A $200,000$ dollar loan at 0.5% a month is repaid with $360$ equal payments of $1,199.10$ dollars.',
    'Money later is worth less today. Payment number $j$ is worth $1,199.10/1.005^j^$ today, so the later bars shrink.',
    'Each blue bar is the one before times $r~=~1/1.005~≈~0.995$: a geometric series. The last payment is worth only about $199$ today.',
    'Add the blue bars: $1,199.10~·~r(1~−~r^360^)/(1~−~r)~≈~200,000$, the loan. Solving that equation for the payment gives $1,199.10$.',
    'The payments themselves total $360~×~1,199.10~≈~431,676$. The orange part, about $231,676$, is interest.',
  ],
};
