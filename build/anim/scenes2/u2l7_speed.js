module.exports = {
  id: 'u2l7_speed', body: 285,
  caps: [
    'One full turn of *x*, from $0$ to $2π$. The wave *y*~$=$~cos~*x* meets the line *y*~$=~−1/6$ twice: solutions $2π$ apart in each family.',
    'Now cos$(8$*x*$)$: the inside 8*x* runs eight times faster, so the wave squeezes into $8$ full waves. It meets the line $16$ times.',
    'The pattern now repeats every $2π/8~=~π/4~≈~0.785$. That is why the answer is $±0.22~+~0.785$*n*: divide the $2π$*n* by $8$ too.',
    'Forget to divide the $2π$*n* and you keep only the two ringed points in this stretch, missing $14$ of the $16$ solutions.',
  ],
  consts: `const GX=50,GW=600,MY=Y0+135,AM=80,TP=2*Math.PI,ACS=Math.acos(-1/6);const gx=t=>GX+GW*t/TP;const sols=k=>{const r=[];for(let n=-1;n<=k+1;n++){[ACS,-ACS].forEach(a=>{const t=(a+TP*n)/k;if(t>=0&&t<=TP)r.push(t)})}return r};`,
  scene: `function scene(p){const k=lerp(1,8,seg(p,1));let d="";for(let i=0;i<=600;i++){const t=TP*i/600;d+=(i?" L ":"M ")+gx(t)+" "+(MY-AM*Math.cos(k*t))}const rest=p<=0||seg(p,1)>=0.999;const ss=rest?sols(p<=0?1:8):[];const hy=MY+AM/6;const f3=fade(p,2),f4=fade(p,3);return(<g>
{ln([GX-10,MY],[GX+GW+10,MY],AX,1.2)}{ln([GX,MY-AM-14],[GX,MY+AM+14],AX,1.2)}
{[[Math.PI/2,"*π*/2"],[Math.PI,"*π*"],[1.5*Math.PI,"3*π*/2"],[TP,"2*π*"]].map((q,i)=><g key={i}>{ln([gx(q.at(0)),MY-AM-16],[gx(q.at(0)),MY+AM+8],AX,0.6,1,"2 4")}{mt(gx(q.at(0)),MY-AM-22,q.at(1),{size:14,color:T2})}</g>)}
{mt(GX-8,MY-AM+5,"1",{size:14,color:T2,anchor:"end"})}{mt(GX-8,MY+AM+5,"−1",{size:14,color:T2,anchor:"end"})}
<path d={d}fill="none"stroke={BLUE}strokeWidth="2.5"/>
{ln([GX,hy],[GX+GW+6,hy],TX,1.5,1,"6 4")}{mt(GX+GW+14,hy+5,"*y* = −1/6",{size:15,anchor:"start"})}
{ss.map((t,i)=><g key={i}>{dot([gx(t),hy],GREEN,5)}</g>)}
{p>=0.999&&f4>0?[ACS/8,TP-ACS/8].map((t,i)=><circle key={"r"+i}cx={gx(t)}cy={hy}r="11"fill="none"stroke={ORANGE}strokeWidth="2.5"opacity={f4}/>):null}
{p>1?<g opacity={f3}>{ln([gx(ACS/8),MY+AM+22],[gx(ACS/8+Math.PI/4),MY+AM+22],PURPLE,2.5)}{ln([gx(ACS/8),MY+AM+14],[gx(ACS/8),MY+AM+30],PURPLE,2)}{ln([gx(ACS/8+Math.PI/4),MY+AM+14],[gx(ACS/8+Math.PI/4),MY+AM+30],PURPLE,2)}{mt(gx(ACS/8+Math.PI/4)+8,MY+AM+28,"*π*/4 ≈ 0.785 apart",{size:16,color:PURPLE,anchor:"start"})}</g>:null}
{mt(GX+GW,Y0+10,p<=0?"cos *x*: 2 solutions in [0, 2*π*]":rest?"cos(8*x*): 16 solutions in [0, 2*π*]":"",{size:16,color:GREEN,anchor:"end"})}
{mt(GX,MY+AM+70,"ringed: 0.22 + 2*π**n* and −0.22 + 2*π**n*, only 2 of the 16",{size:16,color:ORANGE,anchor:"start",op:f4})}</g>)}`,
};
