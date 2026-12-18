module.exports = {
  id: 'u8l3_zero', body: 300,
  consts: `const RX=110,RY=k=>Y0+40+54*k,WX=470;const ROWS=[["4!","24"],["3!","6"],["2!","2"],["1!","1"],["0!","1"]];const DIV=[["",""],["24/4",""],["3!/3","6/3"],["2!/2","2/2"],["1!/1","1/1"]];
function hook(k,c){const y0=RY(k-1)-6,y1=RY(k)-12;return<g><path d={"M "+(RX-12)+" "+y0+" Q "+(RX-50)+" "+((y0+y1)/2)+" "+(RX-12)+" "+y1}fill="none"stroke={c}strokeWidth="2"strokeDasharray="4 4"/>{mt(RX-40,(y0+y1)/2+5,"÷ "+(5-k),{size:14,color:c,anchor:"end"})}</g>}`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);const vis=k=>k>=2?p>k-2:true;const op=k=>k>=2?fade(p,k-1):1;return(<g>
{ROWS.map((r,k)=><g key={"r"+k}>{vis(k)?<g opacity={op(k)}>{mt(RX,RY(k),r.at(0),{size:22,anchor:"start",bold:true,color:k===4?GREEN:TX})}{mt(RX+46,RY(k),"= "+(k>=2?DIV.at(k).at(0)+" = "+DIV.at(k).at(1)+" = ":"")+r.at(1),{size:20,anchor:"start",bold:k===4,color:k===4?GREEN:TX})}{k>=1?hook(k,k>=2?ORANGE:T2):null}</g>:null}</g>)}
{p>2?<rect x={RX-10}y={RY(4)-28}width="250"height="40"rx="6"fill="none"stroke={GREEN}strokeWidth="2"opacity={a3}/>:null}
{mt(WX,Y0+40,"n! ÷ n gives (n − 1)!",{size:15,anchor:"start",color:T2})}{mt(WX,Y0+64,"4!/4 = 24/4 = 6 = 3!",{size:15,anchor:"start",color:T2})}
{p>3?<g opacity={a4}>{mt(WX,Y0+150,"check: P(n, n) = n!/(n − n)!",{size:17,anchor:"start"})}{mt(WX+56,Y0+178,"= n!/0!",{size:17,anchor:"start"})}{mt(WX+56,Y0+206,"= n!/1 = n!",{size:17,anchor:"start",bold:true,color:GREEN})}{mt(WX,Y0+244,"0! = 0 would mean ÷ 0",{size:15,anchor:"start",color:RED})}</g>:null}
</g>)}`,
  caps: [
    'Walk the factorial table down to smaller numbers: divide $n!$ by $n$ to get the factorial before it. For example $3!~=~4!/4~=~6$.',
    'Next row: $2!~=~3!/3~=~6/3~=~2$.',
    'Again: $1!~=~2!/2~=~2/2~=~1$.',
    'One more step: $0!~=~1!/1~=~1/1~=~1$. The pattern forces $0!~=~1$, not $0$.',
    'The permutation formula agrees: $n$ things in $n$ seats is $n!/0!$, which must equal $n!$. With $0!~=~0$ it would divide by zero.',
  ],
};
