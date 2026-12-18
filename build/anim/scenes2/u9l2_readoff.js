module.exports = {
  id: 'u9l2_readoff', body: 300,
  consts: `const LX=40,RX=410;function sig(x,y,tp,bt,rl,op){return<g opacity={op}>{mt(x+22,y-50,tp,{size:15})}{mt(x+22,y,"Σ",{size:52})}{mt(x+22,y+24,bt,{size:15})}{mt(x+52,y-12,rl,{size:22,anchor:"start"})}</g>}`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4),a5=fade(p,5);return(<g>
{sig(LX,Y0+74,"8","*k* = 2","3(½)^*k*^",1)}
{p>0?<g opacity={a1}>{mt(LX,Y0+130,"first term: 3(½)^2^ = 3/4",{size:17,anchor:"start",bold:true,color:GREEN})}{mt(LX+215,Y0+130,"(not 3)",{size:15,anchor:"start",color:RED})}</g>:null}
{p>1?<g opacity={a2}>{mt(LX,Y0+158,"ratio: ½;  terms: 8 − 2 + 1 = 7",{size:17,anchor:"start"})}</g>:null}
{p>2?<g opacity={a3}>{mt(LX,Y0+196,"(3/4)(1 − (½)^7^) ÷ (1 − ½)",{size:17,anchor:"start"})}{mt(LX,Y0+224,"= (3/2)(127/128) ≈ 1.488",{size:17,anchor:"start",bold:true,color:GREEN})}</g>:null}
{p>3?<g opacity={a4}>{ln([380,Y0],[380,Y0+290],"var(--cds-chart-grid)",1.5,1,"4 4")}{sig(RX,Y0+74,"5","*j* = 1","4(−2)^*j*^",1)}
{mt(RX,Y0+130,"first term: 4(−2)^1^ = −8",{size:17,anchor:"start",bold:true,color:GREEN})}{mt(RX,Y0+158,"ratio: −2;  terms: 5",{size:17,anchor:"start"})}
{mt(RX,Y0+196,"(−2)^5^ = −32  (odd power)",{size:17,anchor:"start",color:RED})}{mt(RX,Y0+224,"1 − (−32) = 33;   1 − (−2) = 3",{size:17,anchor:"start",color:RED})}</g>:null}
{p>4?<g opacity={a5}>{mt(RX,Y0+262,"sum = −8 · 33 ÷ 3 = −88",{size:18,anchor:"start",bold:true,color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'Example C: read three numbers off the sum from $k~=~2$ to $8$ of $3(½)^k^$.',
    'First term: put the bottom value into the rule. $3(½)^2^~=~3/4$, not the $3$ in front.',
    'Ratio: the number raised to $k$, so $r~=~½$. Number of terms: $8~−~2~+~1~=~7$.',
    'Sum: $(3/4)(1~−~(½)^7^)/(1~−~½)~=~(3/2)(127/128)~≈~1.488$.',
    'Example D, from $j~=~1$ to $5$ of $4(−2)^j^$: first term $−8$, ratio $−2$. The power $5$ is odd, so $(−2)^5^~=~−32$ and $1~−~(−32)~=~33$.',
    'So the sum is $−8~·~33/3~=~−88$. Check by listing: $−8~+~16~−~32~+~64~−~128~=~−88$.',
  ],
};
