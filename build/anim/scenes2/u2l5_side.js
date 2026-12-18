module.exports = {
  id: 'u2l5_side', body: 300,
  caps: [
    'Two sides are $12$ and $9$, with $87°$ between them. Find the third side *a*, across from $87°$.',
    'Substitute: *a*²~$=~12²~+~9²~−~2(12)(9)$~cos~$87°~=~225~−~216$~cos~$87°$.',
    'Multiply before you subtract. cos~$87°~≈~0.0523$, so $216~×~0.0523~≈~11.30$, and $225~−~11.30~=~213.70$. (Not $225~−~216~=~9$!)',
    'Take the square root of the whole thing: *a*~$=~√213.70~≈~14.6$.',
    'Sanity check: at a right angle it would be $√225~=~15$. $87°$ is a bit less than $90°$, so *a* is a bit less than $15$.',
  ],
  consts: `const BY=Y0+240,K=19,V=[60,BY];const at=(P,a,r)=>[P.at(0)+r*Math.cos(a*Math.PI/180),P.at(1)-r*Math.sin(a*Math.PI/180)];const ang=(P,a0,a1,r,c,op)=>{let d="M "+P.at(0)+" "+P.at(1);for(let i=0;i<=24;i++){const q=at(P,a0+(a1-a0)*i/24,r);d+=" L "+q.at(0)+" "+q.at(1)}return<path d={d+" Z"}fill={c}fillOpacity={op}/>};`,
  scene: `function scene(p){const X=430;const Bp=at(V,87,9*K),Cp=at(V,0,12*K),B90=at(V,90,9*K);return(<g>{poly([V,Bp,Cp],GRAY,0.1)}
{on(p,4)?<g opacity={fade(p,4)}>{ln(V,B90,T2,1.5,1,"5 4")}{ln(B90,Cp,T2,1.5,1,"5 4")}{mt(B90.at(0)+16,B90.at(1)-10,"dashed: the 90° triangle, third side 15",{size:15,color:T2,anchor:"start"})}</g>:null}
{ang(V,0,87,34,ORANGE,on(p,1)?0.45:0.25)}{mt(at(V,43,54).at(0),at(V,43,54).at(1)+6,"87°",{size:17,color:ORANGE})}
{ln(V,Cp,PURPLE,5)}{ln(V,Bp,PURPLE,5)}{ln(Bp,Cp,GREEN,on(p,3)?6:3)}
{mt((V.at(0)+Cp.at(0))/2,BY+26,"12",{size:19,color:PURPLE})}{mt(V.at(0)-12,(V.at(1)+Bp.at(1))/2,"9",{size:19,color:PURPLE,anchor:"end"})}
{mt((Bp.at(0)+Cp.at(0))/2+14,(Bp.at(1)+Cp.at(1))/2+2,on(p,3)?"*a* ≈ 14.6":"*a*",{size:20,color:GREEN,anchor:"start"})}
{mt(X,Y0+40,"*a*² = 144 + 81 − 216 cos 87°",{anchor:"start",size:18,op:fade(p,1)})}
{mt(X,Y0+75,"216 × 0.0523 ≈ 11.30",{anchor:"start",size:18,color:ORANGE,op:fade(p,2)})}
{mt(X,Y0+110,"*a*² ≈ 225 − 11.30 = 213.70",{anchor:"start",size:18,op:fade(p,2)})}
{mt(X,Y0+160,"*a* ≈ √213.70 ≈ 14.6",{anchor:"start",size:22,bold:true,color:GREEN,op:fade(p,3)})}
{mt(X,Y0+205,"a little less than 15",{anchor:"start",size:17,color:T2,op:fade(p,4)})}</g>)}`,
};
