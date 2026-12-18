module.exports = {
  id: 'u4l6_divide', iv: true, body: 300,
  caps: [
    'Divide $(x² − 3x − 4)/(−3x − 15)$ by $(x² − 16)/(x² − x − 30)$. Everything is factored below. Note that $−3x − 15 = −3(x + 5)$, not $−3(x − 5)$.',
    'Restrictions, source 1: the first bottom, $−3(x + 5)$, is $0$ at *x*~$= −5$.',
    'Source 2: the second bottom, $(x − 6)(x + 5)$, is $0$ at *x*~$= 6$, and again at $−5$.',
    'Source 3: the top of the fraction you divide by. At *x*~$= 4$ or *x*~$= −4$ that fraction is $0$, and you cannot divide by $0$.',
    'Now flip only the second fraction and change the ÷ to a times sign. The first fraction stays as it is.',
    'Cancel factors that sit on a top and a bottom: the orange $(x~−~4)$ pair and the purple $(x~+~5)$ pair.',
    'Result: $(x + 1)(x − 6)/(−3(x + 4))$. Its bottom still shows *x*~$≠ −4$; write the other three: *x*~$≠ −5, 4, 6$.',
  ],
  scene: `function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f6=fade(p,6);const sw=p>3?ease(Math.min(1,Math.max(0,p-3))):0;
const rich=(x,y,parts,size,op)=><text x={x}y={y}fontSize={size}fontFamily={SF}textAnchor="middle"opacity={op}>{parts.map((q,k)=>q.at(0).split("*").map((t,j)=><tspan key={k+"_"+j}fill={q.at(1)}fontStyle={j%2?"italic":"normal"}fillOpacity={q.at(2)===undefined?1:q.at(2)}>{t}</tspan>))}</text>;
const c=p>4?1-0.75*fade(p,5):1;const YT=Y0+40,YL=Y0+54,YB=Y0+88;
const L1=180,L2=500;
const ul=(x,y,w,op)=><line x1={x-w/2}x2={x+w/2}y1={y}y2={y}stroke={RED}strokeWidth="3"opacity={op}/>;
const u1=f1*(1-f2),u2=f2*(1-f3),u3=f3*(1-fade(p,4));
const rows=[["first bottom  −3(*x* + 5):","*x* ≠ −5"],["second bottom  (*x* − 6)(*x* + 5):","*x* ≠ 6, −5"],["top of the divisor  (*x* + 4)(*x* − 4):","*x* ≠ −4, 4"]];
const rf=[f1,f2,f3];
return(<g>
{rich(L1,YT,[["(*x* − 4)",ORANGE,c],["(*x* + 1)",TX]],22)}<line x1={L1-105}x2={L1+105}y1={YL}y2={YL}stroke={TX}strokeWidth="2"/>{rich(L1,YB,[["−3",TX],["(*x* + 5)",PURPLE,c]],22)}
{mt(340,YL+8,"÷",{size:26,op:1-sw})}{mt(340,YL+8,"·",{size:30,op:sw})}
{rich(L2,lerp(YT,YB,sw),[["(*x* + 4)",TX],["(*x* − 4)",ORANGE,c]],22)}<line x1={L2-105}x2={L2+105}y1={YL}y2={YL}stroke={TX}strokeWidth="2"/>{rich(L2,lerp(YB,YT,sw),[["(*x* − 6)",TX],["(*x* + 5)",PURPLE,c]],22)}
{ul(L1,YB+10,150,u1)}{ul(L2,YB+10,190,u2)}{ul(L2,YT+10,190,u3)}
{p>5?<g opacity={f6}>{mt(60,Y0+150,"=",{size:24})}{rich(220,Y0+134,[["(*x* + 1)(*x* − 6)",TX]],22)}<line x1={130}x2={310}y1={Y0+146}y2={Y0+146}stroke={TX}strokeWidth="2"/>{rich(220,Y0+178,[["−3(*x* + 4)",TX]],22)}{mt(330,Y0+154,",  *x* ≠ −5, 4, 6",{size:21,bold:true,color:RED,anchor:"start"})}</g>:null}
<rect x="30"y={Y0+212}width="700"height="84"rx="6"fill="none"stroke="var(--cds-chart-grid)"/>
{mt(44,Y0+206,"forbidden *x*-values",{size:14,color:T2,anchor:"start"})}
{rows.map((r,k)=><g key={"r"+k}opacity={rf.at(k)}>{mt(50,Y0+236+k*25,r.at(0),{size:16,anchor:"start"})}{mt(400,Y0+236+k*25,r.at(1),{size:16,bold:true,color:RED,anchor:"start"})}</g>)}
</g>)}`,
};
