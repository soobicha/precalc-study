module.exports = {
  id: 'u8l5_kfirst', body: 300,
  consts: `const NM="ABCDEFGHIJKLM".split(""),PX=k=>36+36*k,PY=Y0+212,WX=520,KI=10;
const ST=[[150,Y0+60],[230,Y0+60],[310,Y0+60]];
function pos(k,p){const u=seg(p,2),v=seg(p,3);if(k===KI){return[lerp(PX(k),ST.at(0).at(0),u),lerp(PY,ST.at(0).at(1)+4,u)]}if(k===2){return[lerp(PX(k),ST.at(1).at(0),v),lerp(PY,ST.at(1).at(1)+4,v)]}if(k===7){return[lerp(PX(k),ST.at(2).at(0),v),lerp(PY,ST.at(2).at(1)+4,v)]}return[PX(k),PY]}`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);return(<g>
{ST.map((s,j)=><g key={"t"+j}><rect x={s.at(0)-30}y={s.at(1)-28}width="60"height="62"rx="8"fill="none"stroke={AX}strokeWidth="2"strokeDasharray="6 4"/>{mt(s.at(0),s.at(1)+52,"seat "+(j+1),{size:13,color:T2})}</g>)}
{mt(30,PY+44,"13 team members",{size:14,anchor:"start",color:T2})}
{NM.map((n,k)=><g key={"v"+k} opacity={p>3&&k!==KI&&k!==2&&k!==7?0.35:1}><circle cx={pos(k,p).at(0)}cy={pos(k,p).at(1)}r="15"fill={k===KI&&p>1?RED:k!==KI&&p>2&&(k===2||k===7)?BLUE:"var(--cds-chart-reference-tint)"}fillOpacity={k===KI&&p>1?0.2:k!==KI&&p>2&&(k===2||k===7)?0.15:1}stroke={k===KI&&p>1?RED:AX}strokeWidth="2"/>{mt(pos(k,p).at(0),pos(k,p).at(1)+5,n,{size:15,bold:true})}</g>)}
{p>0?<g opacity={a1}>{mt(WX,Y0+40,"all teams of 3:",{size:16,anchor:"start",color:T2})}{mt(WX,Y0+66,"(13 · 12 · 11)/(3 · 2 · 1)",{size:17,anchor:"start"})}{mt(WX,Y0+90,"= 1716/6 = 286",{size:19,anchor:"start",bold:true})}</g>:null}
{p>1?<g opacity={a2}>{mt(WX,Y0+130,"K goes in first",{size:16,anchor:"start",color:RED})}</g>:null}
{p>2?<g opacity={a3}>{mt(WX,Y0+160,"2 more from the other 12:",{size:15,anchor:"start",color:BLUE})}{mt(WX,Y0+184,"(12 · 11)/2 = 66",{size:19,anchor:"start",bold:true,color:BLUE})}</g>:null}
{p>3?<g opacity={a4}>{mt(WX,Y0+226,"66/286 = 33/143",{size:18,anchor:"start"})}{mt(WX,Y0+252,"= (3 · 11)/(13 · 11) = 3/13",{size:18,anchor:"start",bold:true,color:GREEN})}</g>:null}
{p>4?<g opacity={fade(p,5)}>{mt(WX,Y0+286,"3 seats shared by 13: 3/13 each",{size:15,anchor:"start",color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'A manager picks $3$ of $13$ team members at random. What is the chance that one particular person, K, is picked?',
    'All possible teams: order does not matter, so count groups. $13$~choose~$3$~$=~286$.',
    'Teams with K: put K on the team first. Now only the other two seats are left to decide.',
    'Fill those $2$ seats from the $12$ people who are left: $12$~choose~$2$~$=~66$ teams contain K. (C and H are just one example.)',
    'Probability: $66/286$. Halve both to get $33/143$, then cancel the common factor $11$: $3/13$.',
    'Check: $3$ seats are shared fairly among $13$ people, so each person’s chance is $3/13$. The trick: fix what must be in, then choose the rest.',
  ],
};
