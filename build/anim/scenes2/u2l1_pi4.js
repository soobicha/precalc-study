module.exports = {
  id: 'u2l1_pi4', body: 360, circle: true,
  caps: [
    'Turn $π/4$~$(45°)$ and land at *B*. Drop a line from *B* to *D* on the *x*-axis. The center is *A*.',
    'The three angles of the triangle add up to $π$. The angle at *B* is $π~−~π/2~−~π/4~=~π/4$. Two equal angles.',
    'Two equal angles mean two equal legs. Call each leg *x*. The slanted side *AB* is a radius, so it is $1$.',
    'Pythagoras: *x*²~+~*x*²~=~$1$, so $2$*x*²~=~$1$ (two copies of *x*², not *x*⁴). Then *x*²~=~$1/2$ and *x*~=~$1/√2~=~√2/2$.',
    'So sin$(π/4)~=$~cos$(π/4)~=~√2/2~≈~0.71$: the point is as high as it is far right. And tan$(π/4)~=~1$.',
  ],
  consts: `const CX=200,CY=Y0+250,R=220,A=Math.PI/4;`,
  scene: `function scene(p){const B=P(A),D=[px(A),CY];const leg=on(p,2)?PURPLE:TX;const X=470;const fin=on(p,4)?1:0;return(<g>{ln([CX-20,CY],[CX+R*1.15,CY],AX,1.2)}{ln([CX,CY+20],[CX,CY-R*1.12],AX,1.2)}<path d={arcD(R,-0.05,Math.PI/2+0.05)}fill="none"stroke={AX}strokeWidth="1.4"/>
{poly([[CX,CY],D,B],GRAY,0.15)}{wedge(36,0,A,GRAY,0.3)}{mt(px(A/2,56),py(A/2,56)+6,"*π*/4",{size:16})}
{ln([CX,CY+1],D,on(p,3)?BLUE:leg,on(p,2)?6:2.5)}{ln(D,B,on(p,3)?RED:leg,on(p,2)?6:2.5)}{ln([CX,CY],B,TX,3)}{dot(B,TX)}
<rect x={D.at(0)-14}y={CY-14}width="14"height="14"fill="none"stroke={TX}strokeWidth="1.5"/>
{mt(CX-14,CY+20,"*A*",{size:18})}{mt(B.at(0)+12,B.at(1)-8,"*B*",{size:18,anchor:"start"})}{mt(D.at(0)+6,CY+22,"*D*",{size:18,anchor:"start"})}
{on(p,1)?mt(B.at(0)-6,B.at(1)+46,"*π*/4",{size:16,color:ORANGE,anchor:"end",op:fade(p,1)}):null}
{on(p,2)?mt((CX+D.at(0))/2,CY+26,on(p,3)?"cos = √2/2":"*x*",{size:18,color:on(p,3)?BLUE:PURPLE,op:fade(p,2)}):null}
{on(p,2)?mt(on(p,3)?CX+Math.sqrt(R*R-1600)+8:D.at(0)+12,on(p,3)?CY-40:(CY+B.at(1))/2,on(p,3)?"sin = √2/2":"*x*",{size:18,color:on(p,3)?RED:PURPLE,anchor:"start",op:fade(p,2)}):null}
{on(p,2)?mt(px(A,R/2)-16,py(A,R/2)-4,"1",{size:18,op:fade(p,2)}):null}
{mt(X,Y0+40,"angle at *B* = *π* − *π*/2 − *π*/4 = *π*/4",{anchor:"start",size:18,color:ORANGE,op:fade(p,1)})}
{mt(X,Y0+85,"*x*² + *x*² = 1",{anchor:"start",size:19,op:fade(p,3)})}
{mt(X,Y0+117,"2*x*² = 1",{anchor:"start",size:19,op:fade(p,3)})}
{mt(X,Y0+149,"*x*² = 1/2",{anchor:"start",size:19,op:fade(p,3)})}
{mt(X,Y0+181,"*x* = 1/√2 = √2/2 ≈ 0.71",{anchor:"start",size:19,op:fade(p,3)})}
{mt(X,Y0+262,"tan(*π*/4) = (√2/2) ÷ (√2/2) = 1",{anchor:"start",size:18,op:fin*fade(p,4)})}</g>)}`,
};
