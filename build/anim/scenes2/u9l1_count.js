module.exports = {
  id: 'u9l1_count', body: 300,
  consts: `const BX=82,BS=82,BWD=70,BYY=Y0+62,TV=["1","3","9","27","81","243","729","2,187"],EX=["3^0^","3^1^","3^2^","3^3^","3^4^","3^5^","3^6^","3^7^"],I8=[0,1,2,3,4,5,6,7];`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3);return(<g>
{I8.map(i=><g key={"b"+i}><rect x={BX+BS*i}y={BYY}width={BWD}height="44"rx="6"fill="var(--cds-chart-reference-tint)"stroke={AX}strokeWidth="1.5"/>{mt(BX+BS*i+BWD/2,BYY+28,TV.at(i),{size:17})}
{p>0?<g opacity={a1}>{mt(BX+BS*i+BWD/2,BYY+72,EX.at(i),{size:17,color:BLUE})}</g>:null}
{p>1?<g opacity={a2}>{mt(BX+BS*i+BWD/2,BYY-12,"term "+(i+1),{size:13,color:GREEN,bold:true})}</g>:null}</g>)}
{p>0?<g opacity={a1}>{mt(BX-8,BYY+72,"exponent",{size:13,anchor:"end",color:BLUE})}</g>:null}
{p>1?<g opacity={a2}>{mt(BX,BYY+112,"exponents 0 to 7 give 8 terms, not 7",{size:18,anchor:"start",bold:true,color:GREEN})}{mt(BX,BYY+142,"S = (3^8^ − 1) ÷ (3 − 1) = 6,560 ÷ 2 = 3,280",{size:17,anchor:"start"})}</g>:null}
{p>2?<g opacity={a3}>{mt(BX,BYY+182,"Example 2: exponents 0 to 79 give 80 terms.",{size:17,anchor:"start",bold:true})}{mt(BX,BYY+208,"80 is even, so (−0.99)^80^ = 0.99^80^; and 1 − (−0.99) = 1.99.",{size:16,anchor:"start",color:T2})}</g>:null}
</g>)}`,
  caps: [
    'Find $1~+~3~+~9~+~⋯~+~3^7^$. Lay the terms out one per box.',
    'Label each box with its exponent. The exponents start at $0$, because the first term is $3^0^~=~1$.',
    'Count the boxes: exponents $0$ to $7$ give $8$ terms, not $7$. So $n~=~8$ and the sum is $(3^8^~−~1)/(3~−~1)~=~3,280$.',
    'The same trap in Example 2: exponents $0$ to $79$ give $80$ terms. Since $80$ is even, $(−0.99)^80^~=~0.99^80^$.',
  ],
};
