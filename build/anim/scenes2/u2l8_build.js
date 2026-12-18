module.exports = {
  id: 'u2l8_build', body: 310,
  caps: [
    'The Santiago model: *T*$($*d*$) = 7.5$~cos$(2π$*d*$/365) + 21.5$, the average high in °C, *d* days after January~7. Build it one number at a time.',
    'Midline $21.5$: the level the wave swings around (dashed). With no swing yet, the high would be $21.5°$C every day.',
    'Amplitude $7.5$: the wave swings $7.5$ above and below the midline. Highest $21.5~+~7.5~=~29°$C, lowest $21.5~−~7.5~=~14°$C.',
    'Period $2π~÷~(2π/365)~=~365$ days: one full wave per year. Watch a year go by: hottest on day $0$, coldest half a year later (day $182.5$), back to the top on day $365$.',
  ],
  consts: `const GX=80,GW=560,TT=Y0+18,K=11;const gx=d=>GX+GW*d/365;const gy=T=>TT+(32-T)*K;const PI=Math.PI;`,
  scene: `function scene(p){const a=7.5*seg(p,2);const T=d=>a*Math.cos(2*PI*d/365)+21.5;let path="";for(let i=0;i<=200;i++){const d=365*i/200;path+=(i?" L ":"M ")+gx(d)+" "+gy(T(d))}const dd=365*seg(p,3);const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3);const Td=T(dd);return(<g>
{ln([GX,gy(10)],[GX+GW+10,gy(10)],AX,1.2)}{ln([GX,gy(10)],[GX,gy(32)],AX,1.2)}
{[10,15,20,25,30].map(v=><g key={v}>{ln([GX-5,gy(v)],[GX,gy(v)],AX,1.2)}{mt(GX-9,gy(v)+5,""+v,{size:14,color:T2,anchor:"end"})}</g>)}
{[0,100,200,300,365].map(v=><g key={"d"+v}>{ln([gx(v),gy(10)],[gx(v),gy(10)+5],AX,1.2)}{mt(gx(v),gy(10)+20,""+v,{size:14,color:T2})}</g>)}
{mt(GX+GW+14,gy(10)+5,"*d*",{size:16,color:T2,anchor:"start"})}{mt(GX-40,gy(32)-2,"°C",{size:15,color:T2})}
{p>0?ln([GX,gy(21.5)],[GX+GW,gy(21.5)],PURPLE,1.8,f1,"7 5"):null}
{p>0?mt(GX+GW+8,gy(21.5)+5,"21.5",{size:15,color:PURPLE,anchor:"start",op:f1}):null}
{p>0?<path d={path}fill="none"stroke={BLUE}strokeWidth="3"opacity={f1}/>:null}
{p>1?<g opacity={f2}>{ln([gx(0)+14,gy(21.5)],[gx(0)+14,gy(21.5+a)],ORANGE,3)}{mt(gx(0)+20,gy(21.5+a/2)+5,"7.5",{size:15,color:ORANGE,anchor:"start"})}{ln([gx(182.5),gy(21.5)],[gx(182.5),gy(21.5-a)],ORANGE,3)}{mt(gx(182.5)+6,gy(21.5-a/2)+5,"7.5",{size:15,color:ORANGE,anchor:"start"})}</g>:null}
{p>=1.999?<g>{mt(gx(0)+30,gy(29)-6,"29°C (max)",{size:15,anchor:"start"})}{mt(gx(182.5),gy(14)+22,"14°C (min)",{size:15})}</g>:null}
{p>2?<g>{ln([gx(dd),gy(21.5)],[gx(dd),gy(Td)],RED,0,0)}{dot([gx(dd),gy(Td)],TX,7)}{mt(GX+GW,TT-2,"day "+Math.round(dd)+": "+Td.toFixed(1)+"°C",{size:17,bold:true,anchor:"end"})}</g>:null}
{p>2?<g opacity={f3}>{ln([gx(0),gy(10)+34],[gx(365),gy(10)+34],GREEN,2)}{ln([gx(0),gy(10)+28],[gx(0),gy(10)+40],GREEN,2)}{ln([gx(365),gy(10)+28],[gx(365),gy(10)+40],GREEN,2)}{mt(gx(182.5),gy(10)+52,"period: 365 days",{size:15,color:GREEN})}</g>:null}</g>)}`,
};
