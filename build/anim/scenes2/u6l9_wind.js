module.exports = {
  id: 'u6l9_wind', iv: true, body: 300,
  consts: `const O=[200,Y0+280],K=1.1;const g=(a,b)=>[O.at(0)+K*a,O.at(1)-K*b];
const arr=(A,B,c,w,op,d)=>{const dx=B.at(0)-A.at(0),dy=B.at(1)-A.at(1),L=Math.hypot(dx,dy);if(3>L){return null}const ux=dx/L,uy=dy/L,h=Math.min(13,L*0.6);const E=[B.at(0)-ux*h,B.at(1)-uy*h];return<g opacity={op===undefined?1:op}>{ln(A,E,c,w||3,1,d)}<polygon points={[B.at(0),B.at(1),E.at(0)-uy*6,E.at(1)+ux*6,E.at(0)+uy*6,E.at(1)-ux*6].join(" ")}fill={c}/></g>};`,
  caps: [
    'The plane points due north at $200$ km/h. That is its heading: where it would go in still air.',
    'A wind “from the west” comes out of the west and blows toward the east. Its direction is $0°$, not $180°$.',
    'Add head to tail: $(0,~200) + (40,~0) = (40,~200)$. That is the velocity over the ground.',
    'Ground speed $√(40² + 200²) ≈ 204$ km/h. Direction $tan⁻¹(200/40) ≈ 78.7°$, which is $11.3°$ east of north.',
    'Trap: using $180°$ for the wind gives $(−40,~200)$, a drift to the west: the mirror image (gray).',
  ],
  scene: `function apath(C,r,a0,a1){let d="";for(let i=0;i<=30;i++){const t=(a0+(a1-a0)*i/30)*Math.PI/180;d+=(i===0?"M ":" L ")+(C.at(0)+r*Math.cos(t)).toFixed(1)+" "+(C.at(1)-r*Math.sin(t)).toFixed(1)}return d}function rayp(C,r,a){const t=a*Math.PI/180;return[C.at(0)+r*Math.cos(t),C.at(1)-r*Math.sin(t)]}
function scene(p){const H=g(0,200),G=g(40,200),M=g(-40,200);const e=ease(p-1);const W0=[50,Y0+170],W1=[94,Y0+170];const P=[lerp(W0.at(0),H.at(0),e),lerp(W0.at(1),H.at(1),e)];const Q=[P.at(0)+44,P.at(1)];
return(<g>
{ln(g(-90,0),g(120,0),AX,1.4)}{ln(g(0,-10),g(0,240),AX,1.4)}
{mt(g(0,240).at(0)+8,g(0,240).at(1)+10,"N",{size:15,color:T2,anchor:"start"})}{mt(g(120,0).at(0)+6,g(120,0).at(1)+5,"E",{size:15,color:T2,anchor:"start"})}
{p>3?<g opacity={fade(p,4)}>{arr(g(0,0),M,GRAY,3.5,1,"7 5")}{arr(H,M,GRAY,2.5,1,"4 4")}{mt(M.at(0)-6,M.at(1)+4,"✗ west",{size:15,bold:true,color:RED,anchor:"end"})}</g>:null}
{arr(g(0,0),H,PURPLE,4.5)}{3.02>p?mt(g(0,100).at(0)-10,g(0,100).at(1),"200",{size:15,bold:true,color:PURPLE,anchor:"end"}):null}
{p>0?<g opacity={fade(p,1)}>{arr(P,Q,GREEN,4.5)}{1.05>p?mt(W0.at(0)+22,W0.at(1)-12,"wind from the west",{size:14,bold:true,color:GREEN}):null}{e>0.9?mt(Q.at(0)+6,Q.at(1)-8,"40",{size:15,bold:true,color:GREEN,anchor:"start"}):null}</g>:null}
{p>1?<g opacity={fade(p,2)}>{arr(g(0,0),G,TX,4.5)}</g>:null}
{p>2?<g opacity={fade(p,3)}><path d={apath(g(0,0),150,78.69,90)}fill="none"stroke={ORANGE}strokeWidth="2.5"/></g>:null}
{mt(380,Y0+36,"heading: (0, 200)",{size:19,color:PURPLE,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{mt(380,Y0+66,"wind: 40 toward the east = (40, 0)",{size:17,color:GREEN,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(380,Y0+104,"ground: (40, 200)",{size:20,bold:true,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(380,Y0+142,"speed √41600 ≈ 204 km/h",{size:18,anchor:"start"})}{mt(380,Y0+170,"90° − 78.7° = 11.3° east of north",{size:18,color:ORANGE,anchor:"start"})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(380,Y0+214,"wind as 180°: (−40, 200)",{size:17,color:RED,anchor:"start"})}{mt(380,Y0+240,"ask: where does it come from, where does it go?",{size:14,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
