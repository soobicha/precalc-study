const XY=require('../xy.js');
module.exports = {
  id: 'u10l2_cover', body: 300,
  consts: XY(40,"Y0+262",36,0,9,0,6,{})+`
function fv(k,x){if(k===0){return x}if(k===1){return 7-x}return 1+(x-6)*(x-6)/2}
function fpath(k,a,b){let s="";for(let i=0;i<=40;i++){const x=a+(b-a)*i/40;const q=g(x,fv(k,x));s=s+(i?"L":"M")+q.at(0).toFixed(1)+" "+q.at(1).toFixed(1)}return s}
function tr(p,m,a,kl,kr){const u=seg(p,m);const xl=a-1.4*Math.pow(0.003,u),xr=a+1.4*Math.pow(0.003,u);return(<g>{dot(g(xl,fv(kl,xl)),BLUE,6)}<circle cx={g(xr,fv(kr,xr)).at(0)}cy={g(xr,fv(kr,xr)).at(1)}r="9"fill="none"stroke={RED}strokeWidth="3"/>{mt(410,Y0+236,"from the left:  *x* = "+xl.toFixed(3)+",  height "+fv(kl,xl).toFixed(3),{size:15,anchor:"start",color:BLUE})}{mt(410,Y0+260,"from the right: *x* = "+xr.toFixed(3)+",  height "+fv(kr,xr).toFixed(3),{size:15,anchor:"start",color:RED})}</g>)}`,
  scene: `function scene(p){const sx=2.0>p?lerp(6,4,seg(p,2)):lerp(4,2,seg(p,3));const sxx=1.0>=p?6:sx;return(<g>
{grid()}<path d={fpath(0,0,2)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={fpath(1,2,4)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={fpath(2,4,8.8)}fill="none"stroke={AX}strokeWidth="2.5"/>
{dot(g(2,2),AX,6)}<circle cx={g(2,5).at(0)}cy={g(2,5).at(1)}r="6"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/><circle cx={g(4,3).at(0)}cy={g(4,3).at(1)}r="6"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>
{p>0?<rect x={g(sxx,0).at(0)-9}y={g(0,6.3).at(1)}width="18"height={g(0,0.2).at(1)-g(0,6.3).at(1)}fill={GRAY}fillOpacity={0.5*fade(p,1)}/>:null}
{p>0?(p>1.001?null:<g opacity={fade(p,1)}>{tr(p,1,6,2,2)}</g>):null}
{p>1?(p>2.001?null:<g opacity={fade(p,2)}>{tr(p,2,4,1,2)}</g>):null}
{p>2?<g opacity={fade(p,3)}>{tr(p,3,2,0,1)}</g>:null}
{p>0?<g opacity={fade(p,1)}>{mt(410,Y0+34,"At *x* = 6: left 1, right 1",{size:16,anchor:"start"})}{mt(410,Y0+56,"limit 1, and *f*(6) = 1",{size:16,anchor:"start",color:GREEN})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(410,Y0+94,"At *x* = 4: left 3, right 3",{size:16,anchor:"start"})}{mt(410,Y0+116,"limit 3, but *f*(4) is undefined",{size:16,anchor:"start",color:GREEN})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(410,Y0+154,"At *x* = 2: left 2, right 5",{size:16,anchor:"start"})}{mt(410,Y0+176,"no limit, even though *f*(2) = 2",{size:16,anchor:"start",color:RED})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{ln(g(2,2),g(2,5),ORANGE,2,1,"5 4")}{mt(410,Y0+206,"the value never decides the limit",{size:16,anchor:"start",bold:true,color:ORANGE})}</g>:null}
</g>)}`,
  caps: [
    'One graph, three interesting spots: $x~=~6$ (a smooth low point), $x~=~4$ (a hole) and $x~=~2$ (a jump).',
    'Cover $x~=~6$ and trace in. Blue from the left and red from the right both head for height $1$, so the limit is $1$.',
    'Move the cover to the hole at $x~=~4$. Both sides head for height $3$, so the limit is $3$, though $f(4)$ is undefined.',
    'Move the cover to $x~=~2$. From the left the heights head for $2$, from the right for $5$. They disagree: no limit.',
    'The filled dot gives $f(2)~=~2$, but it never rescues the limit. Cover the point, then read each side.',
  ],
};
