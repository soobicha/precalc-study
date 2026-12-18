const XY=require('../xy.js');
module.exports = {
  id: 'u10l1_approach', body: 300,
  consts: XY(130,"Y0+250",44,-1,3,0,5,{skipX:[1],skipY:[5]})+`
function cpath(){let s="";for(let i=0;i<=60;i++){const x=-0.6+2.85*i/60;const q=g(x,5-x*x);s=s+(i?"L":"M")+q.at(0).toFixed(1)+" "+q.at(1).toFixed(1)}return s}
const TL=[["0.9","4.19"],["0.99","4.0199"],["0.999","4.001999"]],TR=[["1.1","3.79"],["1.01","3.9799"],["1.001","3.997999"]];`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2);const a3=fade(p,3),a4=fade(p,4);const xl=1-0.6*Math.pow(0.0167,u1),xr=1+0.6*Math.pow(0.0167,u2);return(<g>
{grid()}<path d={cpath()}fill="none"stroke={AX}strokeWidth="2.5"/>
<rect x={g(1,0).at(0)-7}y={g(0,5.6).at(1)}width="14"height={g(0,0).at(1)-g(0,5.6).at(1)}fill={GRAY}fillOpacity="0.45"/>{mt(g(1,0).at(0),g(0,0).at(1)+18,"*x* = 1",{size:13,color:T2})}
{p>0?<g opacity={fade(p,1)}>{dot(g(xl,5-xl*xl),BLUE,6)}{mt(360,Y0+40,"from the left:  *x* = "+xl.toFixed(3)+",  *f*(*x*) = "+(5-xl*xl).toFixed(4),{size:17,anchor:"start",color:BLUE})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{dot(g(xr,5-xr*xr),RED,6)}{mt(360,Y0+70,"from the right: *x* = "+xr.toFixed(3)+",  *f*(*x*) = "+(5-xr*xr).toFixed(4),{size:17,anchor:"start",color:RED})}</g>:null}
{p>2?<g opacity={a3}>{mt(360,Y0+112,"*x*",{size:15,color:BLUE,anchor:"start"})}{mt(430,Y0+112,"*f*(*x*)",{size:15,color:BLUE,anchor:"start"})}{mt(560,Y0+112,"*x*",{size:15,color:RED,anchor:"start"})}{mt(630,Y0+112,"*f*(*x*)",{size:15,color:RED,anchor:"start"})}
{TL.map((r,i)=><g key={"l"+i}>{mt(360,Y0+138+24*i,r.at(0),{size:16,anchor:"start"})}{mt(430,Y0+138+24*i,r.at(1),{size:16,anchor:"start"})}{mt(560,Y0+138+24*i,TR.at(i).at(0),{size:16,anchor:"start"})}{mt(630,Y0+138+24*i,TR.at(i).at(1),{size:16,anchor:"start"})}</g>)}</g>:null}
{p>3?<g opacity={a4}>{ln(g(0.05,4),g(2.6,4),GREEN,2,1,"6 5")}{mt(360,Y0+232,"both sides close in on 4",{size:18,anchor:"start",bold:true,color:GREEN})}{mt(360,Y0+262,"limit as *x* approaches 1 of (5 − *x*^2^) = 4",{size:17,anchor:"start",color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'Here is $f(x)~=~5~−~x^2^$. The input $x~=~1$ is covered: a limit never uses it.',
    'Slide in from the left. As $x$ gets closer to $1$, the height falls toward $4$.',
    'Slide in from the right. Now the height rises toward $4$.',
    'The tables say the same: $4.19,~4.0199,~4.001999$ from the left and $3.79,~3.9799,~3.997999$ from the right.',
    'Both sides close in on the same height, so the limit of $5~−~x^2^$ as $x$ approaches $1$ is $4$.',
  ],
};
