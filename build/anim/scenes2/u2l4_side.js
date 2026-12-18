module.exports = {
  id: 'u2l4_side', body: 300,
  caps: [
    'A triangle has angles $30°$ and $45°$. The side across from $30°$ is $2$. Find the other two sides.',
    'Finish the angles: $180°~−~30°~−~45°~=~105°$. Call the side across from $105°$ *x*, and the side across from $45°$ *y*.',
    'The complete pair: $30°$ and the side across from it, $2$. Its fraction is a number: sin~$30°~÷~2~=~(1/2)~÷~2~=~1/4$.',
    'Pair $1/4$ with $105°$: $1/4$ = sin~$105°$~÷~*x*. Flip both sides and multiply: *x* = $4$~sin~$105°~≈~3.86$.',
    'Pair $1/4$ with $45°$: *y* = $4$~sin~$45°~=~2√2~≈~2.83$. Check: the biggest angle, $105°$, faces the biggest side, $3.86$.',
  ],
  consts: `const BY=Y0+250,K=90;const A=[50,BY],B=[50+3.8637*K,BY],C=[50+2.8284*K*Math.cos(Math.PI/6),BY-2.8284*K*Math.sin(Math.PI/6)];const at=(V,a,r)=>[V.at(0)+r*Math.cos(a*Math.PI/180),V.at(1)-r*Math.sin(a*Math.PI/180)];const ang=(V,a0,a1,r,c,op)=>{let d="M "+V.at(0)+" "+V.at(1);for(let i=0;i<=24;i++){const q=at(V,a0+(a1-a0)*i/24,r);d+=" L "+q.at(0)+" "+q.at(1)}return<path d={d+" Z"}fill={c}fillOpacity={op}/>};const mid=(P,Q)=>[(P.at(0)+Q.at(0))/2,(P.at(1)+Q.at(1))/2];`,
  scene: `function scene(p){const X=470;const s2=on(p,2),s3=on(p,3),s4=on(p,4);const mBC=mid(B,C),mAC=mid(A,C),mAB=mid(A,B);return(<g>{poly([A,B,C],GRAY,0.12)}
{ln(B,C,s2?ORANGE:TX,s2?6:2.5)}{ln(A,B,s3?PURPLE:TX,s3?6:2.5)}{ln(A,C,s4?GREEN:TX,s4?6:2.5)}
{ang(A,0,30,40,s2?ORANGE:GRAY,s2?0.45:0.3)}{ang(B,135,180,40,s4?GREEN:GRAY,s4?0.45:0.3)}{on(p,1)?ang(C,210,315,30,s3?PURPLE:GRAY,(s3?0.45:0.3)*fade(p,1)):null}
{mt(at(A,15,62).at(0),at(A,15,62).at(1)+6,"30°",{size:17,color:s2?ORANGE:TX})}
{mt(at(B,157,64).at(0),at(B,157,64).at(1)+6,"45°",{size:17,color:s4?GREEN:TX})}
{on(p,1)?mt(C.at(0),C.at(1)-12,"105°",{size:17,color:s3?PURPLE:TX,op:fade(p,1)}):null}
{mt(mBC.at(0)+14,mBC.at(1)-4,"2",{size:19,anchor:"start",color:s2?ORANGE:TX})}
{on(p,1)?mt(mAB.at(0),BY+28,s3?"*x* ≈ 3.86":"*x*",{size:19,color:s3?PURPLE:TX,op:fade(p,1)}):null}
{on(p,1)?mt(mAC.at(0)-14,mAC.at(1)-8,s4?"*y* ≈ 2.83":"*y*",{size:19,anchor:"end",color:s4?GREEN:TX,op:fade(p,1)}):null}
{mt(X,Y0+40,"angles: 30° + 45° + 105° = 180°",{anchor:"start",size:18,op:fade(p,1)})}
{mt(X,Y0+85,"sin 30° ÷ 2 = 1/4",{anchor:"start",color:ORANGE,op:fade(p,2)})}
{mt(X,Y0+125,"*x* = 4 sin 105° ≈ 3.86",{anchor:"start",color:PURPLE,op:fade(p,3)})}
{mt(X,Y0+165,"*y* = 4 sin 45° = 2√2 ≈ 2.83",{anchor:"start",color:GREEN,op:fade(p,4)})}
{mt(X,Y0+215,"biggest angle, biggest side",{anchor:"start",size:17,color:T2,op:fade(p,4)})}</g>)}`,
};
