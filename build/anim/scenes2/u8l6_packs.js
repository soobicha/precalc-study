module.exports = {
  id: 'u8l6_packs', body: 300,
  consts: `const PX=k=>80+120*k,PY=Y0+40,BASE=Y0+262,SC=240,WX=560;const PV=[0.2,0.16,0.128,0.512],RV=["1","0.8","0.64","0.512"];
const MS=[1,2,2,3];const PL=["0.2","0.8 · 0.2 = 0.16","0.8² · 0.2 = 0.128","0.8³ = 0.512"];
function bar(k,u,c,dark){return<g><rect x={PX(k)-30}y={BASE-SC*PV.at(k)*u}width="60"height={SC*PV.at(k)*u}fill={c}fillOpacity={dark?0.45:0.18}stroke={c}strokeWidth="2"/>{u>0.9?mt(PX(k),BASE-SC*PV.at(k)-8,String(PV.at(k)),{size:16,bold:true,color:c}):null}</g>}`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);return(<g>
{[0,1,2,3].map(k=><g key={"k"+k}><rect x={PX(k)-38}y={PY-20}width="76"height="40"rx="6"fill="var(--cds-chart-reference-tint)"stroke={AX}strokeWidth="2"/>{mt(PX(k),PY+6,"pack "+(k+1),{size:15})}{3>k?<g>{ln([PX(k)+38,PY],[PX(k)+82,PY],AX,2,p>k?1:0.3,"5 4")}{p>k?mt(PX(k)+60,PY-8,"0.8",{size:13,color:T2}):null}</g>:null}{k===0||p>k-1?mt(PX(k),PY+38,"reach: "+RV.at(k),{size:13,color:T2,op:k===0?1:fade(p,k)}):null}{mt(PX(k),BASE+22,"X = "+(k+1),{size:15})}</g>)}
{ln([30,BASE],[520,BASE],AX,2,1)}
{p>0?bar(0,seg(p,1),BLUE,p>3?false:true):null}
{p>1?<g>{bar(1,seg(p,2),RED,true)}{bar(2,seg(p,2),RED,true)}</g>:null}
{p>2?bar(3,seg(p,3),RED,true):null}
{[0,1,2,3].map(k=><g key={"f"+k}>{p>MS.at(k)-1?mt(WX,Y0+40+30*k,"P(X = "+(k+1)+") = "+PL.at(k),{size:16,anchor:"start",op:fade(p,MS.at(k))}):null}</g>)}
{p>2?<g opacity={a3}>{mt(WX,Y0+172,"check: 1 − (0.2 + 0.16 + 0.128)",{size:14,anchor:"start",color:T2})}{mt(WX,Y0+192,"= 1 − 0.488 = 0.512",{size:14,anchor:"start",color:T2})}</g>:null}
{p>3?<g opacity={a4}>{mt(WX,Y0+230,"P(X ≥ 2) = 1 − P(X = 1)",{size:17,anchor:"start",bold:true,color:RED})}{mt(WX,Y0+256,"= 1 − 0.2 = 0.8",{size:18,anchor:"start",bold:true,color:RED})}</g>:null}
</g>)}`,
  caps: [
    'Each pack holds the wanted card with chance $0.2$. Buy packs until the card appears, but stop after $4$ packs. $X$ is the number of packs bought.',
    'Pack 1 has the card with chance $0.2$, so $P(X~=~1)~=~0.2$. The other $0.8$ moves on to pack 2.',
    'Miss then hit: $0.8~·~0.2~=~0.16$. Two misses then a hit: $0.8²~·~0.2~=~0.128$.',
    'Pack 4 is bought whenever packs 1 to 3 all miss: $0.8³~=~0.512$. Check with the minus on every term: $1~−~(0.2~+~0.16~+~0.128)~=~0.512$.',
    'At least $2$ packs means $X~=~2$, $3$ or $4$ (the red bars). Faster: leave out only $X~=~1$, so $1~−~0.2~=~0.8$.',
  ],
};
