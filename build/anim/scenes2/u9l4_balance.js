module.exports = {
  id: 'u9l4_balance', body: 300,
  consts: `const BX0=70,BSP=70,BWD=50,BU=22,BBY=Y0+250,BV=[1,3,5,7,9];`,
  scene: `function scene(p){const a1=fade(p,1),a4=fade(p,4);const u2=seg(p,2),u3=seg(p,3);return(<g>
{BV.map((v,i)=><g key={"b"+i}><rect x={BX0+BSP*i}y={BBY-BU*Math.min(v,5)}width={BWD}height={BU*Math.min(v,5)}fill={BLUE}fillOpacity="0.4"/>{mt(BX0+BSP*i+BWD/2,BBY+22,String(v),{size:17,bold:true})}</g>)}
{p>0?<g opacity={a1}>{ln([BX0-15,BBY-5*BU],[BX0+BSP*4+BWD+15,BBY-5*BU],GREEN,2,1,"7 5")}{mt(BX0+BSP*4+BWD+22,BBY-5*BU+6,"average 5",{size:16,color:GREEN,anchor:"start",bold:true})}
<rect x={BX0}y={BBY-5*BU}width={BWD}height={4*BU}fill="none"stroke={RED}strokeWidth="1.5"strokeDasharray="5 4"/><rect x={BX0+BSP}y={BBY-5*BU}width={BWD}height={2*BU}fill="none"stroke={RED}strokeWidth="1.5"strokeDasharray="5 4"/></g>:null}
<rect x={lerp(BX0+BSP*4,BX0,u2)}y={lerp(BBY-9*BU,BBY-5*BU,u2)}width={BWD}height={4*BU}fill={ORANGE}fillOpacity="0.55"/>
<rect x={lerp(BX0+BSP*3,BX0+BSP,u3)}y={lerp(BBY-7*BU,BBY-5*BU,u3)}width={BWD}height={2*BU}fill={ORANGE}fillOpacity="0.55"/>
{mt(620,Y0+40,"1 + 3 + 5 + 7 + 9",{size:19})}
{p>0?<g opacity={a1}>{mt(620,Y0+76,"(1 + 9) ÷ 2 = 5",{size:18,color:GREEN})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(620,Y0+116,"9 gives 4 to 1",{size:17,color:ORANGE})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(620,Y0+144,"7 gives 2 to 3",{size:17,color:ORANGE})}</g>:null}
{p>3?<g opacity={a4}>{mt(620,Y0+190,"five terms of 5",{size:18})}{mt(620,Y0+222,"5 × 5 = 25",{size:20,bold:true,color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'The terms $1,~3,~5,~7,~9$ are evenly spaced, $2$ apart. Why is their sum the average times the count?',
    'The average of the first and last is $(1~+~9)/2~=~5$. The early bars fall short of $5$; the late bars stick out above it.',
    'The $9$ sticks out by $4$, exactly what the $1$ is missing. Move that piece over.',
    'The $7$ sticks out by $2$, exactly what the $3$ is missing. Move it too.',
    'Now every bar is $5$, and nothing was added or lost: the sum is $5~×~5~=~25$, average times count.',
  ],
};
