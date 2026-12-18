module.exports = {
  id: 'u2l6_orion', body: 350,
  caps: [
    'Home and two stars, drawn to scale: Alnitak $736$ light years away, Mintaka $915$, with $3°$ between them. The gap *x* is across from the $3°$.',
    'Two sides and the angle between them: law of cosines. *x*²~$=~736²~+~915²~−~2(736)(915)$~cos~$3°$.',
    'The first part is big: $736²~+~915²~=~1,378,921$.',
    'The correction takes almost all of it away: $1,346,880~×$~cos~$3°~≈~1,345,034$, because cos~$3°~≈~0.9986$ is nearly~$1$.',
    'Only a sliver is left: *x*²~$≈~33,887$, so *x*~$≈~184$ light years.',
    'Round cos~$3°$ to $1$ too early and the sliver shrinks to $32,041$, giving *x*~$=~179$. Keep full precision until the end.',
  ],
  consts: `const S=0.5,Hm=[40,Y0+120];const at=(P,a,r)=>[P.at(0)+r*Math.cos(a*Math.PI/180),P.at(1)-r*Math.sin(a*Math.PI/180)];const ang=(P,a0,a1,r,c,op)=>{let d="M "+P.at(0)+" "+P.at(1);for(let i=0;i<=24;i++){const q=at(P,a0+(a1-a0)*i/24,r);d+=" L "+q.at(0)+" "+q.at(1)}return<path d={d+" Z"}fill={c}fillOpacity={op}/>};const BX=60,BW=640,TOT=1378921,bw=v=>BW*v/TOT;`,
  scene: `function scene(p){const Mi=at(Hm,10,915*S),Al=at(Hm,13,736*S);const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4),f5=fade(p,5);const late=p>4.5;const cor=lerp(1345034,1346880,seg(p,5));const lw=bw(cor)*seg(p,3);const y1=Y0+205,y2=Y0+245;const left=TOT-cor;return(<g>
{poly([Hm,Al,Mi],GRAY,0.12)}{ang(Hm,10,13,110,ORANGE,0.6)}{mt(at(Hm,1,128).at(0),at(Hm,1,128).at(1)+8,"3°",{size:16,color:ORANGE,anchor:"start"})}
{ln(Hm,Al,PURPLE,2.5)}{ln(Hm,Mi,PURPLE,2.5)}{ln(Al,Mi,GREEN,4)}
{dot(Hm,TX,5)}{mt(Hm.at(0),Hm.at(1)+24,"home",{size:16})}
{dot(Al,TX,5)}{mt(Al.at(0)-8,Al.at(1)-10,"Alnitak",{size:16,anchor:"end"})}
{dot(Mi,TX,5)}{mt(Mi.at(0)+10,Mi.at(1)+4,"Mintaka",{size:16,anchor:"start"})}
{mt(at(Hm,13,240).at(0)-6,at(Hm,13,240).at(1)-10,"736",{size:16,color:PURPLE})}{mt(at(Hm,10,300).at(0)+4,at(Hm,10,300).at(1)+22,"915",{size:16,color:PURPLE})}
{mt((Al.at(0)+Mi.at(0))/2,(Al.at(1)+Mi.at(1))/2-16,on(p,4)?"*x* ≈ "+(late?"179":"184"):"*x*",{size:18,color:GREEN})}
{mt(560,Y0+60,"(drawn to scale)",{size:15,color:T2,anchor:"start"})}
{mt(40,Y0+168,"*x*² = 736² + 915² − 2(736)(915) cos 3°",{anchor:"start",size:18,op:f1})}
{on(p,2)?<g opacity={f2}><rect x={BX}y={y1}width={BW}height="24"fill={PURPLE}fillOpacity="0.35"stroke={PURPLE}/>{mt(BX+BW,y1-8,"736² + 915² = 1,378,921",{anchor:"end",size:16,color:PURPLE})}</g>:null}
{on(p,3)?<g opacity={f3}><rect x={BX}y={y2}width={lw}height="24"fill={ORANGE}fillOpacity="0.45"stroke={ORANGE}/>{mt(BX,y2+46,"take away "+(late?"1,346,880 × 1 = 1,346,880":"1,346,880 × 0.9986 ≈ 1,345,034"),{anchor:"start",size:16,color:ORANGE})}</g>:null}
{on(p,4)?<g opacity={f4}><rect x={BX+bw(cor)}y={y1-5}width={bw(left)}height="34"fill={GREEN}fillOpacity="0.85"/>{mt(BX+BW,y2+46,"left over (green): *x*² ≈ "+(late?"32,041":"33,887"),{anchor:"end",size:17,bold:true,color:GREEN})}</g>:null}
{mt(BX,y2+86,"*x* ≈ √33,887 ≈ 184 light years",{anchor:"start",size:18,bold:true,color:GREEN,op:f4*(1-f5)})}
{mt(BX,y2+86,"rounded too early: √32,041 = 179, about 5 light years off",{anchor:"start",size:18,bold:true,op:f5})}</g>)}`,
};
