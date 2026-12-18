module.exports = {
  id: 'u2l4_proof', body: 300,
  caps: [
    'Any triangle, no right angle needed. Its angles *α* and *β* sit at the bottom. Side *a* is across from *α*; side *b* is across from *β*.',
    'From the top corner, drop a straight line down to the bottom side, meeting it at a right angle. Call its length *x*. Now there are two right triangles.',
    'Right triangle with *β*: *x* is opposite *β* and *a* is the hypotenuse. SOH: sin~*β*~=~*x*~÷~*a*, so *x*~=~*a*~sin~*β*.',
    'Right triangle with *α*: *x* is opposite *α* and *b* is the hypotenuse. So sin~*α*~=~*x*~÷~*b*, and *x*~=~*b*~sin~*α*.',
    'Both equal *x*, so *a*~sin~*β*~=~*b*~sin~*α*. Divide both sides by *a*, then by *b*: sin~*α*~÷~*a*~=~sin~*β*~÷~*b*. That is the law of sines.',
  ],
  consts: `const BY=Y0+250,P0=[40,BY],Q0=[420,BY],C0=[160,BY-200],D0=[160,BY];const at=(V,a,r)=>[V.at(0)+r*Math.cos(a*Math.PI/180),V.at(1)-r*Math.sin(a*Math.PI/180)];const ang=(V,a0,a1,r,c,op)=>{let d="M "+V.at(0)+" "+V.at(1);for(let i=0;i<=24;i++){const q=at(V,a0+(a1-a0)*i/24,r);d+=" L "+q.at(0)+" "+q.at(1)}return<path d={d+" Z"}fill={c}fillOpacity={op}/>};const dg=(P,Q)=>Math.atan2(P.at(1)-Q.at(1),Q.at(0)-P.at(0))*180/Math.PI;`,
  scene: `function scene(p){const X=470;const d=seg(p,1);const r2=on(p,2),r3=on(p,3);return(<g>{poly([P0,Q0,C0],GRAY,0.08)}
{r2?poly([D0,Q0,C0],ORANGE,0.15*fade(p,2)):null}{r3?poly([P0,D0,C0],PURPLE,0.15*fade(p,3)):null}
{ln(P0,Q0,TX,2.5)}{ln(Q0,C0,r2?ORANGE:TX,r2?5:2.5)}{ln(P0,C0,r3?PURPLE:TX,r3?5:2.5)}
{ang(P0,0,dg(P0,C0),34,PURPLE,0.3)}{ang(Q0,dg(Q0,C0),180,40,ORANGE,0.3)}
{mt(at(P0,30,52).at(0),at(P0,30,52).at(1)+6,"*α*",{size:19,color:PURPLE})}
{mt(at(Q0,165,62).at(0),at(Q0,165,62).at(1)+6,"*β*",{size:19,color:ORANGE})}
{mt((Q0.at(0)+C0.at(0))/2+14,(Q0.at(1)+C0.at(1))/2-6,"*a*",{size:20,anchor:"start",color:r2?ORANGE:TX})}
{mt((P0.at(0)+C0.at(0))/2-14,(P0.at(1)+C0.at(1))/2-6,"*b*",{size:20,anchor:"end",color:r3?PURPLE:TX})}
{on(p,1)?ln(C0,[C0.at(0),lerp(C0.at(1),BY,d)],RED,on(p,2)?5:2.5,1,on(p,2)?"none":"6 4"):null}
{on(p,1)?<rect x={D0.at(0)}y={BY-14}width="14"height="14"fill="none"stroke={TX}strokeWidth="1.5"opacity={fade(p,1)}/>:null}
{on(p,1)?mt(C0.at(0)+8,BY-90,"*x*",{size:20,color:RED,anchor:"start",op:fade(p,1)}):null}
{mt(X,Y0+40,"*x* = *a* sin *β*",{anchor:"start",size:20,color:ORANGE,op:fade(p,2)})}
{mt(X,Y0+80,"*x* = *b* sin *α*",{anchor:"start",size:20,color:PURPLE,op:fade(p,3)})}
{mt(X,Y0+130,"*a* sin *β* = *b* sin *α*",{anchor:"start",size:20,op:fade(p,4)})}
{mt(X,Y0+180,"sin *α* / *a* = sin *β* / *b*",{anchor:"start",size:22,bold:true,op:fade(p,4)})}</g>)}`,
};
