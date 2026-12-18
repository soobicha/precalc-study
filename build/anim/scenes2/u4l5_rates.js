module.exports = {
  id: 'u4l5_rates', iv: true, body: 250,
  caps: [
    'Ian rakes a lawn in $5$ hours, so his rate is $1/5$ lawn per hour. Kyandre takes $3$ hours: $1/3$ lawn per hour. Rates add; times do not.',
    'After $1$ hour, Ian has done $1/5$ and Kyandre $1/3$. Working together they have done $1/5 + 1/3 = 3/15 + 5/15 = 8/15$ of one lawn.',
    'Together they finish when $(8/15)t = 1$, so *t*~$= 15/8$ hours, which is $1$ hour $52.5$ minutes.',
    'Kyandre alone finishes at $3$ hours, later than the team. The team time must be less than the faster worker’s time.',
    'Ian alone needs all $5$ hours. Even his slow rate helps: added to Kyandre’s, it cuts $3$ hours down to $1.875$.',
  ],
  scene: `function scene(p){const ts=[0,1,1.875,3,5];const m=Math.min(4,Math.max(1,Math.ceil(p-0.0001)));const t=p<=0?0:lerp(ts.at(m-1),ts.at(m),seg(p,m));
const X=200,W=420;const tt=Math.min(t,1.875);const fin=t>=1.8749;
const r3=x=>String(Math.round(x*1000)/1000);
const bar=(y,lab,sub,fr,col,done,key)=><g key={key}>{mt(X-12,y+6,lab,{size:17,anchor:"end"})}{mt(X-12,y+26,sub,{size:14,color:T2,anchor:"end"})}<rect x={X}y={y-12}width={W}height="30"rx="4"fill="none"stroke={AX}strokeWidth="1.3"/><rect x={X}y={y-12}width={W*Math.min(1,fr)}height="30"rx="4"fill={col}opacity="0.75"/>{fr>=0.9999?mt(X+W+10,y+9,"done at "+done+" h",{size:15,bold:true,color:GREEN,anchor:"start"}):mt(X+W+10,y+9,Math.round(100*fr)+"% done",{size:15,color:T2,anchor:"start"})}</g>;
return(<g>
{mt(X,Y0+26,"*t* = "+r3(t)+" h"+(Math.abs(t-1.875)>0.001?"":"  = 1 h 52.5 min"),{size:19,bold:true,anchor:"start"})}
{bar(Y0+76,"Ian","1/5 lawn per hour",t/5,PURPLE,"5","i")}
{bar(Y0+136,"Kyandre","1/3 lawn per hour",t/3,ORANGE,"3","k")}
<g>{mt(X-12,Y0+202,"together",{size:17,bold:true,anchor:"end"})}{mt(X-12,Y0+222,"8/15 lawn per hour",{size:14,color:T2,anchor:"end"})}
<rect x={X}y={Y0+184}width={W}height="30"rx="4"fill="none"stroke={AX}strokeWidth="1.3"/>
<rect x={X}y={Y0+184}width={W*tt/5}height="30"fill={PURPLE}opacity="0.75"/><rect x={X+W*tt/5}y={Y0+184}width={W*tt/3}height="30"fill={ORANGE}opacity="0.75"/>
{fin?mt(X+W+10,Y0+205,"done at 15/8 h",{size:15,bold:true,color:GREEN,anchor:"start"}):mt(X+W+10,Y0+205,Math.round(100*8*t/15)+"% done",{size:15,color:T2,anchor:"start"})}</g>
</g>)}`,
};
