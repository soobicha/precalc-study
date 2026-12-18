module.exports = {
  id: 'u8l9_ticket', body: 300,
  consts: `const X0=170,PX=150,R1=Y0+50,R2=Y0+120,BH=36;`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3);return(<g>
{mt(X0-12,R1+BH/2+6,"paid",{size:17,anchor:"end"})}{mt(X0-12,R2+BH/2+6,"returned",{size:17,anchor:"end"})}
<rect x={X0}y={R1}width={2*PX}height={BH}fill={ORANGE}fillOpacity="0.35"stroke={ORANGE}strokeWidth="1.5"/>
<rect x={X0}y={R2}width={0.95*PX}height={BH}fill={GREEN}fillOpacity="0.35"stroke={GREEN}strokeWidth="1.5"/>
{mt(X0+2*PX+10,R1+BH/2+6,p>0?"2,000 dollars":"2 dollars",{size:17,anchor:"start",color:ORANGE,bold:true})}
{mt(X0+0.95*PX+10,R2+BH/2+6,p>0?"950 dollars":"0.95 dollars (average)",{size:17,anchor:"start",color:GREEN,bold:true})}
{p>0?<g opacity={a1}>{mt(X0,R1-14,"1,000 tickets: every amount times 1,000",{size:15,anchor:"start",color:T2})}</g>:null}
{p>1?<g opacity={a2}>{ln([X0+0.95*PX,R2+BH+14],[X0+2*PX,R2+BH+14],RED,3,1,"6 4")}{ln([X0+0.95*PX,R2+BH+6],[X0+0.95*PX,R2+BH+22],RED,2)}{ln([X0+2*PX,R2+BH+6],[X0+2*PX,R2+BH+22],RED,2)}
{mt(X0,R2+BH+50,"net gain = 950 − 2,000 = −1,050 dollars",{size:18,anchor:"start",bold:true,color:RED})}{mt(X0,R2+BH+74,"per ticket: −1,050 ÷ 1,000 = −1.05",{size:16,anchor:"start",color:T2})}</g>:null}
{p>2?<g opacity={a3}>{mt(X0,R2+BH+112,"Not a gain of 950: 950 is money back, and the gap is a loss.",{size:16,anchor:"start",bold:true})}</g>:null}
</g>)}`,
  caps: [
    'A ticket costs $2$ dollars. Its expected return, the prize money that comes back, is $0.95$ dollars per ticket on average.',
    'Now $1,000$ people each buy one ticket. Together they pay $2,000$ dollars and get back about $950$ dollars.',
    'Net gain is what comes back minus what was paid: $950~−~2,000~=~−1,050$ dollars, about $−1.05$ per ticket.',
    'The tempting trap: $950$ is the total return, not a net gain of $950$. The gap between the bars is the loss.',
  ],
};
