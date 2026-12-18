const XY=require('../xy.js');
module.exports = {
  id: 'u10l1_moved', body: 300,
  consts: XY(110,"Y0+265",48,0,3,0,5,{skipY:[4]})+`
function qpath(){let s="";for(let i=0;i<=50;i++){const x=2.3*i/50;const q=g(x,x*x);s=s+(i?"L":"M")+q.at(0).toFixed(1)+" "+q.at(1).toFixed(1)}return s}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2);const a3=fade(p,3),a4=fade(p,4);const xl=2-0.6*Math.pow(0.00167,u1),xr=2+0.3*Math.pow(0.0033,u2);return(<g>
{grid()}<path d={qpath()}fill="none"stroke={AX}strokeWidth="2.5"/>
<circle cx={g(2,4).at(0)}cy={g(2,4).at(1)}r="6"fill="none"stroke={AX}strokeWidth="2"/>{dot(g(2,1),AX,6)}
{mt(g(2,1).at(0)+12,g(2,1).at(1)+5,"*g*(2) = 1",{size:15,anchor:"start"})}
{p>2?<g opacity={a3}><rect x={g(2,0).at(0)-7}y={g(0,5.4).at(1)}width="14"height={g(0,0).at(1)-g(0,5.4).at(1)}fill={GRAY}fillOpacity="0.5"/></g>:null}
{p>0?<g opacity={fade(p,1)}>{dot(g(xl,xl*xl),BLUE,6)}{mt(330,Y0+40,"from the left:  *x* = "+xl.toFixed(3)+",  *g*(*x*) = "+(xl*xl).toFixed(4),{size:17,anchor:"start",color:BLUE})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{dot(g(xr,xr*xr),RED,6)}{mt(330,Y0+70,"from the right: *x* = "+xr.toFixed(3)+",  *g*(*x*) = "+(xr*xr).toFixed(4),{size:17,anchor:"start",color:RED})}</g>:null}
{p>2?<g opacity={a3}>{ln(g(0,4),g(2.7,4),GREEN,2,1,"6 5")}{mt(g(0,4).at(0)-6,g(0,4).at(1)+4,"4",{size:13,color:GREEN,anchor:"end",bold:true})}{mt(330,Y0+120,"cover *x* = 2: both sides head for 4",{size:18,anchor:"start",bold:true,color:GREEN})}{mt(330,Y0+150,"limit as *x* approaches 2 of *g*(*x*) = 4",{size:17,anchor:"start",color:GREEN})}</g>:null}
{p>3?<g opacity={a4}>{mt(330,Y0+200,"value: *g*(2) = 1",{size:18,anchor:"start"})}{mt(330,Y0+230,"limit 4, value 1: they need not match",{size:18,anchor:"start",bold:true,color:RED})}</g>:null}
</g>)}`,
  caps: [
    'The function $g$ follows $x^2^$ everywhere except at $2$, where it was moved down: $g(2)~=~1$, so the curve has a hole at $(2,~4)$.',
    'Inputs just left of $2$ use the rule $x^2^$: $1.9$ gives $3.61$ and $1.99$ gives $3.9601$, heading for $4$.',
    'Inputs just right of $2$ do too: $2.01$ gives $4.0401$ and $2.001$ gives $4.004001$, heading for $4$.',
    'Cover up $x~=~2$. Both sides close in on $4$, so the limit is $4$.',
    'The value $g(2)~=~1$ played no part. A limit describes the behaviour around a point, not at it.',
  ],
};
