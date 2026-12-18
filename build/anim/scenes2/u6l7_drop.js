const XY=require('../xy.js');
module.exports = {
  id: 'u6l7_drop', iv: true, body: 300,
  consts: XY(60,"Y0+250",56,0,4,0,4,{}),
  caps: [
    'Magnitude $4$, direction $50°$: an arrow $4$ long, turned $50°$ counterclockwise from the positive *x*-axis.',
    'From the tip, drop a line straight down to the *x*-axis. The arrow is now the hypotenuse of a right triangle.',
    'Across leg: it touches the $50°$ angle, so adjacent, CAH. $x = 4~cos~50°~≈~2.57$.',
    'The up leg is across from the angle: opposite, so SOH. $y = 4~sin~50° ≈ 3.06$.',
    'Components: $(4~cos~50°,~4~sin~50°) ≈ (2.57,~3.06)$. Check: $√(2.57² + 3.06²) ≈ 4$.',
  ],
  scene: `function apath(C,r,a0,a1){let d="";for(let i=0;i<=30;i++){const t=(a0+(a1-a0)*i/30)*Math.PI/180;d+=(i===0?"M ":" L ")+(C.at(0)+r*Math.cos(t)).toFixed(1)+" "+(C.at(1)-r*Math.sin(t)).toFixed(1)}return d}function rayp(C,r,a){const t=a*Math.PI/180;return[C.at(0)+r*Math.cos(t),C.at(1)-r*Math.sin(t)]}
function scene(p){const f1=fade(p,1),f4=fade(p,4);const O=g(0,0);const cx=4*Math.cos(50*Math.PI/180),cy=4*Math.sin(50*Math.PI/180);const T=g(cx,cy),F=g(cx,0);const bx=ease(p-1),ry=ease(p-2);
return(<g>
{grid()}
{p>0?<g opacity={f1}>{ln(T,F,GRAY,2,1,"6 5")}<path d={"M "+(F.at(0)-12)+" "+F.at(1)+" L "+(F.at(0)-12)+" "+(F.at(1)-12)+" L "+F.at(0)+" "+(F.at(1)-12)}fill="none"stroke={T2}strokeWidth="1.5"/></g>:null}
{p>1?ln(O,g(cx*bx,0),BLUE,7):null}
{p>2?ln(F,g(cx,cy*ry),RED,7):null}
{arr(O,T,TX,4.5)}
<path d={apath(O,30,0,50)}fill="none"stroke={TX}strokeWidth="1.5"/>{mt(rayp(O,44,22).at(0),rayp(O,44,22).at(1)+5,"50°",{size:14,anchor:"middle"})}
{mt(g(cx/2,cy/2).at(0)-12,g(cx/2,cy/2).at(1)-4,"4",{size:17,bold:true,anchor:"end"})}
{p>1?<g opacity={fade(p,2)}>{mt(g(cx/2,0).at(0),g(cx/2,0).at(1)+38,"4 cos 50° ≈ 2.57",{size:15,bold:true,color:BLUE})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(F.at(0)+10,g(cx,cy*0.45).at(1),"4 sin 50° ≈ 3.06",{size:15,bold:true,color:RED,anchor:"start"})}</g>:null}
{mt(380,Y0+36,"hypotenuse = 4",{size:19,anchor:"start"})}
{p>1?<g opacity={fade(p,2)}>{mt(380,Y0+76,"cos 50° = *x* / 4",{size:19,color:BLUE,anchor:"start"})}{mt(380,Y0+102,"so  *x* = 4 cos 50°",{size:19,bold:true,color:BLUE,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(380,Y0+142,"sin 50° = *y* / 4",{size:19,color:RED,anchor:"start"})}{mt(380,Y0+168,"so  *y* = 4 sin 50°",{size:19,bold:true,color:RED,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(380,Y0+196,"multiply by 4, don’t divide",{size:14,color:T2,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{mt(380,Y0+238,"(2.57, 3.06)",{size:22,bold:true,anchor:"start"})}{mt(380,Y0+264,"2.57² + 3.06² ≈ 15.97,  √15.97 ≈ 4 ✓",{size:14,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
