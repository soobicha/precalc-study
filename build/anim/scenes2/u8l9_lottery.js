module.exports = {
  id: 'u8l9_lottery', body: 300,
  consts: `const QX=50,QY=Y0+24,QS=220,WX=320,BS=0.025;`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3);return(<g>
<rect x={QX}y={QY}width={QS}height={QS}fill="var(--cds-chart-reference-tint)"stroke={AX}strokeWidth="1.5"/>
{[1,2,3,4,5,6,7,8,9].map(k=><g key={"g"+k}>{ln([QX+QS*k/10,QY],[QX+QS*k/10,QY+QS],AX,0.5,0.5)}{ln([QX,QY+QS*k/10],[QX+QS,QY+QS*k/10],AX,0.5,0.5)}</g>)}
<rect x={QX+1}y={QY+1}width="4"height="4"fill={GREEN}/><circle cx={QX+3}cy={QY+3}r="10"fill="none"stroke={GREEN}strokeWidth="2.5"/>
{mt(QX+QS/2,QY+QS+22,"10,000 results; 1 winner (circled)",{size:14,color:T2})}
{p>0?<g opacity={a1}>{mt(WX,Y0+44,"win: 4,500 − 1 = 4,499",{size:17,anchor:"start",color:GREEN,bold:true})}{mt(WX,Y0+70,"lose: 0 − 1 = −1",{size:17,anchor:"start",color:RED,bold:true})}</g>:null}
{p>1?<g opacity={a2}>{mt(WX,Y0+110,"4,499 · 1/10,000 = 0.4499",{size:16,anchor:"start"})}{mt(WX,Y0+134,"(−1) · 9,999/10,000 = −0.9999",{size:16,anchor:"start"})}{mt(WX,Y0+162,"expected net gain: −0.55 dollars",{size:17,anchor:"start",bold:true,color:RED})}</g>:null}
{p>2?<g opacity={a3}>{mt(WX,Y0+202,"paid 10,000",{size:15,anchor:"start",color:ORANGE})}<rect x={WX+110}y={Y0+188}width={10000*BS}height="18"fill={ORANGE}fillOpacity="0.4"stroke={ORANGE}/>
{mt(WX,Y0+230,"back 4,500",{size:15,anchor:"start",color:GREEN})}<rect x={WX+110}y={Y0+216}width={4500*BS}height="18"fill={GREEN}fillOpacity="0.4"stroke={GREEN}/>
{mt(WX,Y0+266,"−5,500 ÷ 10,000 = −0.55 per bet",{size:17,anchor:"start",bold:true,color:RED})}</g>:null}
</g>)}`,
  caps: [
    'A $1$ dollar bet on four digits: $10,000$ equally likely results, and exactly $1$ of them wins $4,500$ dollars.',
    'Net gains: a win gives $4,500~−~1~=~4,499$; a loss gives $0~−~1~=~−1$. Keep the minus sign with the $1$.',
    'Multiply and add, with brackets on the negative: $0.4499~+~(−0.9999)~=~−0.55$ dollars per bet.',
    'Check with $10,000$ bets: pay $10,000$, collect about $4,500$. A net of $−5,500$ over $10,000$ bets is $−0.55$ per bet.',
  ],
};
