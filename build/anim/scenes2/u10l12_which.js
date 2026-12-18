const XY=require('../xy.js');
module.exports = {
  id: 'u10l12_which', body: 300,
  caps: [
    'Removable: both sides head for the same height, $2$, but the value $f(1)$ sits up at $4$.',
    'Slide the stray dot down to $2$, the height both sides head for, and the gap closes.',
    'Jump: the left side heads for $2$, the right side for $−2$. Put the dot at $2$ and it matches the left only; at $−2$, the right only. No single value works.',
    'Asymptotic: both sides climb without bound. Wherever the dot goes, the curve passes it and keeps going. There is no height to aim for.',
  ],
  consts: XY(100,"Y0+160",30,-2,4,-4,4,{skipX:[1],skipY:[1]})+`
function hole(P){return(<circle cx={P.at(0)}cy={P.at(1)}r="6"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}
function asy(a,b){let s="";for(let i=0;i<=40;i++){const x=a+(b-a)*i/40;const y=0.5/((x-1)*(x-1));s=s+(i?"L":"M")+g(x,y).at(0).toFixed(1)+" "+g(x,y).at(1).toFixed(1)}return s}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3);const st=p>2?2:p>1?1:0;const X=330;const yd=lerp(4,2,u1);const yj=0.5>u2?2:-2;const ya=lerp(1,3.6,u3);return(<g>{grid()}{mt(g(1,0).at(0)+8,g(1,0).at(1)+16,"1",{size:12,color:T2,anchor:"start"})}
{st===0?<g>{ln(g(-1.4,0.08),g(3.8,4.24),AX,2.5)}{hole(g(1,2))}{dot(g(1,yd),u1>0.99?GREEN:PURPLE,7)}{mt(X,Y0+30,"removable",{size:20,anchor:"start",bold:true})}{mt(X,Y0+70,"both sides head for 2",{size:16,anchor:"start"})}{p>0?<g opacity={fade(p,1)}>{mt(X,Y0+110,"set the value to 2:  fixed",{size:17,anchor:"start",bold:true,color:GREEN})}</g>:null}</g>:null}
{st===1?<g opacity={fade(p,2)}>{ln(g(-1.8,-0.8),g(1,2),AX,2.5)}{ln(g(1,-2),g(3.8,0.8),AX,2.5)}{hole(g(1,2))}{hole(g(1,-2))}{dot(g(1,yj),PURPLE,7)}{mt(X,Y0+30,"jump",{size:20,anchor:"start",bold:true})}{mt(X,Y0+70,"left heads for 2,  right for −2",{size:16,anchor:"start"})}{mt(X,Y0+100,"value "+(yj>0?"2:  matches the left only":"−2:  matches the right only"),{size:16,anchor:"start",color:PURPLE})}{mt(X,Y0+140,"no single value works",{size:17,anchor:"start",bold:true,color:ORANGE})}</g>:null}
{st===2?<g opacity={fade(p,3)}><path d={asy(-1.8,0.65)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={asy(1.35,3.8)}fill="none"stroke={AX}strokeWidth="2.5"/>{ln(g(1,0.4),g(1,4.3),T2,1.5,1,"5 4")}{dot(g(1,ya),PURPLE,7)}{mt(X,Y0+30,"asymptotic",{size:20,anchor:"start",bold:true})}{mt(X,Y0+70,"both sides climb without bound",{size:16,anchor:"start"})}{mt(X,Y0+100,"value "+ya.toFixed(1)+":  the curve goes past it",{size:16,anchor:"start",color:PURPLE})}{mt(X,Y0+140,"no height to aim for",{size:17,anchor:"start",bold:true,color:ORANGE})}</g>:null}
</g>)}`,
};
