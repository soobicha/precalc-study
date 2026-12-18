module.exports = {
  id: 'u6l5_range', iv: true, body: 300,
  consts: `const XY_OX=50,XY_OY=Y0+200,KS=34;const pt=(a,b)=>[XY_OX+KS*a,XY_OY-KS*b];
const arr=(A,B,c,w,op,d)=>{const dx=B.at(0)-A.at(0),dy=B.at(1)-A.at(1),L=Math.hypot(dx,dy);if(3>L){return null}const ux=dx/L,uy=dy/L,h=Math.min(13,L*0.6);const E=[B.at(0)-ux*h,B.at(1)-uy*h];return<g opacity={op===undefined?1:op}>{ln(A,E,c,w||3,1,d)}<polygon points={[B.at(0),B.at(1),E.at(0)-uy*6,E.at(1)+ux*6,E.at(0)+uy*6,E.at(1)-ux*6].join(" ")}fill={c}/></g>};`,
  caps: [
    '$𝐚$ has length $5$ and $𝐛$ has length $3$. Pointing the same way, they line up: the sum is $5 + 3 = 8$ long, the longest it can be.',
    'Turn $𝐛$ to $60°$ from the direction of $𝐚$. The three arrows now form a triangle, and the sum is shorter: exactly $7$.',
    'At $120°$ the sum shrinks to $√19 ≈ 4.36$.',
    'Opposite directions: $𝐛$ undoes part of $𝐚$, and the sum is $5 − 3 = 2$ long, the shortest it can be.',
    'So $‖𝐚 + 𝐛‖$ always lands between $2$ and $8$. An answer like $12$ is impossible: one side of a triangle can never beat the other two together.',
  ],
  scene: `function thof(p){if(p>2){return lerp(120,180,ease(p-2))}if(p>1){return lerp(60,120,ease(p-1))}return lerp(0,60,ease(p))}
function scene(p){const f4=fade(p,4);const th=thof(p);const r=th*Math.PI/180;const bx=3*Math.cos(r),by=3*Math.sin(r);
const O=pt(0,0),A=pt(5,0),B=pt(5+bx,by);const L=Math.hypot(5+bx,by);const off=14*(1-Math.sin(r));
const Os=[O.at(0),O.at(1)+off],Bs=[B.at(0),B.at(1)+off];
let d="M "+(A.at(0)+30)+" "+A.at(1);for(let i=1;i<=16;i++){const t=r*i/16;d+=" L "+(A.at(0)+30*Math.cos(t)).toFixed(1)+" "+(A.at(1)-30*Math.sin(t)).toFixed(1)}
const nx=(v)=>420+30*v;const ny=Y0+250;
return(<g>
{ln(pt(5,0),pt(8.4,0),GRAY,1.2,1,"4 4")}
{th>3?<path d={d}fill="none"stroke={T2}strokeWidth="1.5"/>:null}
{th>12?mt(A.at(0)+44*Math.cos(r/2),A.at(1)-44*Math.sin(r/2)+5,Math.round(th)+"°",{size:14,color:T2}):null}
{arr(O,A,BLUE,6)}{mt(pt(1.2,0).at(0),pt(1.2,0).at(1)-12,"‖𝐚‖ = 5",{size:15,bold:true,color:BLUE})}
{arr(A,B,GREEN,6)}{th>150?mt(pt(5+bx/2,by/2).at(0),pt(5+bx/2,by/2).at(1)-14,"‖𝐛‖ = 3",{size:15,bold:true,color:GREEN}):mt(B.at(0)+(by>0.3?10:0),B.at(1)-12,"‖𝐛‖ = 3",{size:15,bold:true,color:GREEN,anchor:by>0.3?"start":"middle"})}
{arr(Os,Bs,TX,3,1,"7 4")}
{mt(390,Y0+36,"angle between 𝐚 and 𝐛:  "+Math.round(th)+"°",{size:18,anchor:"start"})}
{mt(390,Y0+86,"‖𝐚 + 𝐛‖ = "+L.toFixed(2),{size:26,bold:true,anchor:"start"})}
{mt(390,Y0+122,"‖𝐚 + 𝐛‖² = 25 + 9 + 30 cos "+Math.round(th)+"°",{size:15,color:T2,anchor:"start"})}
<rect x={nx(2)}y={ny-10}width={nx(8)-nx(2)}height="20"rx="4"fill={GREEN}opacity={0.15+0.25*f4}/>
{ln([nx(0),ny],[nx(10),ny],AX,1.4)}
{[0,2,4,6,8,10].map(v=><g key={"t"+v}>{ln([nx(v),ny-5],[nx(v),ny+5],AX,1.4)}{mt(nx(v),ny+26,String(v),{size:13,color:T2})}</g>)}
<circle cx={nx(L)}cy={ny}r="7"fill={TX}/>
{p>3?<g opacity={f4}>{mt(nx(5),ny-22,"always between 2 and 8",{size:16,bold:true,color:GREEN})}</g>:null}
</g>)}`,
};
