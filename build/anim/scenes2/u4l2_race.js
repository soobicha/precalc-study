module.exports = {
  id: 'u4l2_race', iv: true, body: 230,
  caps: [
    'Race the two terms of $7x² − 2x$. At *x*~$= 1$: $7x² = 7$ and $2x = 2$. The small term is still a big share, about $29%$ of the big one.',
    'At *x*~$= 10$: $7x² = 700$, $2x = 20$. Now $2x$ is under $3%$ of $7x²$.',
    'At *x*~$= 100$: $70,000$ against $200$. The $2x$ term is about $0.3%$: you can barely see its bar.',
    'At *x*~$= 1,000$: $7,000,000$ against $2,000$. Subtracting $2x$ hardly changes anything. For huge *x*, the highest power (the leading term) is all that matters.',
  ],
  scene: `function scene(p){const es=[0,1,2,3];const m=Math.min(3,Math.max(1,Math.ceil(p-0.0001)));const e=p<=0?0:lerp(es.at(m-1),es.at(m),seg(p,m));const x=Math.pow(10,e);
const big=7*x*x,sm=2*x;const W=440,L=150;const r=sm/big;
const fmt=v=>v>=100?Math.round(v).toLocaleString("en-US"):String(Math.round(v*10)/10);
const pct=100*r;const ps=pct>=10?Math.round(pct)+"%":pct>=1?pct.toFixed(1)+"%":pct.toFixed(2)+"%";
return(<g>
{mt(30,Y0+40,"*x* = "+fmt(x),{size:20,anchor:"start"})}
{mt(L-12,Y0+95,"7*x*²",{size:19,color:PURPLE,anchor:"end"})}
<rect x={L}y={Y0+77}width={W}height="26"fill={PURPLE}opacity="0.8"/>
{mt(L+W+10,Y0+96,fmt(big),{size:16,color:PURPLE,anchor:"start"})}
{mt(L-12,Y0+145,"2*x*",{size:19,color:ORANGE,anchor:"end"})}
<rect x={L}y={Y0+127}width={Math.max(0.5,W*r)}height="26"fill={ORANGE}opacity="0.85"/>
{mt(L+Math.max(0.5,W*r)+10,Y0+146,fmt(sm),{size:16,color:ORANGE,anchor:"start"})}
{mt(30,Y0+200,"2*x* is "+ps+" of 7*x*²",{size:19,bold:true,anchor:"start"})}
</g>)}`,
};
