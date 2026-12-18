module.exports = {
  id: 'u8l8_fix', body: 300,
  consts: `const CS=30,G1=70,G2=430,GY=Y0+40;const CELLS=Array.from({length:36},(x,k)=>k);function sm(k){return Math.floor(k/6)+(k%6)+2}
function w1(k,p){const s=sm(k);if(s===7){return 1}if(s===10){return 2}if(s===11){return 2}if(s===12){if(p>0){return 2}}return 0}function w2(k){const s=sm(k);if(7>s){return 1}if(s>7){return 2}return 0}
function wf(md,k,p){if(md===1){return w1(k,p)}return w2(k)}function grid(gx,md,p,op,keyp,hk){return CELLS.map(k=><g key={keyp+k}><rect x={gx+CS*(k%6)}y={GY+CS*Math.floor(k/6)}width={CS}height={CS}fill={wf(md,k,p)===1?GREEN:wf(md,k,p)===2?PURPLE:"var(--cds-chart-reference-tint)"}fillOpacity={wf(md,k,p)>0?0.4*op:1}stroke={hk===k?RED:AX}strokeWidth={hk===k?3:1}/>{mt(gx+CS*(k%6)+CS/2,GY+CS*Math.floor(k/6)+CS/2+5,String(sm(k)),{size:13,color:wf(md,k,p)===1?GREEN:wf(md,k,p)===2?PURPLE:T2})}</g>)}`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3);return(<g>
{grid(G1,1,p,1,"a",p>0?35:-1)}
{mt(G1+3*CS,GY+6*CS+26,p>0?"Fix 1: 7 against 10, 11 or 12":"original: 7 against 10 or 11",{size:15})}
{mt(G1+3*CS,GY+6*CS+50,p>0?"6 cells against 6: fair":"6 cells against 5",{size:16,bold:true,color:p>0?GREEN:RED})}
{p>1?<g opacity={a2}>{grid(G2,2,p,a2,"b",-1)}{mt(G2+3*CS,GY+6*CS+26,"Fix 2: 6 or less against 8 or more",{size:15})}</g>:null}
{p>2?<g opacity={a3}>{mt(G2+3*CS,GY+6*CS+50,"1+2+3+4+5 = 15 against 15: fair",{size:16,bold:true,color:GREEN})}{CELLS.filter(k=>sm(k)===7).map(k=><rect key={"m"+k}x={G2+CS*(k%6)+2}y={GY+CS*Math.floor(k/6)+2}width={CS-4}height={CS-4}fill="none"stroke={RED}strokeWidth="2"strokeDasharray="4 3"/>)}</g>:null}
</g>)}`,
  caps: [
    'The chore rule gives the first roommate $6$ cells (sum $7$) and the second only $5$ (sums $10$ and $11$). The second is $1$ cell short.',
    'Fix 1: give the second roommate $12$ as well. Sum $12$ has exactly $1$ cell, so now it is $6$ cells against $6$.',
    'Fix 2: a sum of $6$ or less for the first roommate, $8$ or more for the second, and $7$ means roll again.',
    'Each side has $1~+~2~+~3~+~4~+~5~=~15$ cells: the grid is a mirror image across the $7$ diagonal. Fair.',
  ],
};
