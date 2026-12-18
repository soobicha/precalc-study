module.exports = {
  id: 'u2l6_solve', body: 300,
  caps: [
    'Given three parts: *AB*~$=~5$, angle~*B*~$=~67°$, angle~*C*~$=~33°$. Unknown: angle~*A*, *AC* and *BC*. Each side is paired with the angle across from it.',
    'The angles add to $180°$: angle~*A*~$=~180°~−~67°~−~33°~=~80°$.',
    '*AB*~$=~5$ sits across from angle~*C*~$=~33°$: a complete pair. *AC* is across from angle~*B*~$=~67°$, so the law of sines gives *AC*~$=~5$~sin~$67°$~/~sin~$33°~≈~8.45$.',
    '*BC* is across from angle~*A*~$=~80°$: *BC*~$=~5$~sin~$80°$~/~sin~$33°~≈~9.04$. All six parts are known: the triangle is solved.',
  ],
  consts: `const BY=Y0+250,K=30,Bv=[50,BY];const at=(P,a,r)=>[P.at(0)+r*Math.cos(a*Math.PI/180),P.at(1)-r*Math.sin(a*Math.PI/180)];const ang=(P,a0,a1,r,c,op)=>{let d="M "+P.at(0)+" "+P.at(1);for(let i=0;i<=24;i++){const q=at(P,a0+(a1-a0)*i/24,r);d+=" L "+q.at(0)+" "+q.at(1)}return<path d={d+" Z"}fill={c}fillOpacity={op}/>};`,
  scene: `function scene(p){const X=410;const Cv=at(Bv,0,9.0409*K),Av=at(Bv,67,5*K);const s1=on(p,1),s2=on(p,2),s3=on(p,3);return(<g>{poly([Av,Bv,Cv],GRAY,0.1)}
{ang(Bv,0,67,34,GREEN,0.35)}{mt(at(Bv,33,50).at(0),at(Bv,33,50).at(1)+6,"67°",{size:16,color:GREEN})}
{ang(Cv,180-33,180,46,ORANGE,0.35)}{mt(at(Cv,163,66).at(0),at(Cv,163,66).at(1)+6,"33°",{size:16,color:ORANGE})}
{ang(Av,247,247+80,28,PURPLE,s1?0.35:0.08)}{mt(Av.at(0)+4,Av.at(1)+48,s1?"80°":"?",{size:16,color:PURPLE})}
{ln(Bv,Av,ORANGE,5)}{ln(Av,Cv,GREEN,s2?5:2,1,s2?"none":"6 5")}{ln(Bv,Cv,PURPLE,s3?5:2,1,s3?"none":"6 5")}
{mt((Bv.at(0)+Av.at(0))/2-10,(Bv.at(1)+Av.at(1))/2,"5",{size:19,color:ORANGE,anchor:"end"})}
{mt((Av.at(0)+Cv.at(0))/2+12,(Av.at(1)+Cv.at(1))/2-6,s2?"≈ 8.45":"?",{size:19,color:GREEN,anchor:"start"})}
{mt((Bv.at(0)+Cv.at(0))/2,BY+28,s3?"≈ 9.04":"?",{size:19,color:PURPLE})}
{mt(Av.at(0),Av.at(1)-10,"*A*",{size:19})}{mt(Bv.at(0)-12,Bv.at(1)+6,"*B*",{size:19})}{mt(Cv.at(0)+14,Cv.at(1)+6,"*C*",{size:19})}
{mt(X-20,Y0+30,"same colour = side and the angle across from it",{anchor:"start",size:14,color:T2})}
{mt(X,Y0+75,"*A* = 180° − 67° − 33° = 80°",{anchor:"start",size:18,color:PURPLE,op:fade(p,1)})}
{mt(X,Y0+125,"*AC* / sin 67° = 5 / sin 33°",{anchor:"start",size:18,op:fade(p,2)})}
{mt(X,Y0+155,"*AC* ≈ 8.45",{anchor:"start",size:19,bold:true,color:GREEN,op:fade(p,2)})}
{mt(X,Y0+205,"*BC* / sin 80° = 5 / sin 33°",{anchor:"start",size:18,op:fade(p,3)})}
{mt(X,Y0+235,"*BC* ≈ 9.04",{anchor:"start",size:19,bold:true,color:PURPLE,op:fade(p,3)})}</g>)}`,
};
