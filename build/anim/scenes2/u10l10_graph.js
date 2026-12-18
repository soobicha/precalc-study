const XY=require('../xy.js');
module.exports = {
  id: 'u10l10_graph', body: 300,
  caps: [
    'The graph of g. Check the usual statements at $x~=~−2$, $x~=~1$ and $x~=~4$, in order: one-sided limits, two-sided limit, value, continuity.',
    'At $x~=~−2$: both sides close in on $1$, and $g(−2)~=~1$. The sharp corner is fine. Corners are allowed; gaps are not. Continuous.',
    'At $x~=~1$: both sides close in on $2$ (the open circle), but the solid dot says $g(1)~=~−1$. Three statements are true, and only continuity fails.',
    'At $x~=~4$: the left side heads for $3$, the right side for $1$. Both one-sided limits exist, the two-sided limit does not, $g(4)~=~3$, and g is not continuous.',
  ],
  consts: XY(160,"Y0+160",30,-4,6,-2,4,{skipX:[-2,1,4]})+`
function hole(P){return(<circle cx={P.at(0)}cy={P.at(1)}r="6"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}
function gv(x){return -2>=x?1-1.5*(x+2):4>=x?1+(x+2)/3:1-2*(x-4)/3}
function yn(x,y,lab,ok){return(<g>{mt(x,y,lab,{size:15,anchor:"start"})}{mt(x+236,y,ok?"yes":"no",{size:15,anchor:"start",bold:true,color:ok?GREEN:ORANGE})}</g>)}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3);const st=p>2?3:p>1?2:p>0?1:0;const c=st===1?-2:st===2?1:4;const u=st===1?u1:st===2?u2:u3;const d=0.9*Math.pow(10,-1.5*u);const xl=c-d,xr=c+d;const yr=gv(xr);const L=st===1?"1":st===2?"2":"3",R=st===3?"1":L,V=st===1?"1":st===2?"−1":"3";const X=380;return(<g>{grid()}
{ln(g(-4,4),g(-2,1),AX,2.5)}{ln(g(-2,1),g(4,3),AX,2.5)}{ln(g(4,1),g(5.5,0),AX,2.5)}{hole(g(1,2))}{dot(g(1,-1),AX,6)}{dot(g(4,3),AX,6)}{hole(g(4,1))}
{mt(g(-2,0).at(0),g(-2,0).at(1)+16,"−2",{size:12,color:T2})}{mt(g(1,0).at(0)+8,g(1,0).at(1)+16,"1",{size:12,color:T2})}{mt(g(4,0).at(0),g(4,0).at(1)+16,"4",{size:12,color:T2})}
{st>0?<g opacity={st===1?fade(p,1):st===2?fade(p,2):fade(p,3)}>{ln(g(c,0.2),g(c,4.3),PURPLE,1.5,1,"5 4")}{ln(g(c,-0.75),g(c,-2.3),PURPLE,1.5,1,"5 4")}
{0.98>u?<g>{dot(g(xl,gv(xl)),BLUE,6)}{dot(g(xr,yr),RED,6)}</g>:null}
{mt(X,Y0+24,"at  *x* = "+String(c).replace("-","−"),{size:18,anchor:"start",bold:true,color:PURPLE})}
{mt(X,Y0+52,"left heads for "+L+",  right for "+R+",  value "+V,{size:15,anchor:"start",color:T2})}
{yn(X,Y0+92,"both one-sided limits exist",true)}{yn(X,Y0+122,"the two-sided limit exists",st!==3)}{yn(X,Y0+152,"g is defined there",true)}{yn(X,Y0+182,"g is continuous there",st===1)}
{mt(X,Y0+222,st===1?"a corner is not a gap":st===2?"limit 2 is not the value −1":"3 and 1 differ: no limit",{size:16,anchor:"start",bold:true,color:st===1?GREEN:ORANGE})}</g>:null}
</g>)}`,
};
