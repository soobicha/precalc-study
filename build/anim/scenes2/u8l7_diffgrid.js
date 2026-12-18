module.exports = {
  id: 'u8l7_diffgrid', body: 300,
  consts: `const GX=120,GY=Y0+60,CS=64,DC=[GREEN,ORANGE,PURPLE],CNT=[3,4,2],BX=v=>440+90*v,BASE=Y0+260,BH=44;
const CELLS=Array.from({length:9},(x,k)=>k);function dv(k){const r=Math.floor(k/3),c=k%3;return r>c?r-c:c-r}`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);return(<g>
{mt(GX+1.5*CS,GY-30,"die 1",{size:15,color:RED})}{mt(GX-46,GY+1.5*CS+5,"die 2",{size:15,color:BLUE})}
{[0,1,2].map(i=><g key={"h"+i}>{mt(GX+CS*i+CS/2,GY-8,String(i+1),{size:17,bold:true,color:RED})}{mt(GX-14,GY+CS*i+CS/2+6,String(i+1),{size:17,bold:true,color:BLUE})}</g>)}
{CELLS.map(k=><g key={"c"+k}><rect x={GX+CS*(k%3)}y={GY+CS*Math.floor(k/3)}width={CS}height={CS}fill={p>1?DC.at(dv(k)):"var(--cds-chart-reference-tint)"}fillOpacity={p>1?0.25*a2:1}stroke={AX}strokeWidth="1.5"/>{p>0?mt(GX+CS*(k%3)+CS/2,GY+CS*Math.floor(k/3)+CS/2+7,String(dv(k)),{size:22,bold:true,color:p>1?DC.at(dv(k)):TX,op:a1}):null}</g>)}
{p>0?<g opacity={a1}>{mt(GX,GY+3*CS+30,"die 1 = 3, die 2 = 1:  3 − 1 = 2, not 1 − 3",{size:15,anchor:"start",color:T2})}</g>:null}
{p>2?<g opacity={a3}>{ln([400,BASE],[660,BASE],AX,2,1)}{CNT.map((c,v)=><g key={"b"+v}><rect x={BX(v)-26}y={BASE-BH*c*seg(p,3)}width="52"height={BH*c*seg(p,3)}fill={DC.at(v)}fillOpacity="0.3"stroke={DC.at(v)}strokeWidth="2"/>{mt(BX(v),BASE-BH*c-10,c+"/9",{size:18,bold:true,color:DC.at(v)})}{mt(BX(v),BASE+22,"D = "+v,{size:15})}</g>)}</g>:null}
{p>1&&3>p?<g opacity={a2*(1-fade(p,3))}>{CNT.map((c,v)=><g key={"n"+v}>{mt(440,Y0+80+32*v,"D = "+v+": "+c+" cells",{size:18,anchor:"start",color:DC.at(v),bold:true})}</g>)}</g>:null}
{p>3?<g opacity={a4}>{mt(420,Y0+40,"3 + 4 + 2 = 9 cells, total 9/9 = 1",{size:16,anchor:"start",color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'Roll two fair 3-sided dice. Each cell of the grid is one equally likely pair, so there are $3~·~3~=~9$ cells.',
    'In each cell write the non-negative difference: larger minus smaller. For a $3$ and a $1$ that is $3~−~1~=~2$, never $1~−~3~=~−2$.',
    'Colour by value. $D~=~0$ on the diagonal ($3$ cells), $D~=~1$ next to it ($4$ cells), $D~=~2$ in the two far corners ($2$ cells).',
    'Each count over $9$ is a probability: $P(D~=~0)~=~3/9$, $P(D~=~1)~=~4/9$, $P(D~=~2)~=~2/9$.',
    'The $9$ cells are equally likely, but the values $0$, $1$, $2$ are not. Check: $3~+~4~+~2~=~9$, so the total is $1$.',
  ],
};
