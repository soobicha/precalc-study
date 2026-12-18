module.exports = {
  id: 'u2l1_swap', body: 360, circle: true,
  caps: [
    'Put the $30$-$60$-$90$ triangle on the unit circle at $π/3$~$(60°)$, with its $60°$ angle at the center.',
    'The flat side touches the $60°$ angle, so it is the short leg: cos$(π/3)~=~1/2$. The height is the long leg: sin$(π/3)~=~√3/2$.',
    'Now turn down to $π/6$~$(30°)$. The triangle lies flatter.',
    'The legs trade places. The long leg lies flat: cos$(π/6)~=~√3/2$. The short leg stands up: sin$(π/6)~=~1/2$.',
    'Low angle, low point: small sine, big cosine. Tangent = sine ÷ cosine: tan$(π/3)~=~√3$ (steep), tan$(π/6)~=~√3/3$ (gentle).',
  ],
  consts: `const CX=200,CY=Y0+250,R=220,A3=Math.PI/3,A6=Math.PI/6;`,
  scene: `function scene(p){const a=lerp(A3,A6,seg(p,2));const sh=on(p,3)?1:0;const X=470;return(<g>{ln([CX-20,CY],[CX+R*1.15,CY],AX,1.2)}{ln([CX,CY+20],[CX,CY-R*1.12],AX,1.2)}<path d={arcD(R,-0.05,Math.PI/2+0.05)}fill="none"stroke={AX}strokeWidth="1.4"/>
{on(p,2)?ray(A3,GRAY,2,0.7,R):null}
{poly([[CX,CY],[px(a),CY],P(a)],GRAY,0.15)}{wedge(36,0,a,GRAY,0.3)}{mt(px(a/2,54),py(a/2,54)+6,on(p,3)?"30°":(on(p,2)?"":"60°"),{size:16})}
{ln([CX,CY+1],[px(a),CY+1],BLUE,on(p,1)?7:3)}{ln([px(a),CY],P(a),RED,on(p,1)?7:3)}{ray(a,TX,3,1,R)}
{on(p,1)&&!on(p,2)?mt((CX+px(A3))/2+14,CY+26,"cos = 1/2 (short)",{size:17,color:BLUE,op:fade(p,1)}):null}
{on(p,1)&&!on(p,2)?mt(CX+Math.sqrt(R*R-Math.pow((CY-py(A3))/2,2))+8,(CY+py(A3))/2,"sin = √3/2 (long)",{size:17,color:RED,anchor:"start",op:fade(p,1)}):null}
{sh?mt((CX+px(A6))/2,CY+26,"cos = √3/2 (long)",{size:17,color:BLUE,op:fade(p,3)}):null}
{sh?mt(CX+Math.sqrt(R*R-Math.pow((CY-py(A6))/2,2))+8,(CY+py(A6))/2+6,"sin = 1/2 (short)",{size:17,color:RED,anchor:"start",op:fade(p,3)}):null}
{mt(X,Y0+40,"*π*/3 (60°): cos = 1/2, sin = √3/2",{anchor:"start",size:18,op:fade(p,1)})}
{mt(X,Y0+75,"*π*/6 (30°): cos = √3/2, sin = 1/2",{anchor:"start",size:18,op:fade(p,3)})}
{mt(X,Y0+125,"tan(*π*/3) = (√3/2) ÷ (1/2) = √3",{anchor:"start",size:18,op:fade(p,4)})}
{mt(X,Y0+160,"tan(*π*/6) = (1/2) ÷ (√3/2) = √3/3",{anchor:"start",size:18,op:fade(p,4)})}</g>)}`,
};
