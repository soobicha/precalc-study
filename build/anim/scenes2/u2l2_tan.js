module.exports = {
  id: 'u2l2_tan', body: 380, circle: true,
  caps: [
    'Tangent is the slope of the terminal ray. Take the angle $0.46$ radians (about $26°$): its ray climbs about $1$ up for every $2$ across, so tan$(0.46)~≈~1/2$.',
    'Add a half turn: $0.46~+~π$ (about $206°$). The new ray points exactly the opposite way.',
    'Both rays lie on one straight line through the center (dotted). One line has one slope, so tan$(0.46~+~π)~=$~tan$(0.46)$.',
    'Compare the mirror image $π~−~0.46$ (about $154°$). That ray runs downhill to the right, just as steep: tan$(π~−~0.46)~≈~−1/2$.',
    'So tangent repeats every half turn: tan(*θ*~$+~π)~=$~tan~*θ*. Sine and cosine need a full turn, $2π$, to repeat.',
  ],
  consts: `const CX=250,CY=Y0+190,R=140,T=0.46;`,
  scene: `function scene(p){const a2=T+Math.PI*seg(p,1);const X=480;return(<g>{axes(R*1.3)}
{ln([px(0),CY-R*1.25],[px(0),CY+R*1.25],GREEN,1.5,1,"4 4")}{mt(px(0)+6,CY-R*1.12,"*x* = 1",{size:15,color:GREEN,anchor:"start"})}
{ln([px(0),CY],[px(0),CY-R*Math.tan(T)],GREEN,6)}{mt(px(0)+8,CY-R*Math.tan(T)/2+6,"≈ 1/2",{size:16,color:GREEN,anchor:"start"})}
{wedge(36,0,T,RED,0.18)}
{on(p,2)?ln(P(T,-R*1.35),P(T,R*1.35),PURPLE,2.5,fade(p,2),"2 6"):null}
{on(p,1)?turn(26,T,a2,PURPLE):null}{ray(T,RED,3.5)}{on(p,1)?ray(a2,PURPLE,3.5):null}
{on(p,3)?ray(Math.PI-T,ORANGE,3.5,fade(p,3)):null}{on(p,3)?ln([CX,CY-R*1.25],[CX,CY+R*1.25],ORANGE,1.5,fade(p,3),"3 5"):null}
{mt(X,Y0+40,"tan(0.46) ≈ 1/2  (uphill)",{anchor:"start",color:RED})}
{mt(X,Y0+80,"tan(0.46 + *π*) ≈ 1/2  (same line)",{anchor:"start",color:PURPLE,op:fade(p,2)})}
{mt(X,Y0+120,"tan(*π* − 0.46) ≈ −1/2  (downhill)",{anchor:"start",color:ORANGE,op:fade(p,3)})}
{mt(X,Y0+180,"period of tan = *π*",{anchor:"start",size:20,bold:true,op:fade(p,4)})}
{mt(X,Y0+212,"period of sin and cos = 2*π*",{anchor:"start",size:18,op:fade(p,4)})}</g>)}`,
};
