module.exports = {
  id: 'u8l2_bag', body: 300,
  consts: `const BX=50,BY=Y0+70,WX=450;const SL=[[100,BY+60],[160,BY+60],[220,BY+60],[130,BY+125],[190,BY+125]];const D1=[320,BY+92],D2=[384,BY+92];
function mb(a,c,lbl){return<g><circle cx={a.at(0)}cy={a.at(1)}r="18"fill={c}fillOpacity="0.85"stroke={c}strokeWidth="2"/>{mt(a.at(0),a.at(1)+5,lbl,{size:14,bold:true,color:"#ffffff"})}</g>}
function mv(A,B,u){return[lerp(A.at(0),B.at(0),u),lerp(A.at(1),B.at(1),u)]}`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);const back=seg(p,4);const u1=seg(p,1)*(1-back),u2=seg(p,2)*(1-back);return(<g>
<rect x={BX}y={BY}width="230"height="170"rx="22"fill="none"stroke={AX}strokeWidth="2"/>{mt(BX+115,BY+196,"bag",{size:14,color:T2})}
{mb(SL.at(0),GREEN,"G")}{mb(SL.at(3),ORANGE,"O")}{mb(SL.at(4),ORANGE,"O")}
{mb(mv(SL.at(1),D2,u2),GREEN,"G")}{mb(mv(SL.at(2),D1,u1),GREEN,"G")}
{p>0&&4>p?<g opacity={a1}>{mt(D1.at(0),D1.at(1)-30,"1st",{size:13,color:T2})}</g>:null}
{p>1&&4>p?<g opacity={a2}>{mt(D2.at(0),D2.at(1)-30,"2nd",{size:13,color:T2})}</g>:null}
{mt(WX,BY-30,"start: 3 green, 2 orange",{size:16,anchor:"start",color:T2})}
{p>0?<g opacity={a1}>{mt(WX,BY+6,"1st green: 3 of 5",{size:17,anchor:"start"})}{mt(WX+170,BY+6,"= 3/5",{size:17,anchor:"start",bold:true})}</g>:null}
{p>1?<g opacity={a2}>{mt(WX,BY+44,"left: 2 green, 2 orange",{size:15,anchor:"start",color:T2})}{mt(WX,BY+72,"2nd green: 2 of 4",{size:17,anchor:"start"})}{mt(WX+170,BY+72,"= 2/4",{size:17,anchor:"start",bold:true})}</g>:null}
{p>2?<g opacity={a3}>{mt(WX,BY+118,"3/5 · 2/4 = 6/20 = 3/10",{size:19,anchor:"start",bold:true,color:GREEN})}</g>:null}
{p>3?<g opacity={a4}>{mt(WX,BY+164,"put back: 3/5 · 3/5",{size:17,anchor:"start",color:BLUE})}{mt(WX+20,BY+190,"= 9/25 = 0.36",{size:17,anchor:"start",bold:true,color:BLUE})}{mt(WX,BY+218,"(not 3/10 = 0.30)",{size:14,anchor:"start",color:T2})}</g>:null}
</g>)}`,
  caps: [
    'A bag holds $3$ green and $2$ orange marbles. Draw one, keep it out, then draw another. What is the chance both are green?',
    'First draw: $3$ of the $5$ marbles are green, so the first is green with probability $3/5$.',
    'That green marble stays out. The bag now holds $2$ green and $2$ orange, so the second is green with probability $2/4$, not $3/5$.',
    'Multiply along the way: $3/5~·~2/4~=~6/20~=~3/10$. The first draw changed the second’s chances: these events are dependent.',
    'If the first marble is put back, the bag looks the same each time: $3/5~·~3/5~=~9/25~=~0.36$. Independent draws give a different answer.',
  ],
};
