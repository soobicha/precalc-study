module.exports = {
  id: 'u2l4_kite', body: 300,
  caps: [
    'You (*A*) and your friend (*B*) stand $40$ m apart. Your line up to the kite makes $40°$ with the ground. The string from *B* is $30$ m long.',
    'The kite is somewhere on your $40°$ line. The string is $30$ m, so the kite is also somewhere on a circle of radius $30$ around *B*.',
    'The circle crosses your line twice. Both spots are $30$ m from *B*, so both fit the facts. Keep this in mind: sin⁻¹ shows only one.',
    'Law of sines at the far spot: sin~*θ*~÷~$40$ = sin~$40°$~÷~$30$, so sin~*θ*~$≈~0.857$ and *θ*~$≈~58.99°$. The near spot has $180°~−~58.99°~=~121.01°$.',
    'For the far kite, the angle at your friend is $180°~−~40°~−~58.99°~=~81.01°$. The picture in a problem tells you which kite is meant.',
  ],
  consts: `const BY=Y0+260,K=6.4,AX0=40;const A=[AX0,BY],B=[AX0+40*K,BY];const U=40*Math.PI/180;const TA=46.10,TB=15.19;const K1=[AX0+TA*K*Math.cos(U),BY-TA*K*Math.sin(U)],K2=[AX0+TB*K*Math.cos(U),BY-TB*K*Math.sin(U)];const at=(V,a,r)=>[V.at(0)+r*Math.cos(a*Math.PI/180),V.at(1)-r*Math.sin(a*Math.PI/180)];const ang=(V,a0,a1,r,c,op)=>{let d="M "+V.at(0)+" "+V.at(1);for(let i=0;i<=24;i++){const q=at(V,a0+(a1-a0)*i/24,r);d+=" L "+q.at(0)+" "+q.at(1)}return<path d={d+" Z"}fill={c}fillOpacity={op}/>};const dg=(P,Q)=>Math.atan2(P.at(1)-Q.at(1),Q.at(0)-P.at(0))*180/Math.PI;`,
  scene: `function scene(p){const X=500;const g=seg(p,1);const far=on(p,3);return(<g>{ln([AX0-20,BY],[AX0+60*K,BY],AX,1.2)}
{ln(A,B,TX,3)}{mt((A.at(0)+B.at(0))/2,BY+26,"40 m",{size:17})}
{ln(A,at(A,40,52*K),T2,1.5,1,"6 5")}{ang(A,0,40,36,GRAY,0.35)}{mt(at(A,20,54).at(0),at(A,20,54).at(1)+6,"40°",{size:16})}
{dot(A,TX)}{dot(B,TX)}{mt(A.at(0)-4,BY+26,"*A*",{size:18})}{mt(B.at(0)+4,BY+26,"*B*",{size:18})}
{on(p,1)?<path d={(()=>{let d="";for(let i=0;i<=60;i++){const a=Math.PI*i/60*g;d+=(i?" L ":"M ")+(B.at(0)+30*K*Math.cos(a))+" "+(BY-30*K*Math.sin(a))}return d})()}fill="none"stroke={PURPLE}strokeWidth="2"strokeDasharray="5 4"/>:null}
{on(p,1)?mt(B.at(0)+30*K*0.71+6,BY-30*K*0.71-6,"30 m",{size:16,color:PURPLE,anchor:"start",op:fade(p,1)}):null}
{on(p,2)?<g opacity={fade(p,2)}>{poly([A,B,K1],GRAY,far?0.15:0.08)}{ln(B,K1,ORANGE,3)}{ln(B,K2,ORANGE,3,far?0.35:1)}{dot(K1,ORANGE,7)}{dot(K2,ORANGE,7,far?0.4:1)}</g>:null}
{on(p,3)?<g opacity={fade(p,3)}>{ang(K1,dg(K1,A),dg(K1,B),40,RED,0.3)}{mt(at(K1,-110,58).at(0),at(K1,-110,58).at(1)+6,"*θ*",{size:18,color:RED})}{mt(K2.at(0)-8,K2.at(1)-12,"121.01°",{size:15,color:T2,anchor:"end"})}</g>:null}
{on(p,4)?<g opacity={fade(p,4)}>{ang(B,dg(B,K1),180,34,GREEN,0.35)}{mt(B.at(0)-14,BY-44,"81.01°",{size:16,color:GREEN,anchor:"end"})}</g>:null}
{mt(X,Y0+40,"sin *θ* / 40 = sin 40° / 30",{anchor:"start",size:18,op:fade(p,3)})}
{mt(X,Y0+75,"sin *θ* ≈ 0.857",{anchor:"start",size:18,op:fade(p,3)})}
{mt(X,Y0+110,"*θ* ≈ 58.99° or 121.01°",{anchor:"start",size:18,color:RED,op:fade(p,3)})}
{mt(X,Y0+160,"at *B*: 180° − 40° − 58.99°",{anchor:"start",size:18,color:GREEN,op:fade(p,4)})}
{mt(X,Y0+192,"= 81.01°",{anchor:"start",size:20,bold:true,color:GREEN,op:fade(p,4)})}</g>)}`,
};
