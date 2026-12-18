module.exports = {
  id: 'u8l7_settle', body: 300,
  consts: `const TH=[0.333,0.444,0.222],R90=[0.322,0.400,0.278],R9K=[0.333,0.440,0.227],BX=v=>110+130*v,BASE=Y0+250,K=420,WX=520;
function obs(v,p){const u=seg(p,2);return lerp(R90.at(v),R9K.at(v),u)}`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3);return(<g>
{ln([40,BASE],[480,BASE],AX,2,1)}
{TH.map((t,v)=><g key={"t"+v}><rect x={BX(v)-44}y={BASE-K*t}width="40"height={K*t}fill="var(--cds-chart-reference-tint)"stroke={AX}strokeWidth="2"/>{mt(BX(v)-24,BASE-K*t-8,t.toFixed(3),{size:14,color:T2})}{mt(BX(v),BASE+22,"D = "+v,{size:15})}</g>)}
{p>0?<g opacity={a1}>{TH.map((t,v)=><g key={"o"+v}><rect x={BX(v)+4}y={BASE-K*obs(v,p)}width="40"height={K*obs(v,p)}fill={BLUE}fillOpacity="0.45"stroke={BLUE}strokeWidth="2"/>{mt(BX(v)+24,BASE-K*obs(v,p)-8,obs(v,p).toFixed(3),{size:14,bold:true,color:BLUE})}</g>)}</g>:null}
<rect x={WX}y={Y0+24}width="18"height="14"fill="var(--cds-chart-reference-tint)"stroke={AX}/>{mt(WX+26,Y0+36,"theoretical",{size:15,anchor:"start",color:T2})}
{p>0?<g opacity={a1}><rect x={WX}y={Y0+48}width="18"height="14"fill={BLUE}fillOpacity="0.45"stroke={BLUE}/>{mt(WX+26,Y0+60,p>1.5?"observed, 9,000 rolls":"observed, 90 rolls",{size:15,anchor:"start",color:BLUE})}</g>:null}
{p>0?<g opacity={a1*(1-fade(p,2))}>{mt(WX,Y0+110,"90 rolls: off by up to",{size:16,anchor:"start"})}{mt(WX,Y0+134,"0.278 − 0.222 = 0.056",{size:16,anchor:"start",bold:true,color:RED})}</g>:null}
{p>1?<g opacity={a2}>{mt(WX,Y0+110,"9,000 rolls: every bar",{size:16,anchor:"start"})}{mt(WX,Y0+134,"within about 0.005",{size:16,anchor:"start",bold:true,color:GREEN})}</g>:null}
{p>2?<g opacity={a3}>{mt(WX,Y0+190,"law of large numbers:",{size:16,anchor:"start",bold:true})}{mt(WX,Y0+214,"more trials, smaller wobble",{size:16,anchor:"start"})}</g>:null}
</g>)}`,
  caps: [
    'The theoretical distribution of the dice difference $D$ from the grid: $1/3$, $4/9$, $2/9$, about $0.333$, $0.444$, $0.222$ (light bars).',
    'A computer rolls the two dice $90$ times. The observed shares (dark bars) are $0.322$, $0.400$ and $0.278$: noticeably off.',
    'After $9,000$ rolls the shares are $0.333$, $0.440$ and $0.227$. Every dark bar is now within about $0.005$ of its light bar.',
    'Observed shares settle toward the true probabilities as the trials grow: the law of large numbers. An empirical estimate improves with more data.',
  ],
};
