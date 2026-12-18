module.exports = {
  id: 'u8l8_chore', body: 300,
  consts: `const GX=96,GY=Y0+44,CS=38,WX=380;const CELLS=Array.from({length:36},(x,k)=>k);
function sm(k){return Math.floor(k/6)+(k%6)+2}function who(k){const s=sm(k);if(s===7){return 1}if(s===10||s===11){return 2}return 0}`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);function fc(k){const w=who(k);if(w===1&&p>0){return GREEN}if(w===2&&p>1){return PURPLE}return "var(--cds-chart-reference-tint)"}function fo(k){const w=who(k);if(w===1&&p>0){return 0.35*a1}if(w===2&&p>1){return 0.35*a2}return p>3&&w===0?0.4:1}return(<g>
{mt(GX+3*CS,GY-26,"die 1",{size:14,color:RED})}{mt(GX-40,GY+3*CS+5,"die 2",{size:14,color:BLUE})}
{[0,1,2,3,4,5].map(i=><g key={"h"+i}>{mt(GX+CS*i+CS/2,GY-8,String(i+1),{size:15,bold:true,color:RED})}{mt(GX-12,GY+CS*i+CS/2+5,String(i+1),{size:15,bold:true,color:BLUE})}</g>)}
{CELLS.map(k=><g key={"c"+k}><rect x={GX+CS*(k%6)}y={GY+CS*Math.floor(k/6)}width={CS}height={CS}fill={fc(k)}fillOpacity={fo(k)}stroke={AX}strokeWidth="1"/>{mt(GX+CS*(k%6)+CS/2,GY+CS*Math.floor(k/6)+CS/2+6,String(sm(k)),{size:15,bold:who(k)>0&&p>who(k)-1,color:who(k)===1&&p>0?GREEN:who(k)===2&&p>1?PURPLE:T2})}</g>)}
{p>0?<g opacity={a1}>{mt(WX,Y0+60,"first roommate: sum 7",{size:17,anchor:"start",color:GREEN})}{mt(WX,Y0+84,"6 cells",{size:17,anchor:"start",bold:true,color:GREEN})}</g>:null}
{p>1?<g opacity={a2}>{mt(WX,Y0+124,"second roommate: sum 10 or 11",{size:17,anchor:"start",color:PURPLE})}{mt(WX,Y0+148,"3 + 2 = 5 cells",{size:17,anchor:"start",bold:true,color:PURPLE})}</g>:null}
{p>2?<g opacity={a3}>{mt(WX,Y0+192,"6/36 against 5/36",{size:19,anchor:"start",bold:true})}{mt(WX,Y0+216,"1 sum against 2 sums looked even",{size:15,anchor:"start",color:T2})}</g>:null}
{p>3?<g opacity={a4}>{mt(WX,Y0+256,"25 cells: roll again. Not fair.",{size:17,anchor:"start",bold:true,color:RED})}</g>:null}
</g>)}`,
  caps: [
    'Two fair dice give $36$ equally likely cells. Each cell shows the sum of the two dice.',
    'A sum of $7$ means the first roommate dusts. That is one whole diagonal: $6$ cells.',
    'A sum of $10$ or $11$ means the second roommate dusts: $3~+~2~=~5$ cells.',
    'Compare cells, not sums. One sum against two sums looked balanced, but it is $6$ cells against $5$.',
    'The other $25$ cells mean roll again. The rule is not fair: it leans against the first roommate.',
  ],
};
