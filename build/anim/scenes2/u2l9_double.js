module.exports = {
  id: 'u2l9_double', body: 330, circle: true,
  caps: [
    'The $3$-$4$-$5$ triangle: for angle~*B*, cos~*B*~$= 3/5$ and sin~*B*~$= 4/5$. So *B*~$≈ 53°$. Put *B* on the unit circle.',
    'The point at angle *B*: left-right position $0.6$ (blue), height $0.8$ (red).',
    'Double the angle: turn another *B*. Now 2*B*~$≈ 106°$, past straight up, so the point is left of the *y*-axis.',
    'cos~2*B*~$=$~cos²*B*~$−$~sin²*B*~$= 9/25 − 16/25 = −7/25 = −0.28$. Negative, as the picture says: the blue bar now points left.',
  ],
  consts: `const CX=210,CY=Y0+190,R=135,B=Math.atan2(4,3);`,
  scene: `function scene(p){const X=420;const m=p<=1?B:lerp(B,2*B,seg(p,2));const f1=fade(p,1),f3=fade(p,3);return(<g>{axes(R*1.22)}
{p>0?<g opacity={f1}>{wedge(30,0,B,GREEN,0.3)}{ray(B,GREEN,3,1,R)}{ln([CX,CY+2],[px(B),CY+2],BLUE,6)}{ln([px(B),CY],P(B),RED,6)}{mt(CX+40,CY-14,"*B*",{size:16,color:GREEN,anchor:"start"})}</g>:null}
{p>1?<g>{wedge(46,B,m,ORANGE,0.3)}{turn(58,B,m,ORANGE)}{ray(m,ORANGE,3,1,R)}</g>:null}
{p>2?<g opacity={f3}>{ln([CX,CY-3],[px(2*B),CY-3],BLUE,7)}{mt(px(2*B)-6,CY+22,"−0.28",{size:16,color:BLUE,anchor:"middle"})}</g>:null}
{mt(X,Y0+40,"cos *B* = 3/5 = 0.6",{size:17,color:BLUE,anchor:"start",op:1})}{mt(X,Y0+70,"sin *B* = 4/5 = 0.8",{size:17,color:RED,anchor:"start"})}
{mt(X,Y0+120,"2*B* ≈ 106°: left of the *y*-axis",{size:17,color:ORANGE,anchor:"start",op:fade(p,2)})}
{mt(X,Y0+175,"cos 2*B* = 9/25 − 16/25",{size:17,anchor:"start",op:f3})}{mt(X+20,Y0+205,"= −7/25 = −0.28",{size:18,bold:true,anchor:"start",op:f3})}</g>)}`,
};
