module.exports = {
  id: 'u4l4_elim', iv: true, body: 250,
  caps: [
    'Which graph could be $f(x) = (2x² − 2x − 4)/(x² − 3x − 4)$? Check one feature at a time, and rule out any graph that gets it wrong.',
    'Leading terms: $2x²/x² = 2$, so the graph must level off at *y*~$= 2$ (green). Graph B levels off at $−2$: ruled out.',
    'Constant terms: $f(0) = −4/(−4) = 1$, so the graph must cross the *y*-axis at $1$ (orange). Graph C crosses at $−1$: ruled out.',
    'Bottom: $x² − 3x − 4 = (x − 4)(x + 1)$, so the graph must break at *x*~$= 4$ and at *x*~$= −1$. Graph D has its asymptote at *x*~$= 1$: ruled out.',
    'Only A is left. It levels off at $2$, crosses at $1$, has an asymptote at *x*~$=~4$, and a hole at *x*~$= −1$, where $(x + 1)$ cancels.',
  ],
  scene: `function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);
function fv(k,x){if(k===0){return 2*(x-2)/(x-4)}if(k===1){return-2*(x+2)/(x-4)}if(k===2){return 2*(x+2)/(x-4)}return(2*x-1)/(x-1)}
const VA=[4,4,4,1],HA=[2,-2,2,2],YI=[1,1,-1,1],NM=["A","B","C","D"];
const PW=170,PT=Y0+44,sx=11.5,sy=9.5;
function out(k){if(k===1){return f1}if(k===2){return f2}if(k===3){return f3}return 0}
const why=["","levels off at −2","crosses at −1","no break at *x* = 4"];
const panel=k=>{const ox=24+185*k+5*sx;const oy=PT+8*sy;const gg=(a,b)=>[ox+sx*a,oy-sy*b];
function br(a,b){let d="";let pen=false;for(let i=0;i<=160;i++){const v=a+(b-a)*i/160;const y=fv(k,v);if(8>=y&&y>=-6&&Math.abs(v+1)>0.18){d+=(pen?" L ":"M ")+gg(v,y).join(" ");pen=true}else{pen=false}}return d}
const o=out(k);const va=VA.at(k);const hy=fv(k,-1);
return<g key={"p"+k}><g opacity={1-0.75*o}>
<rect x={ox-5*sx}y={PT}width={PW}height={14*sy}rx="6"fill="none"stroke="var(--cds-chart-grid)"/>
{ln(gg(-5,0),gg(9.5,0),AX,1.1)}{ln(gg(0,-6),gg(0,8),AX,1.1)}
{ln(gg(-5,HA.at(k)),gg(9.5,HA.at(k)),p>0?GREEN:GRAY,p>0?2:1.4,1,"5 4")}
{ln(gg(va,8),gg(va,-6),p>2?RED:GRAY,p>2?2:1.4,1,"5 4")}
<path d={br(-5,va-0.03)}fill="none"stroke={BLUE}strokeWidth="2.2"/><path d={br(va+0.03,9.5)}fill="none"stroke={BLUE}strokeWidth="2.2"/>
<circle cx={gg(-1,hy).at(0)}cy={gg(-1,hy).at(1)}r="4"fill="none"stroke={BLUE}strokeWidth="1.8"/>
{p>1?<g opacity={f2}>{dot(gg(0,YI.at(k)),ORANGE,5)}</g>:null}
</g>
{mt(ox-5*sx+PW/2,PT-10,NM.at(k),{size:18,bold:true,color:k===0&&p>3?GREEN:TX})}
{o>0?<g opacity={o}>{ln([ox-5*sx+20,PT+20],[ox-5*sx+PW-20,PT+14*sy-20],RED,3)}{ln([ox-5*sx+PW-20,PT+20],[ox-5*sx+20,PT+14*sy-20],RED,3)}{mt(ox-5*sx+PW/2,PT+14*sy+24,why.at(k),{size:15,bold:true,color:RED})}</g>:null}
{k===0&&p>3?<g opacity={f4}>{mt(ox-5*sx+PW/2,PT+14*sy+24,"fits every clue",{size:15,bold:true,color:GREEN})}</g>:null}
</g>};
return(<g>{[0,1,2,3].map(panel)}</g>)}`,
};
