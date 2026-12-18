module.exports = {
  id: 'u2l8_spring', body: 340, circle: true,
  caps: [
    'Call the inside *θ*~$= 2π$*d*$/365$. One lap of the circle is one year, starting at day $0$ on the right: summer, the hottest point.',
    '$20°$C means cos~*θ*~$= −0.2$: a standing line at $−0.2$. It hits the circle twice, once in autumn (top) and once in spring (bottom).',
    'The calculator: cos⁻¹$(−0.2) ≈ 1.77$ (radians, about $102°$). That is the top point, reached first: day $1.77 × 365/(2π) ≈ 103$, autumn.',
    'Keep turning. The bottom point is at $2π − 1.77 ≈ 4.51$ (about $258°$): the −*θ* partner plus one full turn, so it lands in the first year.',
    'Day $4.511 × 365/(2π) ≈ 262$: the first spring day with a $20°$C high. Pressing cos⁻¹ alone would have given the autumn day.',
  ],
  consts: `const CX=210,CY=Y0+175,R=130,A=Math.acos(-0.2),PI=Math.PI,DY=365/(2*PI);`,
  scene: `function scene(p){const X=392;const m=p<=2?lerp(0,A,seg(p,2)):lerp(A,2*PI-A,seg(p,3));const vx=CX-0.2*R;const f1=fade(p,1),f4=fade(p,4);return(<g>{axes(R*1.22)}
{mt(CX+R+8,CY+20,"summer",{size:14,color:T2,anchor:"start"})}{mt(CX+R+8,CY+36,"day 0",{size:14,color:T2,anchor:"start"})}
{mt(CX+12,CY-R-8,"autumn",{size:14,color:T2,anchor:"start"})}{mt(CX-R-8,CY+20,"winter",{size:14,color:T2,anchor:"end"})}{mt(CX+12,CY+R+20,"spring",{size:14,color:T2,anchor:"start"})}
{p>0?<g opacity={f1}>{ln([vx,CY-R*1.22],[vx,CY+R*1.22],BLUE,2,1,"7 5")}{ln([CX,CY],[vx,CY],BLUE,6)}{dot(P(A),BLUE,5)}{dot(P(-A),BLUE,5)}</g>:null}
{p>1?<g>{wedge(30,0,Math.min(m,A),GREEN,0.35)}{turn(44,0,m,p>2?ORANGE:GREEN)}{ray(m,p>2?ORANGE:GREEN,3,1,R)}</g>:null}
{p>1?mt(X,Y0+30,"day "+Math.round(m*DY),{size:20,bold:true,anchor:"start"}):null}
{p>1?mt(px(A)-8,py(A)-10,"1.77",{size:16,color:GREEN,anchor:"end",op:fade(p,2)}):null}
{p>2&&seg(p,3)>=0.999?mt(px(-A)-8,py(-A)+22,"4.51",{size:16,color:ORANGE,anchor:"end"}):null}
{mt(X,Y0+75,"cos *θ* = −0.2",{size:17,color:BLUE,anchor:"start",op:f1})}
{mt(X,Y0+112,"cos⁻¹(−0.2) ≈ 1.77: day 103 (autumn)",{size:16,color:GREEN,anchor:"start",op:fade(p,2)})}
{mt(X,Y0+149,"2*π* − 1.77 ≈ 4.51: day 262 (spring)",{size:16,color:ORANGE,anchor:"start",op:fade(p,3)})}
{mt(X,Y0+205,"*d* ≈ 4.511 × 365/(2*π*) ≈ 262",{size:18,bold:true,anchor:"start",op:f4})}</g>)}`,
};
