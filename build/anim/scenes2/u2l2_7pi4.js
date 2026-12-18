module.exports = {
  id: 'u2l2_7pi4', body: 380, circle: true,
  caps: [
    'Find tan$(7π/4)$. First, where is $7π/4$? Each $π/4$ is $45°$, so $7π/4~=~7~×~45°~=~315°$.',
    'Turn one full lap: $2π~=~8π/4~=~360°$. You are back at the start.',
    'Turn back clockwise by $π/4$~$(45°)$. You stop at $2π~−~π/4~=~7π/4$, in quadrant IV.',
    'Drop the $45$-$45$-$90$ triangle. Both legs are $√2/2$. Right of center: cos~$=~+√2/2$. Below center: sin~$=~−√2/2$.',
    'tan~$=$~sin~÷~cos~$=~(−√2/2)~÷~(√2/2)~=~−1$. The ray runs downhill: slope $−1$.',
  ],
  consts: `const CX=250,CY=Y0+190,R=140,Q=-Math.PI/4;`,
  scene: `function scene(p){const lap=2*Math.PI*seg(p,1);const back=Q*seg(p,2);const a=lap+back;const X=480;return(<g>{axes(R*1.25)}{quads()}
{on(p,1)&&!on(p,2)?turn(30+lap*1.5,0,lap,GREEN):null}{on(p,2)?turn(40,0,back,ORANGE):null}
{on(p,3)?poly([[CX,CY],[px(Q),CY],P(Q)],GRAY,0.15*fade(p,3)):null}
{on(p,3)?ln([CX,CY],[px(Q),CY],BLUE,7,fade(p,3)):null}{on(p,3)?ln([px(Q),CY],P(Q),RED,7,fade(p,3)):null}
{on(p,3)?mt((CX+px(Q))/2,CY-10,"+√2/2",{size:16,color:BLUE,op:fade(p,3)}):null}
{on(p,3)?mt(px(Q)+34,(CY+py(Q))/2+6,"−√2/2",{size:16,color:RED,anchor:"start",op:fade(p,3)}):null}
{on(p,4)?ln(P(Q,-R*1.3),P(Q,R*1.3),PURPLE,2,fade(p,4),"2 6"):null}
{ray(a,TX,3)}
{mt(X,Y0+40,"7*π*/4 = 7 × 45° = 315°",{anchor:"start"})}
{mt(X,Y0+80,"2*π* = 8*π*/4 = 360°",{anchor:"start",color:GREEN,op:fade(p,1)})}
{mt(X,Y0+120,"7*π*/4 = 2*π* − *π*/4  (IV)",{anchor:"start",color:ORANGE,op:fade(p,2)})}
{mt(X,Y0+165,"cos(7*π*/4) = √2/2",{anchor:"start",color:BLUE,op:fade(p,3)})}
{mt(X,Y0+197,"sin(7*π*/4) = −√2/2",{anchor:"start",color:RED,op:fade(p,3)})}
{mt(X,Y0+245,"tan(7*π*/4) = −1",{anchor:"start",size:21,bold:true,op:fade(p,4)})}</g>)}`,
};
