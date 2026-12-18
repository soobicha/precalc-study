module.exports = {
  id: 'u2l9_stack', body: 330, circle: true,
  caps: [
    'Is sin$(30° + 60°)$ the same as sin~$30°$ + sin~$60°$? Sine is the height of the point on the unit circle. Test it.',
    'sin~$30° = 1/2$: the height of the point at $30°$ (red bar).',
    'sin~$60° ≈ 0.87$: the height of the point at $60°$.',
    'Stack the two heights: $0.5 + 0.87 ≈ 1.37$. That is above the top of the circle, and no point on the circle is higher than $1$.',
    'The real answer: $30° + 60° = 90°$, straight up, height exactly $1$. So sin$(30° + 60°) ≠$ sin~$30°$ + sin~$60°$. Sine does not split over a sum.',
  ],
  consts: `const CX=200,CY=Y0+205,R=120,D=Math.PI/180;`,
  scene: `function scene(p){const X=470;const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const sx=CX+R*1.6;const h1=R*0.5,h2=R*Math.sin(60*D),u=seg(p,3);return(<g>{axes(R*1.1)}
{ln([20,CY-R],[sx+40,CY-R],AX,1,0.6,"3 4")}{mt(20,CY-R-6,"height 1",{size:14,color:T2,anchor:"start"})}
{p>0?<g opacity={f1*(1-0.6*f4)}>{wedge(34,0,30*D,GREEN,0.3)}{ray(30*D,GREEN,2.5,1,R)}{ln([px(30*D),CY],P(30*D),RED,6)}{mt(px(30*D)+12,CY-h1/2+5,"1/2",{size:16,color:RED,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2*(1-0.6*f4)}>{ray(60*D,PURPLE,2.5,1,R)}{ln([px(60*D),CY],P(60*D),RED,6)}{mt(px(60*D)+8,py(60*D)+2,"0.87",{size:16,color:RED,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{ln([sx,CY],[sx,CY-h1],RED,8)}{ln([sx,CY-h1],[sx,CY-h1-h2*u],RED,8,0.6)}{mt(sx+10,CY-h1-h2*u+4,"0.5 + 0.87 ≈ 1.37",{size:16,color:RED,anchor:"start",op:u})}</g>:null}
{p>3?<g opacity={f4}>{ray(90*D,ORANGE,3,1,R)}{ln([CX+3,CY],[CX+3,CY-R],RED,6)}{mt(CX-8,CY-R-10,"90°: height 1",{size:16,color:ORANGE,anchor:"end"})}</g>:null}
{mt(X,Y0+190,"sin 30° = 0.5",{size:17,anchor:"start",op:f1})}{mt(X,Y0+220,"sin 60° ≈ 0.87",{size:17,anchor:"start",op:f2})}
{mt(X,Y0+270,"sin 90° = 1, not 1.37",{size:18,bold:true,anchor:"start",op:f4})}</g>)}`,
};
