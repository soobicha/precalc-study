module.exports = {
  id: 'u10l10_four', body: 300,
  caps: [
    'Picture (a): the curve runs through a solid dot at c. There is a value, both sides head for it, and they match. Continuous.',
    'Picture (b): take the dot away and leave an open circle. The sides still head for the same height, but f(c) does not exist. Check 1 fails.',
    'Picture (c): slide the right part down. The left part ends at a solid dot, the right part starts at an open circle. Two different heights, so there is no limit. Check 2 fails.',
    'Picture (d): the curve is whole again apart from an open circle, and the dot sits higher up. A value and a limit both exist, but they are different numbers. Check 3 fails.',
  ],
  consts: `const CX=2.5;function fc(x){return 1.4+0.55*Math.sin(1.5*x)+0.12*x}function PX(x){return 50+x*54}function PY(y){return Y0+250-y*62}
function cur(a,b,sh){let s="";for(let i=0;i<=40;i++){const x=a+(b-a)*i/40;s=s+(i?"L":"M")+PX(x).toFixed(1)+" "+PY(fc(x)+sh).toFixed(1)}return s}
function hole(x,y){return(<circle cx={PX(x)}cy={PY(y)}r="6"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}
function yn(x,y,lab,ok){return(<g>{mt(x,y,lab,{size:16,anchor:"start"})}{mt(x+190,y,ok?"yes":"no",{size:16,anchor:"start",bold:true,color:ok?GREEN:ORANGE})}</g>)}`,
  scene: `function scene(p){const u2=seg(p,2),u3=seg(p,3);const sh=p>2?-0.9*(1-Math.min(1,u3*3)):-0.9*u2;const lift=0.9*u3;const yc=fc(CX);const X=400;const st=p>2?3:p>1?2:p>0?1:0;const nm=st===0?"(a)":st===1?"(b)":st===2?"(c)":"(d)";return(<g>
{ln([PX(0)-10,PY(0)],[PX(5)+10,PY(0)],AX,1.4)}{ln([PX(CX),PY(0)-4],[PX(CX),PY(0)+4],AX,1.4)}{mt(PX(CX),PY(0)+20,"*c*",{size:15})}
{ln([PX(CX),PY(0)],[PX(CX),PY(yc+sh)-8],"var(--cds-chart-grid)",1,1,"3 4")}
<path d={cur(0,CX,0)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={cur(CX,5,sh)}fill="none"stroke={AX}strokeWidth="2.5"/>
{st===0?dot([PX(CX),PY(yc)],AX,6):null}{st===1?hole(CX,yc):null}{st===2?<g>{hole(CX,yc+sh)}{dot([PX(CX),PY(yc)],AX,6)}</g>:null}{st===3?<g>{hole(CX,yc)}{dot([PX(CX),PY(yc+lift)],PURPLE,6)}</g>:null}
{mt(X,Y0+34,"picture "+nm,{size:20,anchor:"start",bold:true})}
{yn(X,Y0+80,"1. a value  *f*(*c*)",st!==1)}{yn(X,Y0+116,"2. a two-sided limit",st!==2)}{yn(X,Y0+152,"3. the two match",st===0)}
{mt(X,Y0+200,st===0?"continuous":st===1?"not continuous: no value":st===2?"not continuous: a jump":"not continuous: value off the curve",{size:16,anchor:"start",bold:true,color:st===0?GREEN:ORANGE})}
{st===1||st===3?mt(X,Y0+226,"(removable)",{size:15,anchor:"start",color:T2}):null}
</g>)}`,
};
