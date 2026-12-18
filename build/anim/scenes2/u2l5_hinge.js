module.exports = {
  id: 'u2l5_hinge', body: 300,
  caps: [
    'Two sides, $6$ and $8$, joined at a hinge with angle *θ* between them. At $θ~=~90°$ the third side *a* is $10$: Pythagoras, $6²~+~8²~=~10²$.',
    'Close the hinge to $45°$. The sides lean together, so *a* gets shorter than $10$. cos~$45°~≈~0.71$ is positive, so the correction $−96$~cos~*θ* subtracts.',
    'Open it to $135°$. The sides spread apart, so *a* gets longer than $10$. cos~$135°~≈~−0.71$ is negative: subtracting a negative adds.',
    'Back to $90°$: cos~$90°~=~0$, the correction is $0$, and the law of cosines is just Pythagoras again.',
  ],
  consts: `const BY=Y0+240,K=26,V=[190,BY];const at=(P,a,r)=>[P.at(0)+r*Math.cos(a*Math.PI/180),P.at(1)-r*Math.sin(a*Math.PI/180)];const ang=(P,a0,a1,r,c,op)=>{let d="M "+P.at(0)+" "+P.at(1);for(let i=0;i<=24;i++){const q=at(P,a0+(a1-a0)*i/24,r);d+=" L "+q.at(0)+" "+q.at(1)}return<path d={d+" Z"}fill={c}fillOpacity={op}/>};`,
  scene: `function scene(p){const X=460;const th=p<=1?lerp(90,45,seg(p,1)):p<=2?lerp(45,135,seg(p,2)):lerp(135,90,seg(p,3));const c=Math.cos(th*Math.PI/180);const a=Math.sqrt(100-96*c);const Bp=at(V,th,6*K),Cp=at(V,0,8*K);const corr=-96*c;return(<g>{poly([V,Bp,Cp],GRAY,0.1)}
{ang(V,0,th,34,GRAY,0.35)}{mt(at(V,th/2,52).at(0),at(V,th/2,52).at(1)+6,"*θ*",{size:19})}
{ln(V,Cp,PURPLE,5)}{ln(V,Bp,ORANGE,5)}{ln(Bp,Cp,GREEN,5)}{dot(V,TX,6)}
{mt((V.at(0)+Cp.at(0))/2,BY+26,"8",{size:19,color:PURPLE})}
{mt(at(V,th,3*K).at(0)-12,at(V,th,3*K).at(1),"6",{size:19,color:ORANGE,anchor:"end"})}
{mt((Bp.at(0)+Cp.at(0))/2+12,(Bp.at(1)+Cp.at(1))/2-6,"*a*",{size:20,color:GREEN,anchor:"start"})}
{mt(X,Y0+40,"*θ* = "+Math.round(th)+"°",{anchor:"start",size:20})}
{mt(X,Y0+75,"cos *θ* = "+(Math.abs(c)<0.005?"0":c.toFixed(2).replace("-","−")),{anchor:"start",size:20})}
{mt(X,Y0+120,"*a*² = 36 + 64 − 96 cos *θ*",{anchor:"start",size:18})}
{mt(X,Y0+155,"correction: "+(Math.abs(corr)<0.5?"0":(corr>0?"+ ":"− ")+Math.abs(corr).toFixed(1)),{anchor:"start",size:18,color:Math.abs(corr)<0.5?TX:corr>0?GREEN:ORANGE})}
{mt(X,Y0+200,"*a* = "+a.toFixed(2),{anchor:"start",size:24,bold:true,color:GREEN})}
{mt(X,Y0+232,Math.abs(a-10)<0.05?"(Pythagoras: 10)":a<10?"(shorter than 10)":"(longer than 10)",{anchor:"start",size:16,color:T2})}</g>)}`,
};
