module.exports = {
  id: 'u9l3_signs', body: 300,
  consts: `const TXC=[60,150,290,440,610],K5=[0,1,2,3,4],CO=["1","4","6","4","1"],P2=["16*x*^4^","8*x*^3^","4*x*^2^","2*x*","1"],P3=["1","−3","9","−27","81"],TT=["16*x*^4^","−96*x*^3^","+216*x*^2^","−216*x*","+81"];`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);return(<g>
{mt(TXC.at(0),Y0+24,"*k*",{size:17,color:T2})}{mt(TXC.at(1),Y0+24,"4 choose *k*",{size:16,color:T2})}{mt(TXC.at(2),Y0+24,"(2*x*)^4 − *k*^",{size:17,color:BLUE})}{mt(TXC.at(3),Y0+24,"(−3)^*k*^",{size:17,color:RED})}{mt(TXC.at(4),Y0+24,"term",{size:16,color:T2})}
{ln([30,Y0+34],[720,Y0+34],"var(--cds-chart-grid)",1.5)}
{K5.map(k=><g key={"k"+k}>{mt(TXC.at(0),Y0+60+28*k,String(k),{size:18})}
{p>0?<g opacity={a1}>{mt(TXC.at(1),Y0+60+28*k,CO.at(k),{size:18})}{mt(TXC.at(2),Y0+60+28*k,P2.at(k),{size:18,color:BLUE})}</g>:null}
{p>1?<g opacity={a2}>{mt(TXC.at(3),Y0+60+28*k,P3.at(k),{size:18,bold:k%2===1,color:k%2===1?RED:TX})}</g>:null}
{p>2?<g opacity={a3}>{mt(TXC.at(4),Y0+60+28*k,TT.at(k),{size:18,bold:true,color:k%2===1?RED:GREEN})}</g>:null}</g>)}
{p>3?<g opacity={a4}>{mt(40,Y0+218,"(2*x*)^4^ = 16*x*^4^, not 2*x*^4^: the 2 is inside the bracket",{size:17,anchor:"start",color:RED})}{mt(40,Y0+246,"check *x* = 1:  (2 − 3)^4^ = (−1)^4^ = 1",{size:17,anchor:"start"})}{mt(40,Y0+274,"16 − 96 + 216 − 216 + 81 = 1",{size:17,anchor:"start",bold:true,color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'Expand $(2x~−~3)^4^$. Name the two terms with their signs: the first is $2x$, the second is $−3$, minus sign included.',
    'Each row: $4$ choose $k$ from row $4$ of the triangle, and the whole $2x$ raised to $4~−~k$.',
    'Then $−3$ raised to $k$. An odd power of a negative is negative, so the signs alternate.',
    'Multiply across each row: $16x^4^~−~96x^3^~+~216x^2^~−~216x~+~81$.',
    'Two checks: $(2x)^4^$ is $16x^4^$, not $2x^4^$. And $x~=~1$ gives $1$ on both sides.',
  ],
};
