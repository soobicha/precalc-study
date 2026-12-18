module.exports = {
  id: 'u2l7_cos', body: 330, circle: true,
  caps: [
    'Solve cos~*x*~$=~−1/6$. Cosine is the left-right position of the point, so draw a standing line at $−1/6$. It hits the circle twice.',
    'The calculator gives one: cos⁻¹$(−1/6)~≈~1.74$ (radians, about $99.6°$), on the top half.',
    'Its mirror partner across the *x*-axis: turn the same amount the other way (clockwise). That is $−1.74$, same left-right position.',
    'Add full turns to both: *x*~$≈~1.74~+~2π$*n* or *x*~$≈~−1.74~+~2π$*n*. For sine the partner was $π~−~θ$; for cosine it is $−θ$.',
  ],
  consts: `const CX=220,CY=Y0+170,R=135,A=Math.acos(-1/6),PI=Math.PI;`,
  scene: `function scene(p){const X=400;const m=lerp(0,A,seg(p,1)),q=lerp(0,-A,seg(p,2));const vx=CX-R/6;return(<g>{axes(R*1.22)}
{ln([vx,CY-R*1.22],[vx,CY+R*1.22],BLUE,2,1,"7 5")}
{p>0?<g>{wedge(36,0,m,GREEN,0.35)}{turn(48,0,m,GREEN)}</g>:null}
{p>1?<g>{wedge(36,q,0,ORANGE,0.35)}{turn(48,0,q,ORANGE)}{ray(q,ORANGE,3,1,R)}</g>:null}
{p>1&&seg(p,2)>=0.999?<g>{ln([CX,CY+3],[vx,CY+3],BLUE,6)}{mt(px(-A)-10,py(-A)+20,"−1.74",{size:17,color:ORANGE,anchor:"end"})}</g>:null}
{p>0?<g>{ln([CX,CY-3],[vx,CY-3],BLUE,6,fade(p,1))}{ray(m,GREEN,3,1,R)}</g>:null}
{p>0?mt(px(A)-10,py(A)-10,"1.74",{size:17,color:GREEN,anchor:"end",op:fade(p,1)}):null}
{mt(X,Y0+30,"left-right position = −1/6",{anchor:"start",size:17,color:BLUE})}
{mt(X,Y0+68,"cos⁻¹(−1/6) ≈ 1.74   (≈ 99.6°)",{anchor:"start",size:17,color:GREEN,op:fade(p,1)})}
{mt(X,Y0+103,"partner: −1.74   (≈ −99.6°)",{anchor:"start",size:17,color:ORANGE,op:fade(p,2)})}
{mt(X,Y0+160,"sine: partner of *θ* is *π* − *θ*",{anchor:"start",size:17,op:fade(p,3)})}
{mt(X,Y0+190,"cosine: partner of *θ* is −*θ*",{anchor:"start",size:17,op:fade(p,3)})}
{mt(X,Y0+250,"*x* ≈ ±1.74 + 2*π**n*",{anchor:"start",size:19,bold:true,op:fade(p,3)})}</g>)}`,
};
