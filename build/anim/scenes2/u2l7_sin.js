module.exports = {
  id: 'u2l7_sin', body: 330, circle: true,
  caps: [
    'Solve sin~*x*~$=~1/3$. Sine is the height of the point, so draw the height $1/3$: a flat line. It hits the circle twice.',
    'The calculator gives one: sin⁻¹$(1/3)~≈~0.34$ (radians, about $19°$), on the right half.',
    'Its mirror partner across the *y*-axis: go a half turn to $π$, then turn back $0.34$. That is $π~−~0.34~≈~2.80$ (about $160°$), same height.',
    'Add a full turn, $2π~≈~6.28$: you land on the very same point. So $0.34~+~2π~≈~6.62$ works too, and so does any number of full turns.',
    'Trap: add only a half turn, $π$, and you land on the opposite point, height $−1/3$. So $0.34~+~π$*n* is wrong; only $2π$*n* keeps the sine.',
  ],
  consts: `const CX=220,CY=Y0+170,R=135,A1=Math.asin(1/3),A2=Math.PI-A1,PI=Math.PI;`,
  scene: `function scene(p){const X=400;const m=p<=2?lerp(0,A1,seg(p,1)):lerp(A1,A1+2*PI,seg(p,3));const u2=seg(p,2);const pa=u2<0.6?lerp(0,PI,u2/0.6):lerp(PI,A2,(u2-0.6)/0.4);const g4=A1+PI*seg(p,4);const h=py(A1);return(<g>{axes(R*1.22)}
{ln([CX-R*1.22,h],[CX+R*1.22,h],RED,2,1,"7 5")}
{wedge(40,0,Math.min(m,A1),GREEN,0.35)}
{p>1?<g>{u2<0.6?turn(34,0,pa,ORANGE):turn(34,0,PI,ORANGE)}{u2>0.6?<g>{wedge(R*0.55,pa,PI,ORANGE,0.25)}{turn(R*0.62,PI,pa,ORANGE)}</g>:null}{ray(pa,ORANGE,3,1,R)}</g>:null}
{p>1&&u2>=0.999?ln([px(A2),CY],P(A2),RED,6):null}
{p>2?<g>{turn(58,A1,m,PURPLE)}{mt(CX+30,CY+84,"+2*π*",{size:17,color:PURPLE,anchor:"start",op:fade(p,3)})}</g>:null}
{p>3?<g>{turn(24,A1,g4,T2)}{ln([CX,CY],P(g4),T2,2.5,1,"6 4")}{dot(P(g4),T2)}</g>:null}
{p>=3.999?<g>{ln([CX-R*1.22,py(-A1)],[CX+R*1.22,py(-A1)],T2,1.5,1,"3 5")}{ln([px(A1+PI),CY],P(A1+PI),RED,6,0.45)}{mt(px(A1+PI)-8,py(A1+PI)+20,"−1/3",{size:16,color:T2,anchor:"end"})}</g>:null}
{p>0?<g>{ln([px(A1),CY],P(A1),RED,6)}{ray(m,GREEN,3,1,R)}</g>:null}
{p>0?mt(px(A1)+10,py(A1)-8,"0.34",{size:17,color:GREEN,anchor:"start",op:fade(p,1)}):null}
{p>1&&u2>=0.999?mt(px(A2)-10,py(A2)-8,"2.80",{size:17,color:ORANGE,anchor:"end"}):null}
{mt(X,Y0+30,"height = 1/3",{anchor:"start",size:17,color:RED})}
{mt(X,Y0+68,"sin⁻¹(1/3) ≈ 0.34   (≈ 19°)",{anchor:"start",size:17,color:GREEN,op:fade(p,1)})}
{mt(X,Y0+103,"*π* − 0.34 ≈ 2.80   (≈ 160°)",{anchor:"start",size:17,color:ORANGE,op:fade(p,2)})}
{mt(X,Y0+150,"0.34 + 2*π* ≈ 6.62: same point",{anchor:"start",size:17,color:PURPLE,op:fade(p,3)})}
{mt(X,Y0+197,"0.34 + *π* ≈ 3.48: height −1/3",{anchor:"start",size:17,color:T2,op:fade(p,4)})}
{mt(X,Y0+225,"not a solution",{anchor:"start",size:17,color:T2,op:fade(p,4)})}
{mt(X,Y0+290,"*x* ≈ 0.34 + 2*π**n*  or  *x* ≈ 2.80 + 2*π**n*",{anchor:"start",size:16,bold:true,op:fade(p,3)})}</g>)}`,
};
