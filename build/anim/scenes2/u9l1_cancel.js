module.exports = {
  id: 'u9l1_cancel', body: 300,
  consts: `const COL=[210,300,390,480,580,680],RT=Y0+50,RB=Y0+110,TOPT=["*a*","+ *ar*","+ *ar*^2^","+ ⋯","+ *ar*^*n*−1^"],BOT=["−*ar*","−*ar*^2^","− ⋯","−*ar*^*n*−1^","−*ar*^*n*^"],I5=[0,1,2,3,4];`,
  scene: `function scene(p){const u=seg(p,1);const g=fade(p,2);const a3=fade(p,3);return(<g>
{mt(150,RT,"*S*ₙ =",{size:20,anchor:"end"})}
{I5.map(i=><g key={"t"+i}opacity={i===0?1:1-0.65*g}>{mt(COL.at(i),RT,TOPT.at(i),{size:20})}</g>)}
{p>0?<g opacity={fade(p,1)}>{mt(150,RB,"−*rS*ₙ =",{size:20,anchor:"end",color:RED})}
{I5.map(i=><g key={"b"+i}opacity={i===4?1:1-0.65*g}>{mt(lerp(COL.at(i),COL.at(i+1),u),lerp(RT,RB,u),BOT.at(i),{size:20,color:RED})}</g>)}</g>:null}
{p>1?<g opacity={g}>{[1,2,3,4].map(i=><g key={"z"+i}><rect x={COL.at(i)-40}y={RT-26}width="80"height={RB-RT+38}fill="none"stroke={AX}strokeWidth="1.5"strokeDasharray="5 4"/>{mt(COL.at(i),RB+34,"0",{size:18,bold:true,color:T2})}</g>)}</g>:null}
{p>2?<g opacity={a3}><rect x={COL.at(0)-30}y={RT-26}width="60"height="36"fill={GREEN}fillOpacity="0.2"stroke={GREEN}strokeWidth="2"/><rect x={COL.at(5)-40}y={RB-26}width="80"height="36"fill={GREEN}fillOpacity="0.2"stroke={GREEN}strokeWidth="2"/>
{mt(110,Y0+196,"*S*ₙ − *rS*ₙ = *a* − *ar*^*n*^",{size:19,anchor:"start"})}{mt(110,Y0+228,"*S*ₙ(1 − *r*) = *a*(1 − *r*^*n*^)",{size:19,anchor:"start"})}{mt(110,Y0+262,"*S*ₙ = *a*(1 − *r*^*n*^) ÷ (1 − *r*),  when *r* ≠ 1",{size:19,anchor:"start",bold:true,color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'Write the sum with one term per column: $Sₙ~=~a~+~ar~+~ar^2^~+~⋯~+~ar^n−1^$.',
    'Multiply every term by $−r$. Each power moves one column right: $a$ becomes $−ar$, and $ar$ becomes $−ar^2^$.',
    'Add the two rows. Every middle column holds a term and its negative, so it adds to $0$.',
    'Only $a$ and $−ar^n^$ survive. Factor both sides, then divide by $1~−~r$: $Sₙ~=~a(1~−~r^n^)/(1~−~r)$.',
  ],
};
