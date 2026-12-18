module.exports = {
  id: 'u2l8_bar', body: 320,
  caps: [
    'The treadle bar: its height is *B*$($*t*$) = 90 − 12$~sin$(5$*t*$)$ cm, *t* seconds after Alvaro starts. Left: the bar. Right: its height over time.',
    'As time runs, the bar goes up and down between $78$ and $102$~cm, a full cycle every $2π/5 ≈ 1.26$ seconds.',
    '$95 = 90 − 12$~sin$(5$*t*$)$: the output $95$ is given, the time is unknown. The bar is at $95$~cm at many times (dots), so the solution set has infinitely many times.',
    '*y*~$= 90 − 12$~sin$(π/2)$: sin$(π/2) = 1$, the biggest a sine can be. Subtract $12~×~1$: $90 − 12 = 78$, the lowest height. The minus sign turns the biggest sine into the smallest height.',
  ],
  consts: `const GX=190,GW=520,TT=Y0+22,K=7,TM=2.6;const gx=t=>GX+GW*t/TM;const gy=h=>TT+(106-h)*K;const Bf=t=>90-12*Math.sin(5*t);const PI=Math.PI;const ts95=[0.714,1.171,1.971,2.428],tmin=[PI/10,PI/10+2*PI/5],tmax=[3*PI/10,3*PI/10+2*PI/5];`,
  scene: `function scene(p){const tt=p<=1?TM*seg(p,1):TM;let path="";const n=Math.max(2,Math.round(240*tt/TM));for(let i=0;i<=n;i++){const t=tt*i/n;path+=(i?" L ":"M ")+gx(t)+" "+gy(Bf(t))}const f2=fade(p,2),f3=fade(p,3);const gh=p<=1?Bf(tt):p<=2?lerp(Bf(TM),95,seg(p,2)):lerp(95,78,seg(p,3));return(<g>
{ln([GX,gy(74)],[GX+GW+8,gy(74)],AX,1.2)}{ln([GX,gy(74)],[GX,gy(106)],AX,1.2)}
{[78,90,95,102].map(v=><g key={v}>{ln([GX-5,gy(v)],[GX,gy(v)],AX,1.2)}{mt(GX-9,gy(v)+5,""+v,{size:14,color:T2,anchor:"end"})}</g>)}
{[0.5,1,1.5,2,2.5].map(v=><g key={"t"+v}>{ln([gx(v),gy(74)],[gx(v),gy(74)+5],AX,1.2)}{mt(gx(v),gy(74)+20,""+v,{size:14,color:T2})}</g>)}
{mt(GX+GW+14,gy(74)+5,"*t*",{size:16,color:T2,anchor:"start"})}
{ln([GX,gy(90)],[GX+GW,gy(90)],AX,1,0.6,"4 5")}
<rect x="70"y={gy(106)}width="44"height={gy(74)-gy(106)}fill="none"stroke={AX}strokeWidth="1"/>
<rect x="76"y={gy(gh)}width="32"height={gy(74)-gy(gh)}fill={GRAY}fillOpacity="0.35"/>{ln([66,gy(gh)],[118,gy(gh)],RED,5)}
{mt(92,gy(74)+22,Math.round(gh)+" cm",{size:15})}
<path d={path}fill="none"stroke={BLUE}strokeWidth="2.6"/>
{p>0&&p<=1?dot([gx(tt),gy(Bf(tt))],RED,6):null}
{p>1?<g opacity={f2*(1-0.6*f3)}>{ln([GX,gy(95)],[GX+GW,gy(95)],GREEN,2,1,"7 5")}{ts95.map((t,i)=><g key={"c"+i}>{dot([gx(t),gy(95)],GREEN,6)}</g>)}{mt(GX+GW,TT-8,"95 cm: infinitely many times",{size:15,color:GREEN,anchor:"end"})}</g>:null}
{p>2?<g opacity={f3}>{tmin.map((t,i)=><g key={"m"+i}>{dot([gx(t),gy(78)],ORANGE,7)}</g>)}{mt(GX+6,TT-8,"sin(5*t*) = 1 gives the lowest: 90 − 12 = 78",{size:15,color:ORANGE,anchor:"start"})}{tmax.map((t,i)=><g key={"x"+i}>{dot([gx(t),gy(102)],T2,5)}</g>)}{mt(gx(tmax.at(0))+12,gy(102)-4,"sin(5*t*) = −1: 102 (highest)",{size:14,color:T2,anchor:"start"})}</g>:null}</g>)}`,
};
