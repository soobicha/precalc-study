module.exports = {
  id: 'u2l10_split', body: 340, circle: true,
  caps: [
    'Find sin$(7π/12)$. In degrees $7π/12 = 105°$, which is not on our table. Count in twelfths: the table angles are $2π/12$, $3π/12$ and $4π/12$ (tick marks).',
    'Turn $3π/12 = π/4$ ($45°$) first.',
    'Then turn $4π/12 = π/3$ ($60°$) more. Together $3 + 4 = 7$ twelfths: we land at $7π/12$ ($105°$), just past straight up.',
    'The height (red) is sin$(π/4 + π/3)$. Sine of a sum is not the sum of the sines, so use the formula: sin~$π/4$~cos~$π/3$~+~cos~$π/4$~sin~$π/3$.',
    '$= (√2/2)(1/2) + (√2/2)(√3/2) = (√2 + √6)/4 ≈ 0.966$. The red bar is just under the top of the circle (height $1$), as it should be.',
  ],
  consts: `const CX=200,CY=Y0+195,R=130,A=Math.PI/4,Q=Math.PI/3;`,
  scene: `function scene(p){const X=410;const m1=A*seg(p,1),m2=A+Q*seg(p,2);const f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);return(<g>{axes(R*1.13)}
{[0,1,2,3,4,5,6,7,8,9,10,11,12].map(k=><g key={k}>{ln(P(k*Math.PI/12,R-6),P(k*Math.PI/12,R+6),AX,k%3===0?2:1.2)}</g>)}
{p>0?<g>{wedge(44,0,m1,GREEN,0.3)}{turn(50,0,m1,GREEN)}{p<=1.001?ray(m1,GREEN,3,1,R):null}{mt(px(A/2,72),py(A/2,72)+5,"*π*/4",{size:16,color:GREEN,op:fade(p,1)})}</g>:null}
{p>1?<g>{wedge(62,A,m2,ORANGE,0.3)}{turn(68,A,m2,ORANGE)}{ray(m2,ORANGE,3,1,R)}{mt(px(A+Q/2,92),py(A+Q/2,92)+5,"*π*/3",{size:16,color:ORANGE,op:f2})}</g>:null}
{p>2?<g opacity={f3}>{ln([px(A+Q),CY],P(A+Q),RED,6)}</g>:null}
{p>3?<g opacity={f4}>{ln([CX-R-10,CY-R],[CX+R+10,CY-R],AX,1,0.7,"3 4")}{mt(CX+R+14,CY-R+5,"height 1",{size:14,color:T2,anchor:"start"})}{mt(px(A+Q)-10,py(A+Q)+R*0.48,"0.966",{size:16,color:RED,anchor:"end"})}</g>:null}
{mt(X,Y0+40,"7*π*/12 = 3*π*/12 + 4*π*/12",{size:17,anchor:"start",op:f2})}{mt(X+20,Y0+70,"= *π*/4 + *π*/3   (45° + 60°)",{size:17,anchor:"start",op:f2})}
{mt(X,Y0+125,"sin(*π*/4 + *π*/3)",{size:17,color:RED,anchor:"start",op:f3})}{mt(X+20,Y0+155,"= sin *π*/4 cos *π*/3",{size:17,anchor:"start",op:f3})}{mt(X+40,Y0+182,"+ cos *π*/4 sin *π*/3",{size:17,anchor:"start",op:f3})}
{mt(X+20,Y0+235,"= (√2 + √6)/4 ≈ 0.966",{size:18,bold:true,color:RED,anchor:"start",op:f4})}</g>)}`,
};
