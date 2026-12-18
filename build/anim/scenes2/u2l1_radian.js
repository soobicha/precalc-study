module.exports = {
  id: 'u2l1_radian', body: 360, circle: true,
  caps: [
    'An angle measures a turn. Here is a circle of radius $1$. The red stick is exactly as long as the radius.',
    'Bend the stick onto the circle. The turn it covers is $1$ radian (about $57°$): the arc is exactly one radius long.',
    'Keep laying sticks around the circle. Half the circle takes about $3.14$ sticks, which is $π$. So a half turn is $π$ radians $=~180°$.',
    'The whole circle takes $2π~≈~6.28$ sticks. A full turn is $2π$ radians $=~360°$.',
    'Because $π~=~180°$, divide to get the special angles: $π/6~=~30°$, $π/4~=~45°$, $π/3~=~60°$, $π/2~=~90°$.',
  ],
  consts: `const CX=220,CY=Y0+180,R=120;const stick=(u)=>{const pts=[];for(let i=0;i<=20;i++){const s=i/20;pts.push([lerp(CX+R,px(s),u),lerp(CY-s*R,py(s),u)])}return pts};`,
  scene: `function scene(p){const u=seg(p,1);const st=stick(u);const half=Math.PI*seg(p,2);const full=Math.PI+Math.PI*seg(p,3);const X=450;const ang=on(p,3)?full:(on(p,2)?Math.max(1,half):1);return(<g>{axes(R*1.3)}
{ln([CX,CY],[CX+R,CY],TX,2.5)}{mt(CX+R/2,CY+24,"radius = 1",{size:16,color:T2})}
{on(p,2)?<path d={arcD(R,0,ang)}fill="none"stroke={ORANGE}strokeWidth="6"/>:null}
{on(p,2)?[1,2,3,4,5,6].filter(k=>k<=ang+0.001).map(k=><g key={k}>{ln(P(k,R-8),P(k,R+8),TX,2)}{mt(px(k,R+24),py(k,R+24)+6,""+k,{size:15,color:T2})}</g>):null}
<polyline points={st.map(q=>q.join(" ")).join(" ")}fill="none"stroke={RED}strokeWidth="6"strokeLinecap="round"/>
{on(p,1)&&!on(p,2)?wedge(40,0,u,RED,0.18):null}
{on(p,1)&&!on(p,2)?ray(u,RED,2.5,u,R):null}
{mt(X,Y0+40,"1 radian ≈ 57°",{anchor:"start",color:RED,op:fade(p,1)})}
{mt(X,Y0+80,"half turn = *π* radians = 180°",{anchor:"start",color:ORANGE,op:fade(p,2)})}
{mt(X,Y0+120,"full turn = 2*π* radians = 360°",{anchor:"start",color:ORANGE,op:fade(p,3)})}
{mt(X,Y0+175,"*π*/6 = 180°/6 = 30°",{anchor:"start",op:fade(p,4)})}
{mt(X,Y0+207,"*π*/4 = 180°/4 = 45°",{anchor:"start",op:fade(p,4)})}
{mt(X,Y0+239,"*π*/3 = 180°/3 = 60°",{anchor:"start",op:fade(p,4)})}
{mt(X,Y0+271,"*π*/2 = 180°/2 = 90°",{anchor:"start",op:fade(p,4)})}</g>)}`,
};
