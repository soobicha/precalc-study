module.exports = {
  id: 'u6l7_turn', iv: true, body: 300,
  consts: `const C=[200,Y0+160];
const arr=(A,B,c,w,op,d)=>{const dx=B.at(0)-A.at(0),dy=B.at(1)-A.at(1),L=Math.hypot(dx,dy);if(3>L){return null}const ux=dx/L,uy=dy/L,h=Math.min(13,L*0.6);const E=[B.at(0)-ux*h,B.at(1)-uy*h];return<g opacity={op===undefined?1:op}>{ln(A,E,c,w||3,1,d)}<polygon points={[B.at(0),B.at(1),E.at(0)-uy*6,E.at(1)+ux*6,E.at(0)+uy*6,E.at(1)-ux*6].join(" ")}fill={c}/></g>};`,
  caps: [
    'A vector of length $1$ at angle $θ$ ends on the unit circle, at $(cos θ,~sin θ)$. At $θ = 45°$ that is about $(0.71,~0.71)$.',
    'Keep turning to $θ = 135°$. The blue bar flips to the left: $cos 135° ≈ −0.71$ is negative. The red bar stays up.',
    'Stretch the arrow to length $10$: both components get multiplied by $10$. $(10~cos 135°,~10~sin 135°) ≈ (−7.07,~7.07)$.',
    'The minus sign came on its own, from $cos 135°$. With the true direction angle, never add a sign by hand.',
  ],
  scene: `function apath(C,r,a0,a1){let d="";for(let i=0;i<=30;i++){const t=(a0+(a1-a0)*i/30)*Math.PI/180;d+=(i===0?"M ":" L ")+(C.at(0)+r*Math.cos(t)).toFixed(1)+" "+(C.at(1)-r*Math.sin(t)).toFixed(1)}return d}function rayp(C,r,a){const t=a*Math.PI/180;return[C.at(0)+r*Math.cos(t),C.at(1)-r*Math.sin(t)]}
function scene(p){const th=45+90*ease(p);const m=lerp(1,10,ease(p-1));const R=lerp(110,14,ease(p-1));const L=R*m;const t=th*Math.PI/180;const cs=Math.cos(t),sn=Math.sin(t);
const T=[C.at(0)+L*cs,C.at(1)-L*sn],F=[C.at(0)+L*cs,C.at(1)];const still=(0.03>p)||(p>0.97&&1.03>p)||p>1.97;const big=p>1.5;const uo=1-ease(p-1);
const nx=big?String((m*cs).toFixed(2)).replace("-","−"):String(cs.toFixed(2)).replace("-","−"),ny=big?(m*sn).toFixed(2):sn.toFixed(2);
return(<g>
{ln([C.at(0)-140,C.at(1)],[C.at(0)+140,C.at(1)],AX,1.4)}{ln([C.at(0),C.at(1)+120],[C.at(0),C.at(1)-150],AX,1.4)}
{mt(C.at(0)+144,C.at(1)+5,"*x*",{size:15,color:T2,anchor:"start"})}{mt(C.at(0)+6,C.at(1)-138,"*y*",{size:15,color:T2,anchor:"start"})}
{uo>0.02?<g opacity={uo}><circle cx={C.at(0)}cy={C.at(1)}r={R}fill="none"stroke={GRAY}strokeWidth="1.5"strokeDasharray="4 4"/></g>:null}
<path d={apath(C,26,0,th)+" L "+C.at(0)+" "+C.at(1)+" Z"}fill={GRAY}fillOpacity="0.18"stroke="none"/>
<path d={apath(C,26,0,th)}fill="none"stroke={TX}strokeWidth="1.5"/>
{still&&th>90?mt(rayp(C,44,th/2).at(0),rayp(C,44,th/2).at(1)+5,Math.round(th)+"°",{size:14,anchor:"middle"}):null}
{ln(C,F,BLUE,7)}{ln(F,T,RED,7)}
{arr(C,T,TX,4.5)}
{still?mt((C.at(0)+F.at(0))/2,C.at(1)+22,nx,{size:15,bold:true,color:BLUE}):null}
{still?mt(F.at(0)+(cs>0?-9:9),C.at(1)-L*sn*0.22,ny,{size:15,bold:true,color:RED,anchor:cs>0?"end":"start"}):null}
{mt(390,Y0+36,"unit circle point: (cos θ, sin θ)",{size:18,anchor:"start"})}
{mt(390,Y0+72,"θ = "+Math.round(th)+"°:  ("+String(cs.toFixed(2)).replace("-","−")+", "+sn.toFixed(2)+")",{size:19,anchor:"start"})}
{p>1?<g opacity={fade(p,2)}>{mt(390,Y0+116,"× 10:  (−7.07, 7.07)",{size:22,bold:true,anchor:"start"})}{mt(390,Y0+142,"length 10, same direction",{size:14,color:T2,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(390,Y0+188,"reference triangle way:",{size:15,color:T2,anchor:"start"})}{mt(390,Y0+214,"10 cos 45° ≈ 7.07, 10 sin 45° ≈ 7.07",{size:16,anchor:"start"})}{mt(390,Y0+240,"left and up, so (−7.07, 7.07)",{size:16,anchor:"start"})}{mt(390,Y0+266,"same answer; just don’t mix the two",{size:14,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
