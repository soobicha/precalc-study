module.exports = {
  id: 'u2l9_even', body: 330, circle: true,
  caps: [
    'Start with an angle *θ* (here $40°$). Its point has *x* = cos~*θ* (blue) and *y* = sin~*θ* (red).',
    'Now turn the same amount the other way: −*θ*. The new point is the mirror image across the *x*-axis.',
    'Same left-right position: cos$(−θ) =$ cos~*θ*. Cosine is even.',
    'Height flips sign: sin$(−θ) = −$sin~*θ*. Sine is odd. Tangent, sine over cosine, is odd too: tan$(−θ) = −$tan~*θ*.',
  ],
  consts: `const CX=210,CY=Y0+185,R=135,T=40*Math.PI/180;`,
  scene: `function scene(p){const X=420;const q=-T*seg(p,1);const f2=fade(p,2),f3=fade(p,3);return(<g>{axes(R*1.22)}
{wedge(34,0,T,GREEN,0.3)}{ray(T,GREEN,3,1,R)}{ln([CX,CY+2],[px(T),CY+2],BLUE,6)}{ln([px(T),CY],P(T),RED,6)}{mt(CX+44,CY-10,"*θ*",{size:17,color:GREEN,anchor:"start"})}
{p>0?<g>{wedge(34,q,0,ORANGE,0.3)}{turn(48,0,q,ORANGE)}{ray(q,ORANGE,3,1,R)}</g>:null}
{p>1?<g opacity={f2}>{ln([CX,CY-2],[px(-T),CY-2],BLUE,6)}</g>:null}
{p>2?<g opacity={f3}>{ln([px(-T),CY],P(-T),RED,6)}{mt(px(-T)+10,py(-T)/2+CY/2+5,"−0.64",{size:16,color:RED,anchor:"start"})}{mt(px(T)+10,py(T)/2+CY/2+5,"0.64",{size:16,color:RED,anchor:"start"})}</g>:null}
{p>0&&seg(p,1)>=0.999?mt(CX+58,CY+40,"−*θ*",{size:17,color:ORANGE,anchor:"start"}):null}
{mt(X,Y0+40,"cos *θ* ≈ 0.77,  sin *θ* ≈ 0.64",{size:17,anchor:"start"})}
{mt(X,Y0+110,"cos(−*θ*) = cos *θ* ≈ 0.77   (even)",{size:17,color:BLUE,anchor:"start",op:f2})}
{mt(X,Y0+150,"sin(−*θ*) = −sin *θ*   (odd)",{size:17,color:RED,anchor:"start",op:f3})}
{mt(X,Y0+190,"tan(−*θ*) = −tan *θ*   (odd)",{size:17,anchor:"start",op:f3})}</g>)}`,
};
