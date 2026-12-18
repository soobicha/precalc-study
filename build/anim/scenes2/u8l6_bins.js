module.exports = {
  id: 'u8l6_bins', body: 300,
  consts: `const OUT=["HHH","HHT","HTH","HTT","THH","THT","TTH","TTT"],XV=[3,2,2,1,2,1,1,0],JV=[0,0,1,0,2,1,2,0],CNT=[1,3,3,1];
const TX0=k=>50+58*k,TY=Y0+36,BX=v=>110+105*v,BASE=Y0+252,CH=32,WX=560;
function cpos(k,p){const u=seg(p,2);return[lerp(TX0(k),BX(XV.at(k)),u),lerp(TY,BASE-CH*(JV.at(k)+1)+CH/2,u)]}`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);return(<g>
{p>1?<g opacity={a2}>{ln([60,BASE],[520,BASE],AX,2,1)}{CNT.map((c,v)=><g key={"x"+v}>{mt(BX(v),BASE+24,"X = "+v,{size:16})}</g>)}</g>:null}
{p>2?<g opacity={a3}>{CNT.map((c,v)=><g key={"b"+v}><rect x={BX(v)-33}y={BASE-CH*c}width="66"height={CH*c}fill={BLUE}fillOpacity="0.22"stroke={BLUE}strokeWidth="2"/>{mt(BX(v),BASE-CH*c-10,c+"/8",{size:19,bold:true,color:BLUE})}</g>)}</g>:null}
{OUT.map((o,k)=><g key={"o"+k} opacity={p>2?1-0.75*a3:1}><rect x={cpos(k,p).at(0)-27}y={cpos(k,p).at(1)-13}width="54"height="26"rx="5"fill="var(--cds-chart-reference-tint)"stroke={AX}strokeWidth="1.5"/>{mt(cpos(k,p).at(0),cpos(k,p).at(1)+6,o,{size:15})}</g>)}
{p>0&&2>p?<g opacity={a1*(1-seg(p,2))}>{OUT.map((o,k)=><g key={"n"+k}>{mt(TX0(k),TY+36,XV.at(k)+" H",{size:15,bold:true,color:RED})}</g>)}</g>:null}
{p>2?<g opacity={a3}>{CNT.map((c,v)=><g key={"r"+v}>{mt(WX,Y0+110+28*v,"P(X = "+v+") = "+c+"/8",{size:17,anchor:"start"})}</g>)}</g>:null}
{p>3?<g opacity={a4}>{mt(WX,Y0+236,"1 + 3 + 3 + 1 = 8,",{size:16,anchor:"start",color:GREEN})}{mt(WX,Y0+258,"so the total is 8/8 = 1",{size:16,anchor:"start",bold:true,color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'Flip a fair coin $3$ times. There are $2³~=~8$ equally likely outcomes. Let $X$ be the number of heads.',
    'Count the heads in each outcome. HTH has $2$ heads, so it gives $X~=~2$.',
    'Drop each outcome into the bin for its value of $X$. The bins hold $1$, $3$, $3$ and $1$ outcomes.',
    'Each bin’s share of the $8$ outcomes is its probability. The stacks become the bars of the bar graph.',
    'The heights add to $8/8~=~1$, as every distribution must. Bars sit only at $0$, $1$, $2$, $3$: $X$ is discrete.',
  ],
};
