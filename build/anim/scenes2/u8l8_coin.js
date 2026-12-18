module.exports = {
  id: 'u8l8_coin', body: 300,
  consts: `const SX=90,SY=Y0+36,SS=230,PP=0.6,WX=420;const XP=SX+SS*PP,YP=SY+SS*PP;`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3);const u=seg(p,2);return(<g>
<rect x={SX}y={SY}width={SS}height={SS}fill="var(--cds-chart-reference-tint)"stroke={AX}strokeWidth="2"/>
{p>2?<g opacity={a3}><rect x={SX}y={SY}width={SS*PP}height={SS*PP}fill={GRAY}fillOpacity="0.35"/><rect x={XP}y={YP}width={SS*(1-PP)}height={SS*(1-PP)}fill={GRAY}fillOpacity="0.35"/>{mt(SX+SS*PP/2,SY+SS*PP/2+6,"HH",{size:17,color:T2})}{mt(XP+SS*(1-PP)/2,YP+SS*(1-PP)/2+6,"TT",{size:17,color:T2})}</g>:null}
{p>0?<g opacity={a1}>{ln([XP,SY],[XP,SY+SS],AX,2,1,"6 4")}{ln([SX,YP],[SX+SS,YP],AX,2,1,"6 4")}
{mt(SX+SS*PP/2,SY-10,"H  0.6",{size:15,color:RED})}{mt(XP+SS*(1-PP)/2,SY-10,"T  0.4",{size:15,color:RED})}
{mt(SX-10,SY+SS*PP/2+5,"H 0.6",{size:15,anchor:"end",color:BLUE})}{mt(SX-10,YP+SS*(1-PP)/2+5,"T 0.4",{size:15,anchor:"end",color:BLUE})}
{mt(SX+SS/2,SY+SS+24,"first flip across, second flip down",{size:14,color:T2})}</g>:null}
{p>1?<g opacity={a2}><rect x={SX}y={YP}width={SS*PP}height={SS*(1-PP)}fill={GREEN}fillOpacity="0.4"stroke={GREEN}strokeWidth="2"/><rect x={XP}y={SY}width={SS*(1-PP)}height={SS*PP}fill={PURPLE}fillOpacity="0.4"stroke={PURPLE}strokeWidth="2"/>{mt(SX+SS*PP/2,YP+SS*(1-PP)/2+6,"HT",{size:18,bold:true,color:GREEN})}{mt(XP+SS*(1-PP)/2,SY+SS*PP/2+6,"TH",{size:18,bold:true,color:PURPLE})}
<rect x={lerp(XP,WX+10,u)}y={lerp(SY,SY+150,u)}width={lerp(SS*(1-PP),SS*PP,u)*0.6}height={lerp(SS*PP,SS*(1-PP),u)*0.6}fill={PURPLE}fillOpacity="0.25"stroke={PURPLE}strokeWidth="2"strokeDasharray="5 3"/>
<rect x={WX+10}y={SY+150}width={SS*PP*0.6}height={SS*(1-PP)*0.6}fill="none"stroke={GREEN}strokeWidth="2"/>
{mt(WX,SY+20,"HT: 0.6 · 0.4 = 0.24",{size:18,anchor:"start",bold:true,color:GREEN})}{mt(WX,SY+48,"TH: 0.4 · 0.6 = 0.24",{size:18,anchor:"start",bold:true,color:PURPLE})}{mt(WX,SY+80,"same area, turned on its side",{size:15,anchor:"start",color:T2})}{mt(WX+110,SY+180,"TH turned fits HT",{size:14,anchor:"start",color:T2})}</g>:null}
{p>2?<g opacity={a3}>{mt(WX,SY+250,"HH or TT: flip twice again. Fair for any p.",{size:16,anchor:"start",bold:true})}</g>:null}
</g>)}`,
  caps: [
    'A biased coin lands heads with chance $0.6$. Flip it twice. The whole square is all the probability, $1$.',
    'Split the square: the first flip across (H takes $0.6$ of the width), the second flip down (H takes $0.6$ of the height).',
    'HT is a $0.6$ by $0.4$ rectangle and TH a $0.4$ by $0.6$ one. Turn TH on its side and it fits HT exactly: both $0.24$.',
    'HH and TT (gray) mean flip twice again. Only HT and TH decide, and they always match, so the rule is fair even with a biased coin.',
  ],
};
