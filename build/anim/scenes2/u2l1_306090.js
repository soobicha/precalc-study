module.exports = {
  id: 'u2l1_306090', body: 360,
  caps: [
    'Start with an equilateral triangle: all three sides are $1$ and all three angles are $60°$ $(π/3)$.',
    'Drop a line from the top straight down to the middle of the bottom side. It cuts the triangle into two mirror-image halves.',
    'Keep the right half. Its angles are $30°$ at the top, $60°$ at the bottom, and $90°$ in the corner. Its slanted side (hypotenuse) is still $1$.',
    'Its bottom side is half of $1$, so the short leg is $1/2$. The short leg sits across from the smallest angle, $30°$.',
    'Pythagoras gives the long leg: $√(1~−~1/4)~=~√3/2~≈~0.87$. It sits across from $60°$. Small angle, short side; big angle, long side.',
  ],
  consts: `const S=260,BX=90,BY=Y0+320,Hh=S*Math.sqrt(3)/2;const L=[BX,BY],Rr=[BX+S,BY],Tp=[BX+S/2,BY-Hh],M=[BX+S/2,BY];`,
  scene: `function scene(p){const dn=seg(p,1);const left=1-0.8*seg(p,2)-0.2*seg(p,4);const X=470;return(<g>
<g opacity={left}>{poly([L,M,Tp],GRAY,0.15)}{ln(L,Tp,TX,2.5)}{ln(L,M,TX,2.5)}{mt(BX+30,BY-12,"60°",{size:16})}{mt(BX+S/4-28,BY-Hh/2,"1",{size:18})}</g>
{poly([M,Rr,Tp],GRAY,0.15)}{ln(Rr,Tp,TX,2.5)}{ln(M,Rr,on(p,3)?ORANGE:TX,on(p,3)?7:2.5)}
{on(p,1)?ln(Tp,[Tp.at(0),lerp(Tp.at(1),BY,dn)],on(p,4)?PURPLE:TX,on(p,4)?7:2.5,1,on(p,2)?"none":"6 4"):null}
{mt(BX+S-30,BY-12,"60°",{size:16})}{mt(BX+S*3/4+26,BY-Hh/2,"1",{size:18})}
{!on(p,2)?mt(Tp.at(0),Tp.at(1)-12,"60°",{size:16,op:1-fade(p,2)}):null}
{on(p,2)?mt(Tp.at(0)+6,Tp.at(1)+100,"30°",{size:17,color:ORANGE,anchor:"start",op:fade(p,2)}):null}
{on(p,2)?<rect x={M.at(0)}y={M.at(1)-14}width="14"height="14"fill="none"stroke={TX}strokeWidth="1.5"opacity={fade(p,2)}/>:null}
{on(p,3)?mt((M.at(0)+Rr.at(0))/2,BY+28,"short leg = 1/2",{size:17,color:ORANGE,op:fade(p,3)}):null}
{on(p,4)?mt(M.at(0)-10,BY-Hh/2,"long leg = √3/2",{size:17,color:PURPLE,anchor:"end",op:fade(p,4)}):null}
{mt(X,Y0+50,"angles: 30°, 60°, 90°",{anchor:"start",op:fade(p,2)})}
{mt(X,Y0+85,"hypotenuse = 1",{anchor:"start",op:fade(p,2)})}
{mt(X,Y0+130,"opposite 30°: short leg = 1/2",{anchor:"start",color:ORANGE,op:fade(p,3)})}
{mt(X,Y0+165,"opposite 60°: long leg = √3/2",{anchor:"start",color:PURPLE,op:fade(p,4)})}
{mt(X,Y0+215,"(1/2)² + (√3/2)² = 1/4 + 3/4 = 1",{anchor:"start",size:17,color:T2,op:fade(p,4)})}</g>)}`,
};
