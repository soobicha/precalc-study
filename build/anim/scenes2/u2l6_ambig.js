module.exports = {
  id: 'u2l6_ambig', body: 290,
  caps: [
    'Example~B: angle~*C*~$=~25°$, *BC*~$=~11$, *AB*~$=~5$. Corner~*A* sits somewhere on the bottom line. Side~*AB* hangs from~*B* like a gate of length~$5$.',
    'Swing the gate. It touches the bottom line in two places, so two different triangles fit the same three facts.',
    'Far spot: angle~*A*~$≈~68.4°$. This is what sin⁻¹ on the calculator gives (it always answers under $90°$).',
    'Near spot: angle~*A*~$≈~180°~−~68.4°~=~111.6°$. It has the same sine, since sin~$111.6°$~=~sin~$68.4°$.',
    'Both triangles are real. Look at the picture: if angle~*A* is drawn obtuse (over $90°$), use $180°$ minus the calculator’s value.',
  ],
  consts: `const BY=Y0+250,K=40,Cv=[60,BY];const at=(P,a,r)=>[P.at(0)+r*Math.cos(a*Math.PI/180),P.at(1)-r*Math.sin(a*Math.PI/180)];const ang=(P,a0,a1,r,c,op)=>{let d="M "+P.at(0)+" "+P.at(1);for(let i=0;i<=24;i++){const q=at(P,a0+(a1-a0)*i/24,r);d+=" L "+q.at(0)+" "+q.at(1)}return<path d={d+" Z"}fill={c}fillOpacity={op}/>};const arcP=(P,a0,a1,r)=>{let d="";for(let i=0;i<=40;i++){const q=at(P,a0+(a1-a0)*i/40,r);d+=(i?" L ":"M ")+q.at(0)+" "+q.at(1)}return d};`,
  scene: `function scene(p){const Bv=at(Cv,25,11*K),A1=at(Bv,-111.6,5*K),A2=at(Bv,-68.4,5*K);const u=seg(p,1);const g=p<=1?(u<0.25?lerp(-90,-30,u/0.25):lerp(-30,-150,(u-0.25)/0.75)):p<=2?lerp(-150,-68.4,seg(p,2)):lerp(-68.4,-111.6,seg(p,3));const Ag=at(Bv,g,5*K);const arcEnd=p>=1?-150:u>0.25?g:-30;const d2=p>=1||u>0.49?1:0,d1=p>=1||u>0.76?1:0;const gOp=p<=1?0:p<=2?fade(p,2):p<=3?1-seg(p,3):0;const oOp=p<=2?0:fade(p,3);const f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);return(<g>
{ln([30,BY],[740,BY],TX,2)}
{gOp>0?poly([Cv,Bv,A2],GREEN,0.15*gOp):null}{oOp>0?poly([Cv,Bv,A1],ORANGE,0.15*oOp):null}
{on(p,4)?<g opacity={f4}>{poly([Cv,Bv,A2],GREEN,0.1)}{ln(Bv,A2,GREEN,2,1,"6 5")}{ang(A2,111.6,180,28,GREEN,0.4)}{mt(A2.at(0)-44,BY-14,"68.4°",{size:15,color:GREEN})}</g>:null}
{p>0&&(p>=1||u>0.25)?<path d={arcP(Bv,-30,arcEnd,5*K)}fill="none"stroke={T2}strokeWidth="1.5"strokeDasharray="4 4"/>:null}
{ang(Cv,0,25,60,PURPLE,0.35)}{mt(at(Cv,12,80).at(0),at(Cv,12,80).at(1)+6,"25°",{size:16,color:PURPLE})}
{ln(Cv,Bv,PURPLE,4)}{mt(at(Cv,25,5.5*K).at(0)-6,at(Cv,25,5.5*K).at(1)-12,"11",{size:19,color:PURPLE})}
{ln(Bv,Ag,ORANGE,5)}{dot(Ag,ORANGE,5)}{mt((Bv.at(0)+Ag.at(0))/2+(g>-90?14:-14),(Bv.at(1)+Ag.at(1))/2,"5",{size:19,color:ORANGE,anchor:g>-90?"start":"end"})}
{d1?<g>{dot(A1,TX,4)}{mt(A1.at(0),BY+24,"*A*",{size:18})}</g>:null}{d2?<g>{dot(A2,TX,4)}{mt(A2.at(0),BY+24,"*A*",{size:18})}</g>:null}
{gOp>0?<g opacity={gOp}>{ang(A2,111.6,180,28,GREEN,0.45)}{mt(A2.at(0)-44,BY-14,"68.4°",{size:15,color:GREEN})}</g>:null}
{oOp>0?<g opacity={oOp}>{ang(A1,68.4,180,28,ORANGE,0.45)}{mt(A1.at(0)-22,BY-40,"111.6°",{size:15,color:ORANGE})}</g>:null}
{mt(Cv.at(0)-6,BY+24,"*C*",{size:19})}{mt(Bv.at(0)+14,Bv.at(1)-4,"*B*",{size:19,anchor:"start"})}
{mt(530,Y0+40,"sin⁻¹(0.930) = 68.4°",{anchor:"start",size:17,color:GREEN,op:f2})}
{mt(530,Y0+72,"180° − 68.4° = 111.6°",{anchor:"start",size:17,color:ORANGE,op:f3})}</g>)}`,
};
