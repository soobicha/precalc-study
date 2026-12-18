module.exports = {
  id: 'u2l5_angle', body: 300,
  caps: [
    'A hill: level base $60$ m, sloping faces $50$ m and $20$ m. What angle *θ* does the $50$ m face make with the ground?',
    'Match the letters. *θ* sits between the $50$ and $60$ sides, so those are *b* and *c*. The side across from *θ* is the $20$ m face: *a*~$=~20$.',
    'Substitute and simplify: $400~=~2500~+~3600~−~6000$~cos~*θ*~$=~6100~−~6000$~cos~*θ*.',
    'Subtract $6100$: $−5700~=~−6000$~cos~*θ*. Divide by $−6000$ (two negatives cancel): cos~*θ*~$=~57/60~=~19/20$.',
    'Undo the cosine: *θ*~$=$~cos⁻¹$(19/20)~≈~18.2°$. A shallow slope, which matches the picture.',
  ],
  consts: `const BY=Y0+230,K=6.2,P0=[40,BY];const TH=Math.acos(0.95)*180/Math.PI;const at=(P,a,r)=>[P.at(0)+r*Math.cos(a*Math.PI/180),P.at(1)-r*Math.sin(a*Math.PI/180)];const ang=(P,a0,a1,r,c,op)=>{let d="M "+P.at(0)+" "+P.at(1);for(let i=0;i<=24;i++){const q=at(P,a0+(a1-a0)*i/24,r);d+=" L "+q.at(0)+" "+q.at(1)}return<path d={d+" Z"}fill={c}fillOpacity={op}/>};`,
  scene: `function scene(p){const X=440;const Q0=at(P0,0,60*K),T0=at(P0,TH,50*K);const m=on(p,1);return(<g>{poly([P0,Q0,T0],GRAY,0.18)}
{ln(P0,Q0,m?PURPLE:TX,m?5:3)}{ln(P0,T0,m?PURPLE:TX,m?5:3)}{ln(Q0,T0,m?GREEN:TX,m?5:3)}
{ang(P0,0,TH,70,ORANGE,0.4)}{mt(at(P0,TH/2,88).at(0),at(P0,TH/2,88).at(1)+6,on(p,4)?"*θ* ≈ 18.2°":"*θ*",{size:18,color:ORANGE,anchor:"start"})}
{mt((P0.at(0)+Q0.at(0))/2,BY+26,m?"*c* = 60":"60 m",{size:18,color:m?PURPLE:TX})}
{mt(at(P0,TH,25*K).at(0)-6,at(P0,TH,25*K).at(1)-12,m?"*b* = 50":"50 m",{size:18,color:m?PURPLE:TX})}
{mt((Q0.at(0)+T0.at(0))/2+12,(Q0.at(1)+T0.at(1))/2-4,m?"*a* = 20":"20 m",{size:18,color:m?GREEN:TX,anchor:"start"})}
{mt(X,Y0+40,"20² = 50² + 60² − 2(50)(60) cos *θ*",{anchor:"start",size:17,op:fade(p,2)})}
{mt(X,Y0+75,"400 = 6100 − 6000 cos *θ*",{anchor:"start",size:18,op:fade(p,2)})}
{mt(X,Y0+115,"−5700 = −6000 cos *θ*",{anchor:"start",size:18,op:fade(p,3)})}
{mt(X,Y0+150,"cos *θ* = 19/20 = 0.95",{anchor:"start",size:18,color:ORANGE,op:fade(p,3)})}
{mt(X,Y0+200,"*θ* = cos⁻¹(19/20) ≈ 18.2°",{anchor:"start",size:21,bold:true,color:ORANGE,op:fade(p,4)})}</g>)}`,
};
