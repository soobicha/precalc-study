module.exports = {
  id: 'u2l3_tan', body: 360, circle: true,
  caps: [
    'arctan$(−1)$ asks: which angle has tangent $−1$? Tangent is the slope of the ray.',
    'A slope of $−1$ goes down $1$ for every $1$ to the right. That ray points into quadrant IV, $45°$ below the *x*-axis.',
    'The ray pointing the opposite way, at $3π/4$~$(135°)$, lies on the same line, so it has the same slope. Two answers again.',
    'Arctangent also answers from the right half only. So arctan$(−1)~=~−π/4$~$(−45°)$.',
    'The very top and bottom, $±π/2$, are left out: a straight-up ray has run $0$, and you cannot divide by $0$.',
  ],
  consts: `const CX=230,CY=Y0+170,R=130,Q=-Math.PI/4,O=3*Math.PI/4,S=R*0.4;`,
  scene: `function scene(p){const X=450;const op2=on(p,3)?1-0.7*seg(p,3):1;return(<g>{on(p,3)?wedge(R,-Math.PI/2,Math.PI/2,GREEN,0.12*fade(p,3)):null}{axes(R*1.25)}{quads()}
{on(p,1)?<g opacity={fade(p,1)}>{ln([CX,CY],[CX+S,CY],BLUE,4)}{ln([CX+S,CY],[CX+S,CY+S],RED,4)}{mt(CX+S/2,CY-8,"right 1",{size:15,color:BLUE})}{mt(CX+S+8,CY+S/2+6,"down 1",{size:15,color:RED,anchor:"start"})}</g>:null}
{on(p,2)?<g opacity={op2}>{ln(P(Q,R*1.32),P(O,R*1.32),PURPLE,1.5,fade(p,2),"3 6")}{ray(O,GRAY,3,fade(p,2))}{mt(px(O)-12,py(O)+4,"3*π*/4",{size:17,anchor:"end",color:T2,op:fade(p,2)})}</g>:null}
{on(p,1)?ray(Q,TX,3,fade(p,1)):null}
{on(p,3)?turn(R*0.92,0,Q*seg(p,3),ORANGE):null}
{on(p,3)?mt(px(Q/2,R)+12,py(Q/2,R)+8,"−*π*/4",{size:17,color:ORANGE,anchor:"start",op:fade(p,3)}):null}
{on(p,4)?<g opacity={fade(p,4)}>{ln([CX,CY],P(Math.PI/2),AX,2,1,"4 5")}{ln([CX,CY],P(-Math.PI/2),AX,2,1,"4 5")}<circle cx={CX}cy={CY-R}r="6"fill="white"stroke={TX}strokeWidth="2"/><circle cx={CX}cy={CY+R}r="6"fill="white"stroke={TX}strokeWidth="2"/>{mt(CX+12,CY-R-8,"left out",{size:15,anchor:"start",color:T2})}{mt(CX+12,CY+R+20,"left out",{size:15,anchor:"start",color:T2})}</g>:null}
{mt(X,Y0+40,"slope = −1 ÷ 1 = −1",{anchor:"start",op:fade(p,1)})}
{mt(X,Y0+80,"3*π*/4: same line, same slope",{anchor:"start",color:T2,op:fade(p,2)})}
{mt(X,Y0+130,"arctan(−1) = −*π*/4",{anchor:"start",size:22,bold:true,op:fade(p,3)})}
{mt(X,Y0+185,"range: −*π*/2 < angle < *π*/2",{anchor:"start",color:GREEN,op:fade(p,4)})}
{mt(X,Y0+215,"(the ends are left out)",{anchor:"start",size:16,color:T2,op:fade(p,4)})}</g>)}`,
};
