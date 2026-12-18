module.exports = {
  id: 'u6l6_tan', iv: true, body: 300,
  consts: `const OO=[70,Y0+272],K=48;const g=(a,b)=>[OO.at(0)+K*a,OO.at(1)-K*b];
const arr=(A,B,c,w,op,d)=>{const dx=B.at(0)-A.at(0),dy=B.at(1)-A.at(1),L=Math.hypot(dx,dy);if(3>L){return null}const ux=dx/L,uy=dy/L,h=Math.min(13,L*0.6);const E=[B.at(0)-ux*h,B.at(1)-uy*h];return<g opacity={op===undefined?1:op}>{ln(A,E,c,w||3,1,d)}<polygon points={[B.at(0),B.at(1),E.at(0)-uy*6,E.at(1)+ux*6,E.at(0)+uy*6,E.at(1)-ux*6].join(" ")}fill={c}/></g>};`,
  caps: [
    '$(3,~4)$: across $3$ (blue), up $4$ (red). The up leg is opposite $θ$, the across leg is next to it. TOA: $tan~θ = 4/3$.',
    'Shrink the arrow to length $1$: divide both components by its length, $√(9~+~16)~=~5$.',
    'Zoom in: hypotenuse $1$, head on the unit circle at $(cos θ,~sin θ) = (3/5,~4/5)$. Ratio $(4/5)~÷~(3/5) = 4/3$, the same.',
    'So $tan~θ = y/x$ always: dividing both components by the same number never changes their ratio. $tan⁻¹(4/3) ≈ 53.1°$, steeper than $45°$.',
  ],
  scene: `function apath(C,r,a0,a1){let d="";for(let i=0;i<=30;i++){const t=(a0+(a1-a0)*i/30)*Math.PI/180;d+=(i===0?"M ":" L ")+(C.at(0)+r*Math.cos(t)).toFixed(1)+" "+(C.at(1)-r*Math.sin(t)).toFixed(1)}return d}function rayp(C,r,a){const t=a*Math.PI/180;return[C.at(0)+r*Math.cos(t),C.at(1)-r*Math.sin(t)]}
function scene(p){const f2=fade(p,2),f3=fade(p,3);const sc=lerp(1,0.2,ease(p));const z=lerp(1,5,ease(p-1));const d=sc*z;const O=OO;const H=g(3*d,4*d),Bx=g(3*d,0);const big=p>1.8;
return(<g>
{ln(g(-0.3,0),g(5.2,0),AX,1.4)}{ln(g(0,-0.3),g(0,5.2),AX,1.4)}
{p>0?<g opacity={fade(p,1)}><path d={apath(O,K*z,0,90)}fill="none"stroke={GRAY}strokeWidth="1.5"strokeDasharray="4 4"/></g>:null}
{p>2?<g opacity={f3}>{ln(O,g(4.6,4.6),GRAY,1.5,1,"6 4")}{mt(g(4.6,4.6).at(0)+6,g(4.6,4.6).at(1)+4,"45°",{size:14,color:T2,anchor:"start"})}</g>:null}
{ln(O,Bx,BLUE,6)}{ln(Bx,H,RED,6)}{arr(O,H,TX,4)}
<path d={apath(O,Math.min(22,40*d),0,53.13)}fill="none"stroke={TX}strokeWidth="1.5"/>{d>0.6?mt(rayp(O,34,26).at(0),rayp(O,34,26).at(1)+5,"θ",{size:15,anchor:"middle"}):null}
{d>0.6?mt(g(1.5*d,0).at(0),g(1.5*d,0).at(1)+20,big?"3/5":"3",{size:16,bold:true,color:BLUE}):null}
{d>0.6?mt(g(3*d,2*d).at(0)+10,g(3*d,2*d).at(1)+5,big?"4/5":"4",{size:16,bold:true,color:RED,anchor:"start"}):null}
{d>0.6?mt(g(1.5*d,2*d).at(0)-10,g(1.5*d,2*d).at(1)-4,big?"1":"5",{size:16,bold:true,anchor:"end"}):null}
{mt(380,Y0+36,"tan θ = opposite / adjacent = 4/3",{size:19,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{mt(380,Y0+80,"÷ 5:   (3, 4)  becomes  (3/5, 4/5)",{size:19,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{mt(380,Y0+124,"(4/5) ÷ (3/5) = 4/3",{size:20,bold:true,anchor:"start"})}{mt(380,Y0+150,"same ratio: tan θ = sin θ / cos θ",{size:15,color:T2,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(380,Y0+196,"tan θ = *y*/*x*",{size:22,bold:true,anchor:"start"})}{mt(380,Y0+234,"θ = tan⁻¹(4/3) ≈ 53.1°",{size:20,bold:true,anchor:"start"})}{mt(380,Y0+260,"radian mode shows 0.927 (radians, the same angle)",{size:14,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
