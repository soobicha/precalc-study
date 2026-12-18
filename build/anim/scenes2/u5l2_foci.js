const XY=require('../xy.js');
module.exports = {
  id: 'u5l2_foci', iv: true, body: 262,
  consts: XY(190,"Y0+124",24,-6,6,-4,4,{step:2,skipX:[-4,-2,2,4],skipY:[]}),
  caps: [
    'The ellipse $x²/25 + y²/9 = 1$ has two foci, $(−4, 0)$ and $(4, 0)$. Pick a point *P* on the ellipse and measure its distance to each focus.',
    'At the vertex $(5, 0)$: $9$ to the left focus and $1$ to the right one. Total $9~+~1~=~10$.',
    'Slide *P* to the co-vertex $(0, 3)$. Each distance is $√(4² + 3²) = √25 = 5$. Total $5 + 5 = 10$ again.',
    'Slide on to $(−3,~2.4)$. Now the distances are $2.6$ and $7.4$. One grew, the other shrank by the same amount: total still $10$.',
    'All the way around, the blue and red bars trade length but always add to $10$, the length of the major axis ($2 · 5$).',
  ],
  scene: `function scene(p){const ts=[0,0,Math.PI/2,2.2143,2*Math.PI];const m=Math.min(4,Math.max(1,Math.ceil(p-0.0001)));const th=p<=0?0:lerp(ts.at(m-1),ts.at(m),seg(p,m));
const px=5*Math.cos(th),py=3*Math.sin(th);const d1=5+4*Math.cos(th),d2=5-4*Math.cos(th);const P=g(px,py);const F1=g(-4,0),F2=g(4,0);const f1=fade(p,1);
const BX=410,BW=30,BY=Y0+120;const r1=Math.round(d1*10)/10,r2=Math.round(d2*10)/10;
return(<g>
{grid()}
<ellipse cx={g(0,0).at(0)}cy={g(0,0).at(1)}rx={5*S}ry={3*S}fill="none"stroke={PURPLE}strokeWidth="3"/>
{p>0?<g opacity={f1}>{ln(F1,P,BLUE,3.5)}{ln(F2,P,RED,3.5)}</g>:null}
{dot(F1,BLUE,6)}{dot(F2,RED,6)}
{mt(F1.at(0)+4,F1.at(1)+(py>=-0.01?20:-10),"(−4, 0)",{size:14,color:BLUE,anchor:"start"})}{mt(F2.at(0)-4,F2.at(1)+(py>=-0.01?20:-10),"(4, 0)",{size:14,color:RED,anchor:"end"})}
{dot(P,TX,6.5)}{mt(P.at(0)+(px>=0?10:-10),P.at(1)+(py>=-0.01?-10:22),"*P*",{size:18,bold:true,anchor:px>=0?"start":"end"})}
{p>0?<g opacity={f1}>
{mt(BX,BY-62,"distance to (−4, 0)",{size:15,color:BLUE,anchor:"start"})}{mt(BX+10*BW,BY-62,"distance to (4, 0)",{size:15,color:RED,anchor:"end"})}
<rect x={BX}y={BY-40}width={d1*BW}height="34"fill={BLUE}opacity="0.85"/><rect x={BX+d1*BW}y={BY-40}width={d2*BW}height="34"fill={RED}opacity="0.85"/>
{mt(BX+d1*BW/2,BY-17,d1>1.3?String(r1):"",{size:17,bold:true,color:"white"})}{mt(BX+d1*BW+d2*BW/2,BY-17,d2>1.3?String(r2):"",{size:17,bold:true,color:"white"})}
{ln([BX,BY+8],[BX+10*BW,BY+8],TX,1.5)}{ln([BX,BY+2],[BX,BY+14],TX,1.5)}{ln([BX+10*BW,BY+2],[BX+10*BW,BY+14],TX,1.5)}
{mt(BX+5*BW,BY+38,String(r1)+" + "+String(r2)+" = 10",{size:22,bold:true})}
{mt(BX+5*BW,BY+72,"major axis = 2 · 5 = 10",{size:17,color:PURPLE})}
</g>:null}
</g>)}`,
};
