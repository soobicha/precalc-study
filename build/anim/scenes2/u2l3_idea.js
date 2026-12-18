module.exports = {
  id: 'u2l3_idea', body: 360, circle: true,
  caps: [
    'arcsin$(1/2)$ asks: which angle has sine $1/2$? Sine is the height of the point on the unit circle.',
    'Draw the height $1/2$: a flat line across the circle. It hits the circle twice.',
    'Both points have height $1/2$: one at $π/6$~$(30°)$, one at $5π/6$~$(150°)$. Two answers is one too many for a function.',
    'The agreed rule: arcsine only answers from the right half of the circle, from $−π/2$~$(−90°)$ up to $π/2$~$(90°)$.',
    'Only one of the two points is in the right half. So arcsin$(1/2)~=~π/6$~$(30°)$.',
  ],
  consts: `const CX=230,CY=Y0+180,R=140,A1=Math.PI/6,A2=5*Math.PI/6;`,
  scene: `function scene(p){const h=py(A1);const g=seg(p,1);const X=450;const lo=on(p,4)?1-0.75*seg(p,4):1;return(<g>{on(p,3)?wedge(R,-Math.PI/2,Math.PI/2,GREEN,0.12*fade(p,3)):null}{axes(R*1.2)}
{on(p,1)?ln([CX-R*1.2,h],[CX-R*1.2+2.4*R*g,h],RED,2,1,"7 5"):null}
{on(p,2)?<g opacity={lo}>{wedge(30,0,A2,ORANGE,0.25*fade(p,2))}{ln([px(A2),CY],P(A2),RED,6,fade(p,2))}{ray(A2,TX,3,fade(p,2),R)}{mt(px(A2)-8,py(A2)-12,"5*π*/6",{size:17,anchor:"end",color:ORANGE,op:fade(p,2)})}</g>:null}
{on(p,2)?<g>{wedge(44,0,A1,GREEN,0.3*fade(p,2))}{ln([px(A1),CY],P(A1),RED,6,fade(p,2))}{ray(A1,TX,3,fade(p,2),R)}{mt(px(A1)+10,py(A1)-12,"*π*/6",{size:17,anchor:"start",color:GREEN,op:fade(p,2)})}</g>:null}
{on(p,3)?mt(CX+R*0.45,CY+R*0.5,"arcsine’s half",{size:16,color:GREEN,op:fade(p,3)}):null}
{mt(X,Y0+40,"height = 1/2",{anchor:"start",color:RED,op:fade(p,1)})}
{mt(X,Y0+80,"sin(*π*/6) = 1/2",{anchor:"start",op:fade(p,2)})}
{mt(X,Y0+112,"sin(5*π*/6) = 1/2",{anchor:"start",op:fade(p,2)*lo})}
{mt(X,Y0+160,"allowed: −*π*/2 to *π*/2",{anchor:"start",color:GREEN,op:fade(p,3)})}
{mt(X,Y0+215,"arcsin(1/2) = *π*/6",{anchor:"start",size:22,bold:true,op:fade(p,4)})}</g>)}`,
};
