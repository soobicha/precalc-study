module.exports = {
  id: 'u5l1_hug', iv: true, body: 286,
  caps: [
    'Compare the parabola $y = x²$ (dashed) with $y = √(1~+~x²)$, the upper branch of the hyperbola $y² − x² = 1$ (solid). Near the bottom they look alike.',
    'At *x*~$= 1$: the parabola gives $1$, the hyperbola gives $√2 ≈ 1.41$. The red bar is how far the hyperbola sits above the line $y = x$: about $0.41$.',
    'At *x*~$= 3$: parabola $9$, hyperbola $√10 ≈ 3.16$, only $0.16$ above $y = x$. The parabola gets steeper; the hyperbola straightens out.',
    'At *x*~$= 6$: parabola $36$, far off the top. Hyperbola $√37 ≈ 6.08$, only $0.08$ above $y = x$: the red bar has almost vanished.',
    'At *x*~$= 100$: parabola $10,000$, hyperbola $≈ 100.005$. The hyperbola hugs its asymptote $y = x$; a parabola has no asymptote at all.',
  ],
  scene: `const GX=200,SU=26;
function hpath(GY){let d="";for(let i=0;i<=130;i++){const x=-6.5+i*0.1;const y=Math.sqrt(1+x*x);d+=(i===0?"M ":" L ")+(GX+x*SU).toFixed(1)+" "+(GY-y*SU).toFixed(1)}return d}
function ppath(GY){let d="";for(let i=0;i<=60;i++){const x=-3+i*0.1;const y=x*x;d+=(i===0?"M ":" L ")+(GX+x*SU).toFixed(1)+" "+(GY-y*SU).toFixed(1)}return d}
function scene(p){const GY=Y0+262;const xs=[0,1,3,6,6];const m=Math.min(4,Math.max(1,Math.ceil(p-0.0001)));const x=p<=0?0:lerp(xs.at(m-1),xs.at(m),seg(p,m));
const hy=Math.sqrt(1+x*x);const py=x*x;const P=(a,b)=>[GX+a*SU,GY-b*SU];
const rows=[["1","1","1.414","0.414"],["3","9","3.162","0.162"],["6","36","6.083","0.083"],["100","10,000","100.005","0.005"]];const cx=[440,520,612,704];
return(<g>
{ln([GX-6.6*SU,GY],[GX+6.6*SU,GY],AX,1.5)}{ln([GX,GY+6],[GX,GY-9.4*SU],AX,1.5)}
{mt(GX+6.6*SU,GY+20,"*x*",{size:17,color:T2,anchor:"end"})}{mt(GX+10,GY-9*SU,"*y*",{size:17,color:T2,anchor:"start"})}
{ln(P(0,0),P(6.5,6.5),GRAY,2,1,"2 5")}{ln(P(0,0),P(-6.5,6.5),GRAY,2,1,"2 5")}
<path d={ppath(GY)}fill="none"stroke={ORANGE}strokeWidth="3"strokeDasharray="8 6"/>
<path d={hpath(GY)}fill="none"stroke={PURPLE}strokeWidth="3.2"/>
{mt(GX-6.4*SU,GY-8*SU,"*y* = −*x*",{size:15,color:T2,anchor:"start"})}{mt(GX+6.4*SU,GY-8*SU,"*y* = *x*",{size:15,color:T2,anchor:"end"})}
{p>0?<g opacity={fade(p,1)}>{ln(P(x,0),P(x,x),GRAY,1,1,"3 3")}{9>=py?dot(P(x,py),ORANGE,4):null}{ln(P(x,x),P(x,hy),RED,7)}{dot(P(x,hy),PURPLE,3.5)}</g>:null}
{mt(cx.at(0),Y0+34,"*x*",{size:17,color:T2})}{mt(cx.at(1),Y0+34,"*x*²",{size:17,color:ORANGE})}{mt(cx.at(2),Y0+34,"√(1 + *x*²)",{size:17,color:PURPLE})}{mt(cx.at(3),Y0+34,"above *y* = *x*",{size:15,color:RED})}
{ln([404,Y0+44],[744,Y0+44],AX,1)}
{rows.map((r,i)=>p>i?<g key={i}opacity={fade(p,i+1)}>{r.map((v,j)=><g key={j}>{mt(cx.at(j),Y0+76+i*40,v,{size:18,bold:j===3,color:j===3?RED:TX})}</g>)}</g>:null)}
</g>)}`,
};
