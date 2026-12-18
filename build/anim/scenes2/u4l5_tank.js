module.exports = {
  id: 'u4l5_tank', iv: true, body: 270,
  caps: [
    'A tank holds $30$ L of gas that is $18%$ ethanol, so it has $0.18 × 30 = 5.4$ L of ethanol (orange). We pour in *v* liters of $25%$ gas. Target: $20%$.',
    'Pour in $6$ L. Ethanol: $5.4 + 0.25 × 6 = 6.9$ L. Total: $36$ L. Concentration: $6.9/36 ≈ 19.2%$. Closer, but not there yet.',
    'Pour in $12$ L in all. Ethanol: $5.4 + 3 = 8.4$ L. Total: $42$ L. Then $8.4/42~=~0.20$: exactly $20%$.',
    'The algebra agrees. Multiply $(5.4 + 0.25v)/(30 + v) = 0.20$ by $(30 + v)$, distributing $0.20$ over both terms. Then $0.05v = 0.6$, so *v*~$= 12$.',
    'Keep pouring and the mix creeps toward $25%$ but never gets there: at *v*~$= 100$ it is $30.4/130 ≈ 23.4%$. The $25%$ line is a horizontal asymptote.',
  ],
  scene: `function scene(p){const vs=[0,6,12,12,100];const m=Math.min(4,Math.max(1,Math.ceil(p-0.0001)));const v=p<=0?0:lerp(vs.at(m-1),vs.at(m),seg(p,m));
const eth=5.4+0.25*v,tot=30+v,c=eth/tot;const f3=fade(p,3);
const r1=x=>String(Math.round(x*10)/10);const r2=x=>String(Math.round(x*100)/100);
const k=Math.min(3.2,200/tot);const TX0=40,TW=120,base=Y0+240;
const GX0=490,GW=240;const gx=w=>GX0+GW*w/100;const gy=q=>Y0+250-(q-0.17)*1600;const C=w=>(5.4+0.25*w)/(30+w);
let d="";for(let i=0;i<=100;i++){d+=(i?" L ":"M ")+gx(i)+" "+gy(C(i))}
return(<g>
<rect x={TX0}y={base-212}width={TW}height="212"fill="none"stroke={AX}strokeWidth="1.5"/>
<rect x={TX0+1}y={base-tot*k}width={TW-2}height={tot*k}fill={BLUE}opacity="0.13"/>
<rect x={TX0+1}y={base-eth*k}width={TW-2}height={eth*k}fill={ORANGE}opacity="0.75"/>
{mt(TX0+TW/2,base+22,r1(tot)+" L in all",{size:15,color:T2})}
{mt(200,Y0+30,"*v* = "+r1(v)+" L added",{size:18,anchor:"start"})}
{mt(200,Y0+64,"ethanol: 5.4 + 0.25*v* = "+r2(eth)+" L",{size:16,color:ORANGE,anchor:"start"})}
{mt(200,Y0+92,"total: 30 + *v* = "+r1(tot)+" L",{size:16,anchor:"start"})}
{mt(200,Y0+126,"concentration = "+(c*100).toFixed(1)+"%",{size:18,bold:true,color:BLUE,anchor:"start"})}
{p>2?<g opacity={f3}>{mt(200,Y0+172,"5.4 + 0.25*v* = 0.2(30 + *v*)",{size:16,color:PURPLE,anchor:"start"})}{mt(200,Y0+198,"5.4 + 0.25*v* = 6 + 0.2*v*",{size:16,color:PURPLE,anchor:"start"})}{mt(200,Y0+224,"0.05*v* = 0.6,  *v* = 12",{size:16,bold:true,color:PURPLE,anchor:"start"})}</g>:null}
{mt(GX0,Y0+88,"concentration as *v* grows",{size:14,color:T2,anchor:"start"})}
{ln([GX0,gy(0.17)],[GX0+GW+6,gy(0.17)],AX,1.3)}{ln([GX0,gy(0.17)],[GX0,gy(0.262)],AX,1.3)}
{ln([GX0,gy(0.2)],[GX0+GW,gy(0.2)],GREEN,1.8,1,"5 4")}{ln([GX0,gy(0.25)],[GX0+GW,gy(0.25)],RED,1.8,1,"5 4")}
{[[0.18,"18%"],[0.2,"20%"],[0.25,"25%"]].map(q=><g key={"y"+q.at(1)}>{mt(GX0-11,gy(q.at(0))+4,q.at(1),{size:13,color:T2,anchor:"end"})}</g>)}
{[0,12,100].map(w=><g key={"x"+w}>{ln([gx(w),gy(0.17)],[gx(w),gy(0.17)+5],AX,1.2)}{mt(gx(w),gy(0.17)+20,String(w),{size:13,color:T2})}</g>)}
{mt(GX0+GW,gy(0.25)-7,"never reached",{size:13,bold:true,color:RED,anchor:"end"})}
<path d={d}fill="none"stroke={BLUE}strokeWidth="2.2"opacity="0.5"/>
{dot([gx(v),gy(c)],BLUE,6)}
</g>)}`,
};
